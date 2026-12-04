/* ==========================================================================
   exercises.js — bộ render và kiểm tra bài tập

   Bảy loại, xếp theo thang khó dần (roadmap §3):
     mc    — chọn đáp án
     tf    — đúng/sai
     out   — dự đoán output
     match — nối cặp
     order — sắp xếp code
     fill  — điền một chỗ trống
     bug   — tìm dòng sai

   Mỗi exercise tạo ra một "instance" giữ state riêng. Không có state toàn cục,
   nên cùng một bài tập xuất hiện hai lần (học rồi ôn) không ảnh hưởng nhau.
   ========================================================================== */

import { el, esc, mini, hl, shuffle, sfx } from '../core/ui.js';

const KEYS = ['A', 'B', 'C', 'D', 'E', 'F'];

/* ---------- Factory ---------- */
export function createExercise(ex, { onChange } = {}) {
  const kind = ex.type;
  const impl = IMPL[kind];
  if (!impl) throw new Error(`Loại bài tập chưa hỗ trợ: ${kind}`);

  const inst = {
    ex,
    kind,
    state: impl.init(ex),
    locked: false,
    notify() { if (onChange) onChange(inst); },
  };

  inst.render = () => impl.render(inst);
  inst.canCheck = () => impl.canCheck(inst);
  inst.check = () => {
    const correct = impl.isCorrect(inst);
    inst.locked = true;
    inst.lastCorrect = correct;
    return correct;
  };
  inst.reveal = () => (impl.reveal ? impl.reveal(inst) : '');
  inst.answerText = () => (impl.answerText ? impl.answerText(inst) : '');
  return inst;
}

/* Số "đơn vị bằng chứng" một bài tập đóng góp — dùng cho mastery. */
export const evidenceKind = (type) =>
  ({ mc: 'recall', tf: 'recall', out: 'apply', match: 'recall', order: 'apply', fill: 'apply', bug: 'apply' }[type] || 'recall');

/* ---------- Khối prompt dùng chung ---------- */
function promptBlock(ex, kicker) {
  let html = `<div class="q-kicker">${esc(kicker)}</div>`;
  html += `<div class="q-prompt">${mini(ex.prompt)}</div>`;
  if (ex.code && ex.type !== 'bug' && ex.type !== 'fill') {
    html += `<div class="code"><pre><code>${hl(ex.code)}</code></pre></div>`;
  }
  return html;
}

/* ==========================================================================
   mc / tf / out — cùng một dạng danh sách lựa chọn
   ========================================================================== */
const optionImpl = (kicker, getOptions, getAnswerIndex, mono = false) => ({
  init: (ex) => {
    const options = getOptions(ex);
    // Giữ thứ tự gốc để index đáp án không bị lệch; chỉ xáo khi đã map lại.
    const order = ex.noShuffle ? options.map((_, i) => i) : shuffle(options.map((_, i) => i));
    return { options, order, picked: null };
  },

  render(inst) {
    const { ex, state } = inst;
    const answer = getAnswerIndex(ex);
    let html = promptBlock(ex, kicker(ex));

    state.order.forEach((origIdx, pos) => {
      const label = state.options[origIdx];
      let cls = 'opt';
      if (mono) cls += ' mono-opt';
      if (inst.locked) {
        cls += ' locked';
        if (origIdx === answer) cls += ' ok';
        else if (origIdx === state.picked) cls += ' no';
      } else if (state.picked === origIdx) {
        cls += ' sel';
      }
      html += `<button class="${cls}" data-pick="${origIdx}" ${inst.locked ? 'disabled' : ''}>
        <span class="okey">${KEYS[pos] || pos + 1}</span>
        <span>${mono ? esc(label) : mini(String(label))}</span>
      </button>`;
    });
    return html;
  },

  bind(inst, root) {
    root.querySelectorAll('[data-pick]').forEach((b) => {
      b.onclick = () => {
        if (inst.locked) return;
        inst.state.picked = Number(b.dataset.pick);
        sfx.tap();
        inst.notify();
      };
    });
  },

  canCheck: (inst) => inst.state.picked !== null,
  isCorrect: (inst) => inst.state.picked === getAnswerIndex(inst.ex),
  answerText: (inst) => String(inst.state.options[getAnswerIndex(inst.ex)]),
});

/* ==========================================================================
   match — nối cặp
   ========================================================================== */
const matchImpl = {
  init(ex) {
    const left = ex.pairs.map((p, i) => ({ text: p.a, id: i }));
    const right = shuffle(ex.pairs.map((p, i) => ({ text: p.b, id: i })));
    return { left, right, selLeft: null, matched: [], wrongFlash: null };
  },

  render(inst) {
    const { ex, state } = inst;
    let html = promptBlock(ex, 'Nối cặp');
    html += `<div class="small dim mb-s">Đã nối ${state.matched.length}/${ex.pairs.length}</div>`;
    html += '<div class="match-grid">';
    const rows = Math.max(state.left.length, state.right.length);
    for (let r = 0; r < rows; r++) {
      const L = state.left[r];
      const R = state.right[r];
      html += L
        ? `<button class="mono-m ${state.matched.includes(L.id) ? 'done' : state.selLeft === L.id ? 'sel' : ''} ${state.wrongFlash === 'L' + L.id ? 'shake' : ''}"
             data-side="L" data-id="${L.id}" ${state.matched.includes(L.id) ? 'disabled' : ''}>${esc(L.text)}</button>`
        : '<span></span>';
      html += R
        ? `<button class="${state.matched.includes(R.id) ? 'done' : ''} ${state.wrongFlash === 'R' + R.id ? 'shake' : ''}"
             data-side="R" data-id="${R.id}" ${state.matched.includes(R.id) ? 'disabled' : ''}>${mini(R.text)}</button>`
        : '<span></span>';
    }
    html += '</div>';
    return html;
  },

  bind(inst, root) {
    const { state, ex } = inst;
    root.querySelectorAll('[data-side]').forEach((b) => {
      b.onclick = () => {
        if (inst.locked) return;
        const side = b.dataset.side;
        const id = Number(b.dataset.id);
        if (side === 'L') {
          state.selLeft = state.selLeft === id ? null : id;
          sfx.tap();
          inst.notify();
          return;
        }
        if (state.selLeft === null) { sfx.tap(); return; }
        if (state.selLeft === id) {
          state.matched.push(id);
          state.selLeft = null;
          state.wrongFlash = null;
          sfx.ok();
          if (state.matched.length === ex.pairs.length) inst.allMatched = true;
        } else {
          state.wrongFlash = 'R' + id;
          state.anyWrong = true;
          sfx.no();
          setTimeout(() => { state.wrongFlash = null; inst.notify(); }, 340);
        }
        inst.notify();
      };
    });
  },

  canCheck: (inst) => inst.state.matched.length === inst.ex.pairs.length,
  // Nối hết là đúng; nhưng nếu từng nối sai thì không tính là hoàn hảo.
  isCorrect: (inst) => inst.state.matched.length === inst.ex.pairs.length && !inst.state.anyWrong,
  answerText: (inst) => inst.ex.pairs.map((p) => `${p.a} → ${p.b}`).join(' · '),
};

/* ==========================================================================
   order — sắp xếp các dòng code
   ========================================================================== */
const orderImpl = {
  init(ex) {
    const idxs = ex.lines.map((_, i) => i);
    let pool = shuffle(idxs);
    // Bảo đảm thứ tự ban đầu không trùng đáp án (bài sẽ vô nghĩa).
    if (pool.join() === (ex.answer || idxs).join() && pool.length > 1) {
      pool = [pool[1], pool[0], ...pool.slice(2)];
    }
    return { pool, slots: [] };
  },

  render(inst) {
    const { ex, state } = inst;
    const answer = ex.answer || ex.lines.map((_, i) => i);
    let html = promptBlock(ex, 'Sắp xếp code');

    html += '<div class="small dim mb-s">Bấm dòng bên dưới để thêm vào chương trình. Bấm dòng đã thêm để lấy ra.</div>';
    html += '<div class="order-slots">';
    if (!state.slots.length) {
      html += '<div class="order-empty">Chương trình của bạn sẽ hiện ở đây</div>';
    } else {
      state.slots.forEach((lineIdx, pos) => {
        const ok = inst.locked ? answer[pos] === lineIdx : null;
        const extra = ok === null ? '' : ok ? 'border-color:var(--g)' : 'border-color:var(--red)';
        html += `<div class="order-line" data-slot="${pos}" style="${extra}">
          <span class="onum">${pos + 1}</span><span>${esc(ex.lines[lineIdx])}</span>
        </div>`;
      });
    }
    html += '</div>';

    if (state.pool.length) {
      html += '<div class="order-pool">';
      state.pool.forEach((lineIdx) => {
        html += `<div class="order-line" data-pool="${lineIdx}">
          <span class="onum">+</span><span>${esc(ex.lines[lineIdx])}</span>
        </div>`;
      });
      html += '</div>';
    }
    return html;
  },

  bind(inst, root) {
    const { state } = inst;
    root.querySelectorAll('[data-pool]').forEach((d) => {
      d.onclick = () => {
        if (inst.locked) return;
        const idx = Number(d.dataset.pool);
        state.pool = state.pool.filter((x) => x !== idx);
        state.slots.push(idx);
        sfx.tap();
        inst.notify();
      };
    });
    root.querySelectorAll('[data-slot]').forEach((d) => {
      d.onclick = () => {
        if (inst.locked) return;
        const pos = Number(d.dataset.slot);
        const [idx] = state.slots.splice(pos, 1);
        state.pool.push(idx);
        sfx.tap();
        inst.notify();
      };
    });
  },

  canCheck: (inst) => inst.state.slots.length === inst.ex.lines.length,
  isCorrect(inst) {
    const answer = inst.ex.answer || inst.ex.lines.map((_, i) => i);
    return inst.state.slots.join() === answer.join();
  },
  reveal(inst) {
    const answer = inst.ex.answer || inst.ex.lines.map((_, i) => i);
    return `<div class="code-label">Thứ tự đúng</div><div class="code"><pre><code>${hl(answer.map((i) => inst.ex.lines[i]).join('\n'))}</code></pre></div>`;
  },
};

/* ==========================================================================
   fill — điền một chỗ trống (template dùng ___ làm chỗ trống)
   ========================================================================== */
const fillImpl = {
  init(ex) {
    const blank = ex.blanks[0];
    return { options: blank.options, order: shuffle(blank.options.map((_, i) => i)), picked: null };
  },

  render(inst) {
    const { ex, state } = inst;
    const answer = ex.blanks[0].answer;
    let html = promptBlock(ex, 'Điền vào chỗ trống');

    const filled = state.picked === null ? '____' : state.options[state.picked];
    const tpl = esc(ex.template).replace(
      /___+/,
      `<span class="blank">${esc(filled)}</span>`
    );
    html += `<div class="fill-code">${tpl}</div>`;

    html += '<div class="fill-opts">';
    state.order.forEach((origIdx) => {
      let cls = '';
      if (inst.locked) {
        if (origIdx === answer) cls = 'ok';
        else if (origIdx === state.picked) cls = 'no';
      } else if (state.picked === origIdx) cls = 'sel';
      html += `<button class="${cls}" data-fill="${origIdx}" ${inst.locked ? 'disabled' : ''}>${esc(state.options[origIdx])}</button>`;
    });
    html += '</div>';
    return html;
  },

  bind(inst, root) {
    root.querySelectorAll('[data-fill]').forEach((b) => {
      b.onclick = () => {
        if (inst.locked) return;
        inst.state.picked = Number(b.dataset.fill);
        sfx.tap();
        inst.notify();
      };
    });
  },

  canCheck: (inst) => inst.state.picked !== null,
  isCorrect: (inst) => inst.state.picked === inst.ex.blanks[0].answer,
  answerText: (inst) => String(inst.state.options[inst.ex.blanks[0].answer]),
};

/* ==========================================================================
   bug — tìm dòng sai
   ========================================================================== */
const bugImpl = {
  init: () => ({ picked: null }),

  render(inst) {
    const { ex, state } = inst;
    let html = promptBlock(ex, 'Tìm dòng sai');
    html += '<div class="small dim mb-s">Bấm vào dòng bạn cho là nguyên nhân gây lỗi.</div>';
    ex.code.forEach((line, i) => {
      if (line === '' && i === ex.code.length - 1) return; // dòng đệm cuối
      let cls = 'order-line';
      let style = '';
      if (inst.locked) {
        if (i === ex.answer) style = 'border-color:var(--red);background:var(--red-soft)';
        else if (i === state.picked) style = 'border-color:var(--brd2);opacity:.55';
      } else if (state.picked === i) {
        style = 'border-color:var(--blue);background:var(--blue-soft)';
      }
      html += `<div class="${cls}" data-bug="${i}" style="${style}">
        <span class="onum">${i + 1}</span><span>${line === '' ? '&nbsp;' : hl(line)}</span>
      </div>`;
    });
    return html;
  },

  bind(inst, root) {
    root.querySelectorAll('[data-bug]').forEach((d) => {
      d.onclick = () => {
        if (inst.locked) return;
        inst.state.picked = Number(d.dataset.bug);
        sfx.tap();
        inst.notify();
      };
    });
  },

  canCheck: (inst) => inst.state.picked !== null,
  isCorrect: (inst) => inst.state.picked === inst.ex.answer,
  answerText: (inst) => `dòng ${inst.ex.answer + 1}`,
};

/* ---------- Bảng điều phối ---------- */
const IMPL = {
  mc: optionImpl(() => 'Chọn đáp án', (ex) => ex.options, (ex) => ex.answer),
  out: optionImpl(() => 'Chương trình in ra gì?', (ex) => ex.options, (ex) => ex.answer, true),
  tf: optionImpl(
    () => 'Đúng hay sai?',
    () => ['Đúng', 'Sai'],
    (ex) => (ex.answer === true ? 0 : 1)
  ),
  match: matchImpl,
  order: orderImpl,
  fill: fillImpl,
  bug: bugImpl,
};

/** Gắn sự kiện sau khi HTML đã vào DOM. */
export function bindExercise(inst, root) {
  const impl = IMPL[inst.kind];
  if (impl && impl.bind) impl.bind(inst, root);
}

/* ---------- Hint ba mức (roadmap §15 Level 1) ----------
   Mức 1 không bao giờ đưa đáp án. Mức cuối mới chỉ thẳng. */
export function hintsFor(ex) {
  const own = Array.isArray(ex.hint) ? ex.hint.filter(Boolean) : ex.hint ? [ex.hint] : [];
  const generic = {
    mc: 'Loại trừ những đáp án bạn chắc chắn sai trước.',
    tf: 'Thử tìm một trường hợp làm câu này sai — nếu tìm được thì đáp án là Sai.',
    out: 'Chạy nhẩm từng dòng, ghi lại giá trị từng biến sau mỗi dòng.',
    match: 'Bắt đầu từ cặp bạn chắc nhất, rồi loại trừ dần.',
    order: 'Dòng nào phải chạy trước để các dòng sau có dữ liệu mà dùng?',
    fill: 'Đọc cả dòng thành tiếng — chỗ trống cần một thứ loại gì?',
    bug: 'So từng dòng với cú pháp đúng, để ý dấu câu và tên biến.',
  }[ex.type];

  const levels = [...own];
  if (!levels.length && generic) levels.push(generic);
  else if (generic && levels.length < 2) levels.push(generic);
  return levels;
}

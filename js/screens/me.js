/* ==========================================================================
   me.js — Profile, Projects, Career & Honours (roadmap §7, §10, §11, §16)

   Readiness được tính từ BẰNG CHỨNG theo trọng số của §10, không từ XP.
   ========================================================================== */

import { $, esc, mini, toast, sfx, scrollTop, confirmDialog, el, setSound, isSoundOn } from '../core/ui.js';
import {
  S, save, flush, SKILLS, SKILL_LABELS, masteryScore, weakestSkills, readiness,
  levelFromXp, xpForLevel, exportJson, exportMarkdown, importJson, resetAll,
  READINESS_WEIGHTS, EVIDENCE, enableSync, pushNow, pullAndApply,
} from '../core/state.js';
import { stats, TRACKS, nextLesson } from '../data/curriculum.js';
import { closeAll } from '../engine/sqlengine.js';
import { askAgent } from '../engine/agents.js';
import { supportsWorkspace, getWorkspaceHandle, clearWorkspace, forgetWorkspace } from '../core/workspace.js';
import { vfsClear } from '../core/vfs.js';

let tab = 'profile';

export function renderMe(nav, sub) {
  if (['profile', 'projects', 'career'].includes(sub)) tab = sub;
  const stage = $('#stage');

  stage.innerHTML = `
    <div class="wrap">
      <div class="seg" id="me-seg">
        <button data-t="profile" class="${tab === 'profile' ? 'act' : ''}">👤 Hồ sơ</button>
        <button data-t="projects" class="${tab === 'projects' ? 'act' : ''}">📦 Projects</button>
        <button data-t="career" class="${tab === 'career' ? 'act' : ''}">🎯 Career</button>
      </div>
      <div id="me-body"></div>
    </div>`;

  $('#me-seg').querySelectorAll('[data-t]').forEach((b) => {
    b.onclick = () => { tab = b.dataset.t; sfx.tap(); renderMe(nav); scrollTop(); };
  });

  ({ profile: renderProfile, projects: renderProjects, career: renderCareer }[tab])(nav);
}

/* ==========================================================================
   HỒ SƠ
   ========================================================================== */
function renderProfile(nav) {
  const root = $('#me-body');
  const st = stats();
  const lvl = levelFromXp(S.xp);
  const inLvl = S.xp - xpForLevel(lvl);
  const need = xpForLevel(lvl + 1) - xpForLevel(lvl);
  const weak = weakestSkills(3);
  const track = TRACKS.find((t) => t.id === S.profile.track);

  root.innerHTML = `
    <div class="stat-grid">
      <div class="stat-box"><div class="sbv" style="color:var(--g)">${S.xp}</div><div class="sbl">XP · level ${lvl}</div></div>
      <div class="stat-box"><div class="sbv" style="color:var(--gold)">${S.habits.streak}</div><div class="sbl">streak (tốt nhất ${S.habits.bestStreak})</div></div>
      <div class="stat-box"><div class="sbv" style="color:var(--blue)">${st.done}</div><div class="sbl">/ ${st.total} bài</div></div>
      <div class="stat-box"><div class="sbv" style="color:var(--purple)">${S.stats.shipped || 0}</div><div class="sbl">lab đã ship</div></div>
    </div>

    <div class="card">
      <div class="row between mb-s">
        <span class="small">Level ${lvl} → ${lvl + 1}</span>
        <span class="xsmall dim">${inLvl}/${need} XP</span>
      </div>
      <div class="bar"><i style="width:${Math.round((inLvl / need) * 100)}%"></i></div>
      <div class="kv mt"><span class="k">Track chính</span><span class="v">${track ? `${track.icon} ${esc(track.short)}` : 'chưa chọn'}</span></div>
      <div class="kv"><span class="k">Thời gian mỗi ngày</span><span class="v">${S.profile.dailyMinutes} phút</span></div>
      <div class="kv"><span class="k">Lượt cứu streak tuần này</span><span class="v">${S.habits.rescueTokens}/2</span></div>
      <div class="kv"><span class="k">Bài tập đúng / sai</span><span class="v">${S.stats.exercisesRight || 0} / ${S.stats.exercisesWrong || 0}</span></div>
      <div class="kv"><span class="k">Combo cao nhất</span><span class="v">🔥 ${S.stats.maxCombo || 0}</span></div>
    </div>

    <div class="sec-label">Skill mastery</div>
    <div class="radar-wrap">${radarSvg()}</div>
    <div class="card">
      ${SKILLS.map((s) => {
        const v = masteryScore(s);
        const ev = S.mastery[s].evidence;
        return `
          <div class="mastery-row">
            <span class="mr-n">${esc(SKILL_LABELS[s])}</span>
            <span class="bar"><i style="width:${v}%;background:${v >= 70 ? 'var(--g)' : v >= 40 ? 'var(--gold)' : 'var(--red)'}"></i></span>
            <span class="mr-v">${v}%</span>
          </div>
          <div class="xsmall dim" style="margin:-6px 0 12px 108px">
            ${EVIDENCE.map((k) => `${k} ${ev[k] || 0}`).join(' · ')}
          </div>`;
      }).join('')}
      <div class="note plain"><span class="ni">📏</span><div>
        Mastery <strong class="strongtx">không</strong> tính từ XP. Nó tính từ bốn loại bằng chứng:
        recall (trả lời đúng), apply (dùng được trong code/query), explain (giải thích bằng tiếng Anh), ship (tạo artifact).
        Ship có trọng số cao nhất.
      </div></div>
    </div>

    <div class="sec-label">Cần tập trung</div>
    <div class="card flat">
      ${weak.map((s) => `<div class="kv"><span class="k">${esc(SKILL_LABELS[s])}</span><span class="v" style="color:var(--red)">${masteryScore(s)}%</span></div>`).join('')}
      <div class="xsmall dim mt-s">Orchestrator trong AI Studio dùng đúng danh sách này để gợi ý agent phù hợp.</div>
    </div>

    <div class="sec-label">Dữ liệu và cài đặt</div>
    <div class="card">
      <div class="check ${isOn('sound') ? 'on' : ''}" id="t-sound">
        <div class="box">✓</div><div class="ctx">Âm thanh phản hồi</div>
      </div>
      <div class="check ${S.settings.bilingual ? 'on' : ''}" id="t-bi">
        <div class="box">✓</div><div class="ctx">Hiện nghĩa tiếng Việt cạnh thuật ngữ tiếng Anh</div>
      </div>

      <div class="btn-row mt">
        <button class="btn btn-ghost btn-s" id="exp-json">⬇ Export JSON</button>
        <button class="btn btn-ghost btn-s" id="exp-md">⬇ Export Markdown</button>
      </div>
      <div class="btn-row mt-s">
        <button class="btn btn-ghost btn-s" id="imp">⬆ Import backup</button>
        <button class="btn btn-red btn-s" id="reset">🗑 Reset Demo Data</button>
      </div>
      <input type="file" id="imp-file" accept="application/json,.json" style="display:none">
      <div class="xsmall dim mt-s">
        Tiến độ, code và database lưu trong IndexedDB trên máy bạn — không gửi đi đâu cả.
        Export để chuyển sang máy khác hoặc làm backup.
      </div>
    </div>

    <div class="sec-label">Đồng bộ nhiều máy</div>
    <div class="card" id="sync-card"></div>

    ${st.pct >= 100 ? `
    <div class="sec-label">Workspace lab</div>
    <div class="card" id="ws-cleanup-card"></div>` : ''}

    <div class="mb-l"></div>
  `;

  $('#t-sound').onclick = () => {
    S.settings.sound = !S.settings.sound;
    setSound(S.settings.sound);
    save();
    $('#t-sound').classList.toggle('on', S.settings.sound);
    if (S.settings.sound) sfx.ok();
  };
  $('#t-bi').onclick = () => {
    S.settings.bilingual = !S.settings.bilingual;
    save();
    $('#t-bi').classList.toggle('on', S.settings.bilingual);
    sfx.tap();
  };

  $('#exp-json').onclick = () => download(`codemaster-backup-${new Date().toISOString().slice(0, 10)}.json`, exportJson(), 'application/json');
  $('#exp-md').onclick = () => download(`codemaster-progress-${new Date().toISOString().slice(0, 10)}.md`, exportMarkdown(st), 'text/markdown');

  $('#imp').onclick = () => $('#imp-file').click();
  $('#imp-file').onchange = async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const ok = await confirmDialog({
      title: 'Import backup?',
      body: 'Tiến độ hiện tại sẽ bị **thay thế** bằng dữ liệu trong file. Nên export backup trước nếu bạn chưa chắc.',
      okText: 'Import',
      danger: true,
    });
    if (!ok) { e.target.value = ''; return; }
    try {
      await importJson(await f.text());
      toast('Import xong', 'g');
      nav.go('me', 'profile');
    } catch (err) {
      toast(err.message, 'red', 3400);
    }
    e.target.value = '';
  };

  $('#reset').onclick = async () => {
    const ok = await confirmDialog({
      title: 'Reset toàn bộ dữ liệu?',
      body: 'Xoá sạch tiến độ, XP, streak, code trong Code Lab và mọi database SQL. **Không hoàn tác được.** Hãy export backup trước.',
      okText: 'Xoá hết',
      danger: true,
    });
    if (!ok) return;
    closeAll();
    await resetAll();
    toast('Đã reset. App sẽ chạy lại onboarding.', 'gold', 3000);
    setTimeout(() => location.reload(), 800);
  };

  renderSyncCard();
  if (st.pct >= 100) renderWsCleanupCard();
}

/* ---------- Đồng bộ nhiều máy (core/sync.js qua core/state.js) ---------- */
function renderSyncCard() {
  const card = $('#sync-card');
  if (!card) return;

  if (!S.sync.id) {
    card.innerHTML = `
      <p class="small mb-s">Chưa bật đồng bộ — tiến độ chỉ nằm trên máy này.</p>
      <button class="btn btn-s btn-blue" id="sync-enable">🔗 Bật đồng bộ</button>
    `;
    $('#sync-enable').onclick = () => { enableSync(); renderSyncCard(); toast('Đã tạo mã đồng bộ', 'g'); };
    return;
  }

  const last = S.sync.lastPushedAt ? new Date(S.sync.lastPushedAt).toLocaleString('vi-VN') : 'chưa lần nào';
  card.innerHTML = `
    <div class="kv"><span class="k">Mã đồng bộ của bạn</span></div>
    <textarea class="input mono" id="sync-id-box" rows="2" readonly style="margin-bottom:10px">${esc(S.sync.id)}</textarea>
    <div class="xsmall dim mb-s">Lần đồng bộ gần nhất: ${esc(last)}</div>
    <div class="btn-row">
      <button class="btn btn-s btn-ghost" id="sync-copy">📋 Copy mã</button>
      <button class="btn btn-s btn-ghost" id="sync-push">⬆ Đồng bộ ngay</button>
    </div>
    <div class="sec-label" style="margin-top:14px">Nhập mã từ máy khác</div>
    <input class="input mono" id="sync-pull-in" placeholder="Dán mã đồng bộ ở đây">
    <button class="btn btn-s btn-red mt-s" id="sync-pull">⬇ Nhập mã (ghi đè máy này)</button>
    <div class="xsmall dim mt-s">Mã đồng bộ hoạt động như một chìa khoá — giữ riêng cho bạn, đừng chia sẻ công khai.</div>
  `;

  $('#sync-copy').onclick = async () => {
    try { await navigator.clipboard.writeText(S.sync.id); toast('Đã copy mã', 'g'); }
    catch { toast('Không copy được trong môi trường này — tự chọn và copy tay', 'red'); }
  };

  $('#sync-push').onclick = async (e) => {
    e.target.disabled = true;
    e.target.textContent = 'Đang đồng bộ…';
    try {
      await pushNow();
      toast('Đã đồng bộ lên', 'g');
    } catch (err) {
      toast(err.message, 'red', 3200);
    }
    renderSyncCard();
  };

  $('#sync-pull').onclick = async () => {
    const code = $('#sync-pull-in').value.trim();
    if (!code) { toast('Dán mã trước đã', 'red'); return; }
    const ok = await confirmDialog({
      title: 'Nhập mã đồng bộ?',
      body: 'Tiến độ hiện tại **trên máy này** sẽ bị thay thế hoàn toàn bằng dữ liệu của mã bạn vừa dán. **Không hoàn tác được.** Chỉ làm điều này nếu bạn chắc mã đúng.',
      okText: 'Ghi đè máy này',
      danger: true,
    });
    if (!ok) return;
    try {
      await pullAndApply(code);
      toast('Đã đồng bộ về. App sẽ tải lại.', 'gold', 2600);
      setTimeout(() => location.reload(), 900);
    } catch (err) {
      toast(err.message, 'red', 3200);
    }
  };
}

/* ---------- Dọn dẹp workspace lab sau khi xong chương trình ---------- */
function renderWsCleanupCard() {
  const card = $('#ws-cleanup-card');
  if (!card) return;

  card.innerHTML = `
    <p class="small mb-s">Bạn đã hoàn thành chương trình 🎉 — workspace lab (giả lập và/hoặc folder thật trên máy, nếu có) giờ có thể dọn sạch.</p>
    <button class="btn btn-s btn-red" id="ws-clean">🧹 Dọn sạch workspace</button>
  `;
  $('#ws-clean').onclick = async () => {
    const ok = await confirmDialog({
      title: 'Xoá sạch workspace lab?',
      body: 'Workspace giả lập trong app sẽ bị xoá. Nếu có folder thật trên máy, nội dung bên trong cũng bị xoá. **Không hoàn tác được.**',
      okText: 'Xoá hết',
      danger: true,
    });
    if (!ok) return;
    try {
      await vfsClear();
      if (supportsWorkspace()) {
        const handle = await getWorkspaceHandle().catch(() => null);
        if (handle) { await clearWorkspace(handle); await forgetWorkspace(); }
      }
      toast('Đã dọn sạch workspace', 'g');
      renderMe({ go() {} }, 'profile');
    } catch (err) {
      toast(err.message, 'red', 3200);
    }
  };
}

const isOn = (k) => S.settings[k] !== false;

function radarSvg() {
  const size = 230;
  const cx = size / 2;
  const cy = size / 2;
  const r = 82;
  const n = SKILLS.length;
  const pt = (i, frac) => {
    const ang = (Math.PI * 2 * i) / n - Math.PI / 2;
    return [cx + Math.cos(ang) * r * frac, cy + Math.sin(ang) * r * frac];
  };

  const rings = [0.25, 0.5, 0.75, 1]
    .map((f) => `<polygon points="${SKILLS.map((_, i) => pt(i, f).join(',')).join(' ')}" fill="none" stroke="#2A3C44" stroke-width="1"/>`)
    .join('');

  const spokes = SKILLS.map((_, i) => {
    const [x, y] = pt(i, 1);
    return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#2A3C44" stroke-width="1"/>`;
  }).join('');

  const vals = SKILLS.map((s, i) => pt(i, Math.max(0.04, masteryScore(s) / 100)));
  const shape = `<polygon points="${vals.map((p) => p.join(',')).join(' ')}" fill="rgba(88,204,2,.22)" stroke="#58CC02" stroke-width="2"/>`;
  const dots = vals.map((p) => `<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="#58CC02"/>`).join('');

  const labels = SKILLS.map((s, i) => {
    const [x, y] = pt(i, 1.26);
    const short = { programming: 'Prog', dsa: 'DSA', sql: 'SQL', linux: 'Linux', math: 'Math', english: 'Eng' }[s];
    return `<text x="${x}" y="${y}" fill="#8B9BA5" font-size="10" font-weight="700"
      text-anchor="${x < cx - 6 ? 'end' : x > cx + 6 ? 'start' : 'middle'}"
      dominant-baseline="middle">${short}</text>`;
  }).join('');

  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Skill radar">
    ${rings}${spokes}${shape}${dots}${labels}
  </svg>`;
}

function download(name, text, type) {
  try {
    const url = URL.createObjectURL(new Blob([text], { type }));
    const a = el('a', { href: url, download: name });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    toast(`Đã tải ${name}`, 'g');
  } catch {
    toast('Không tải được file trong môi trường này', 'red');
  }
}

/* ==========================================================================
   PROJECTS
   ========================================================================== */
const LADDER = [
  { group: 'Starter', items: ['CLI Expense Tracker', 'Log Analyzer', 'SQL Sales Dashboard', 'API Client'] },
  { group: 'Backend', items: ['Job Application Tracker API', 'Room Measurement Results API (WIL)', 'Inventory/Pre-order API'] },
  { group: 'Cyber', items: ['Authentication audit lab', 'Secure notes API', 'Log anomaly detector', 'Container hardening report'] },
  { group: 'Quant', items: ['Monte Carlo simulator', 'Portfolio risk dashboard', 'Returns/volatility analyzer', 'Backtest with fees and benchmark'] },
];

const PROJECT_REQS = [
  'README (tiếng Anh)',
  'Hướng dẫn setup chạy được trên máy mới',
  'Tests',
  'Screenshots hoặc demo',
  'Architecture diagram',
  'Known limitations',
  'Giải thích 2 phút bằng tiếng Anh',
];

function renderProjects(nav) {
  const root = $('#me-body');
  const projects = Object.values(S.portfolio.projects || {}).sort((a, b) =>
    String(b.shippedAt || '').localeCompare(String(a.shippedAt || ''))
  );
  const links = S.portfolio.evidenceLinks || [];

  root.innerHTML = `
    <div class="note info"><span class="ni">📦</span><div>
      Mỗi lab bạn ship sẽ xuất hiện ở đây kèm bằng chứng. Đây chính là nguyên liệu cho CV và câu trả lời phỏng vấn —
      Career Coach chỉ dùng những gì có thật trong danh sách này.
    </div></div>

    <div class="sec-label">Đã ship (${projects.length})</div>
    ${projects.length ? projects.map((p) => `
      <div class="card">
        <div class="row between">
          <div class="card-title" style="margin:0">${esc(p.name)}</div>
          <span class="chip g">tuần ${p.week}</span>
        </div>
        ${p.evidence ? (/^https?:\/\//i.test(p.evidence)
          ? `<a class="small" href="${esc(p.evidence)}" target="_blank" rel="noopener noreferrer">${esc(p.evidence)}</a>`
          : `<div class="code" style="margin-top:10px"><pre><code>${esc(String(p.evidence).slice(0, 600))}</code></pre></div>`) : ''}
        <div class="xsmall dim mt-s">Ship ${esc(String(p.shippedAt || '').slice(0, 10))}</div>
      </div>`).join('') : `
      <div class="empty">
        <div class="ei">📦</div>
        <div class="et">Chưa ship project nào</div>
        <div class="es">Hoàn thành bước Ship của một bài học — tick hết checklist và dán bằng chứng.</div>
      </div>`}

    ${links.length ? `
      <div class="sec-label">Link bằng chứng (${links.length})</div>
      <div class="card flat">
        ${links.slice(-10).reverse().map((l) => `
          <div class="kv">
            <span class="k"><a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.url.slice(0, 44))}${l.url.length > 44 ? '…' : ''}</a></span>
            <span class="v xsmall dim">${esc(String(l.at).slice(0, 10))}</span>
          </div>`).join('')}
      </div>` : ''}

    <div class="sec-label">Mỗi project cần có</div>
    <div class="card flat">
      ${PROJECT_REQS.map((r, i) => `
        <div class="check ${S.career.checklist[`req-${i}`] ? 'on' : ''}" data-req="${i}">
          <div class="box">✓</div><div class="ctx">${esc(r)}</div>
        </div>`).join('')}
      <div class="xsmall dim mt-s">Checklist này áp cho project chính của bạn, không phải cho từng lab nhỏ.</div>
    </div>

    <div class="sec-label">Project ladder</div>
    ${LADDER.map((g) => `
      <div class="card flat">
        <div class="card-title">${esc(g.group)}</div>
        ${g.items.map((i) => `<div class="kv"><span class="k">${esc(i)}</span><span class="v xsmall dim">${projects.some((p) => p.name.includes(i.split(' ')[0])) ? '✓' : ''}</span></div>`).join('')}
      </div>`).join('')}
    <div class="mb-l"></div>
  `;

  root.querySelectorAll('[data-req]').forEach((d) => {
    d.onclick = () => {
      const k = `req-${d.dataset.req}`;
      S.career.checklist[k] = !S.career.checklist[k];
      save();
      d.classList.toggle('on', S.career.checklist[k]);
      sfx.tap();
    };
  });
}

/* ==========================================================================
   CAREER & HONOURS
   ========================================================================== */
const READY_CHECKLIST = [
  'Backend API chạy được từ README trên máy mới',
  'Có tests và CI pass',
  'Không có secret/API key trong repository',
  'Hai repository chính có README tiếng Anh, screenshots/demo và limitations',
  'Có 50+ bài problem solving được ghi chú theo pattern',
  'Có ít nhất một team/hackathon artifact hoặc retrospective tương đương',
  'CV một trang và GitHub profile đã review',
  'Chuẩn bị 6 câu STAR và 10 câu technical interview cơ bản',
  'Thực hiện được project demo 2–3 phút bằng tiếng Anh',
  'Có shortlist công ty Adelaide và lịch application/follow-up',
];

const HONOURS = [
  'Chuyển một vấn đề thành research question có phạm vi rõ',
  'Đọc và tóm tắt 8–12 paper/technical report về một chủ đề',
  'Biết ghi nguồn, tránh plagiarism, viết literature matrix',
  'Hiểu baseline, hypothesis, dataset, experiment, metric, limitation, reproducibility',
  'Viết proposal 2–3 trang và trình bày 5 phút bằng tiếng Anh',
  'Với AI project: thiết kế eval set, so sánh baseline, ghi cost/latency/accuracy, phân tích failure case',
];

const PART_VI = {
  fundamentals: 'Nền tảng',
  track: 'Track chính',
  projects: 'Projects',
  english: 'English',
  career: 'Career',
};

/**
 * Biến "đòn bẩy lớn nhất" thành một câu người học làm được ngay, có tên bài
 * hoặc tên lab cụ thể — không phải một lời khuyên chung chung.
 */
function nextReadinessAction(r) {
  const key = r.lever?.key || 'fundamentals';
  const n = nextLesson();
  const where = n ? `**${n.title}** (tuần ${n.week})` : 'bài tiếp theo trong Lộ trình';

  if (key === 'projects') {
    const shipped = Object.values(S.portfolio.projects || {}).length;
    return shipped === 0
      ? `Ship lab đầu tiên của bạn — làm hết checklist và dán bằng chứng ở bước Ship của ${where}.`
      : `Ship thêm một lab nữa. Hiện có ${shipped} project; readiness tính đủ ở mức 3 project chắc tay.`;
  }
  if (key === 'english') {
    return `Làm phần **English** của ${where} — viết micro-task bằng tiếng Anh, đó là bằng chứng "explain".`;
  }
  if (key === 'track') {
    if (!S.profile.track) return 'Chọn một track chính trong **Lộ trình → Tracks**, rồi làm bài nhập môn của track đó.';
    const t = TRACKS.find((x) => x.id === S.profile.track);
    return `Làm bài nhập môn track **${t ? t.short : S.profile.track}** trong Lộ trình → Tracks.`;
  }
  if (key === 'career') {
    if (!S.career.cvReady) return 'Hoàn thành CV một trang rồi tick "CV đã xong" ở mục Theo dõi ứng tuyển bên dưới.';
    if (!S.career.githubReady) return 'Dọn GitHub profile và pin 2 repo, rồi tick ở mục bên dưới.';
    if ((S.career.problemsSolved || 0) < 50) return `Giải thêm bài problem solving — hiện ${S.career.problemsSolved || 0}/50, ghi chú pattern cho mỗi bài.`;
    return 'Thêm một lần ứng tuyển vào mục Theo dõi ứng tuyển bên dưới.';
  }

  const weak = weakestSkills(1)[0];
  const sqlLab = weak === 'sql' ? ' Hoặc mở **Thực hành → SQL Lab** và làm hết 5 câu challenge.' : '';
  return `Hoàn thành ${where} để tăng **${SKILL_LABELS[weak]}** (hiện ${masteryScore(weak)}%).${sqlLab}`;
}

function renderCareer(nav) {
  const root = $('#me-body');
  const r = readiness();
  const c = S.career;

  root.innerHTML = `
    <div class="card pad-l">
      <div class="ready-ring">
        <div class="center">
          <div class="rr-num" style="color:${r.total >= 70 ? 'var(--g)' : r.total >= 40 ? 'var(--gold)' : 'var(--red)'}">${r.total}%</div>
          <div class="rr-lbl">Internship readiness</div>
        </div>
      </div>
      <div class="note tip" style="text-align:left"><span class="ni">🎯</span><div>
        <strong class="strongtx">Việc tiếp theo để tăng readiness:</strong><br>${mini(nextReadinessAction(r))}
      </div></div>

      ${Object.entries(r.parts).map(([k, v]) => `
        <div class="mastery-row">
          <span class="mr-n">${esc(PART_VI[k] || k)}</span>
          <span class="bar"><i style="width:${v}%"></i></span>
          <span class="mr-v">${v}%</span>
        </div>
        <div class="xsmall dim" style="margin:-8px 0 10px 108px">
          trọng số ${Math.round(READINESS_WEIGHTS[k] * 100)}%${r.lever?.key === k ? ' · đòn bẩy lớn nhất hiện tại' : ''}
        </div>
      `).join('')}
      <div class="note plain"><span class="ni">📐</span><div>
        Trọng số theo roadmap §10: fundamentals 20%, track 30%, projects 25%, English 15%, career 10%.
        <strong class="strongtx">XP không nằm trong công thức này</strong> — XP đo nỗ lực, readiness đo bằng chứng.
      </div></div>
    </div>

    <div class="sec-label">Winter Break 2027 — mục tiêu</div>
    <div class="card flat">
      <p class="small">Mốc này là <strong class="strongtx">internship-ready foundation</strong>, không phải trở thành chuyên gia mọi lĩnh vực. Chất lượng hai project quan trọng hơn số lượng project.</p>
    </div>

    <div class="sec-label">Readiness checklist</div>
    ${READY_CHECKLIST.map((item, i) => `
      <div class="check ${c.checklist[`rc-${i}`] ? 'on' : ''}" data-rc="${i}">
        <div class="box">✓</div><div class="ctx">${esc(item)}</div>
      </div>`).join('')}

    <div class="sec-label">Theo dõi ứng tuyển</div>
    <div class="card">
      <div class="check ${c.cvReady ? 'on' : ''}" id="cv"><div class="box">✓</div><div class="ctx">CV một trang đã xong</div></div>
      <div class="check ${c.githubReady ? 'on' : ''}" id="gh"><div class="box">✓</div><div class="ctx">GitHub profile đã dọn, 2 repo được pin</div></div>

      <div class="kv mt"><span class="k">Bài problem solving đã làm</span><span class="v">${c.problemsSolved || 0} / 50</span></div>
      <div class="btn-row mt-s">
        <button class="btn btn-ghost btn-s" id="ps-minus">−1</button>
        <button class="btn btn-ghost btn-s" id="ps-plus">+1</button>
        <button class="btn btn-ghost btn-s" id="ps-plus5">+5</button>
      </div>

      <label class="label mt">Thêm một lần ứng tuyển</label>
      <input class="input" id="app-in" placeholder="Công ty — vị trí">
      <button class="btn btn-g btn-s btn-full mt-s" id="app-add">Thêm</button>
      ${(c.applications || []).length ? `
        <div class="mt">
          ${c.applications.slice().reverse().map((a, i) => `
            <div class="kv"><span class="k">${esc(a.what)}</span><span class="v xsmall dim">${esc(String(a.at).slice(0, 10))}</span></div>`).join('')}
        </div>` : '<div class="xsmall dim mt-s">Chưa có đơn nào. Mục tiêu tuần 32: 5 đơn phù hợp.</div>'}
    </div>

    <div class="sec-label">Career Coach</div>
    <div class="card">
      <p class="small">Biến artifact của bạn thành CV bullet. Coach chỉ dùng bằng chứng bạn thật sự có — không bịa skill.</p>
      <textarea class="input" id="cc-in" rows="3" placeholder="Mô tả một việc bạn đã làm xong…"></textarea>
      <button class="btn btn-blue btn-s btn-full mt-s" id="cc-go">Tạo CV bullet nháp</button>
      <div id="cc-out"></div>
    </div>

    <div class="sec-label">Honours readiness</div>
    ${HONOURS.map((item, i) => `
      <div class="check ${c.checklist[`hn-${i}`] ? 'on' : ''}" data-hn="${i}">
        <div class="box">✓</div><div class="ctx">${esc(item)}</div>
      </div>`).join('')}
    <div class="mb-l"></div>
  `;

  const toggleList = (attr, prefix) => {
    root.querySelectorAll(`[data-${attr}]`).forEach((d) => {
      d.onclick = () => {
        const k = `${prefix}-${d.dataset[attr]}`;
        S.career.checklist[k] = !S.career.checklist[k];
        save();
        d.classList.toggle('on', S.career.checklist[k]);
        sfx.tap();
      };
    });
  };
  toggleList('rc', 'rc');
  toggleList('hn', 'hn');

  $('#cv').onclick = () => { S.career.cvReady = !S.career.cvReady; save(); renderMe(nav, 'career'); };
  $('#gh').onclick = () => { S.career.githubReady = !S.career.githubReady; save(); renderMe(nav, 'career'); };

  const bump = (n) => {
    S.career.problemsSolved = Math.max(0, (S.career.problemsSolved || 0) + n);
    if (n > 0) addDsaEvidence(n);
    save();
    renderMe(nav, 'career');
  };
  $('#ps-minus').onclick = () => bump(-1);
  $('#ps-plus').onclick = () => bump(1);
  $('#ps-plus5').onclick = () => bump(5);

  $('#app-add').onclick = () => {
    const v = $('#app-in').value.trim();
    if (!v) { toast('Nhập công ty và vị trí', 'red'); return; }
    S.career.applications.push({ what: v, at: new Date().toISOString() });
    save();
    sfx.ok();
    renderMe(nav, 'career');
  };

  $('#cc-go').onclick = () => {
    const res = askAgent('career-coach', { text: $('#cc-in').value.trim() });
    $('#cc-out').innerHTML = `
      <div class="msg bot" style="max-width:100%;margin-top:12px">
        <div class="m-sum">${esc(res.summary)}</div>
        <div>${mini(res.explanationVi)}</div>
        ${res.nextAction ? `<div class="m-next">→ ${mini(res.nextAction)}</div>` : ''}
        ${res.checkQuestion ? `<div class="m-check">❓ ${mini(res.checkQuestion)}</div>` : ''}
      </div>`;
    sfx.tap();
  };
}

function addDsaEvidence(n) {
  // Giải bài có ghi chú pattern là bằng chứng "apply" cho DSA.
  import('../core/state.js').then((m) => m.addEvidence('dsa', 'apply', Math.min(n, 3)));
}

export function resetMe() { tab = 'profile'; }

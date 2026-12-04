/* ==========================================================================
   agents.js — các learning agent (roadmap §15)

   MVP 1 chạy HOÀN TOÀN bằng rule-based ở phía client:
     • Không gọi model trả phí.
     • Không có API key nào trong bundle — không có, nên không thể rò rỉ.
     • Nếu sau này thêm model thật, phải qua backend proxy giữ key (§15).

   Mỗi agent nhận context có cấu trúc và trả structured output đúng hợp đồng
   đã khai trong roadmap, để sau này thay engine mà UI không phải sửa.
   ========================================================================== */

import { S, masteryScore, weakestSkills, SKILL_LABELS } from '../core/state.js';

/* ---------- Khai báo agent + quy tắc bắt buộc ---------- */
export const AGENTS = [
  {
    id: 'orchestrator',
    name: 'Orchestrator',
    icon: '🧭',
    role: 'Chọn agent và nhiệm vụ tiếp theo cho bạn',
    rule: 'Không tự sửa project; chỉ điều phối và tóm tắt.',
    color: 'var(--purple)',
  },
  {
    id: 'tutor',
    name: 'Trợ lý học tập',
    icon: '🎓',
    role: 'Giải thích khái niệm từ số 0, theo đúng trình độ hiện tại của bạn',
    rule: 'Hỏi một câu kiểm tra trước khi tăng độ khó.',
    color: 'var(--blue)',
    placeholder: 'Bạn chưa hiểu khái niệm nào? Ví dụ: "vì sao input() trả về string?"',
    primary: true,
  },
  {
    id: 'code-coach',
    name: 'Code Coach',
    icon: '👨‍💻',
    role: 'Hướng dẫn viết code từng bước',
    rule: 'Cho hint trước, không đổ toàn bộ đáp án ngay.',
    color: 'var(--g)',
    placeholder: 'Bạn đang mắc ở đâu? Dán code hoặc mô tả việc bạn muốn làm.',
  },
  {
    id: 'debugger',
    name: 'Debugger',
    icon: '🔍',
    role: 'Đọc error và hướng dẫn bạn tìm nguyên nhân',
    rule: 'Yêu cầu reproduction; không đoán về file chưa được đọc.',
    color: 'var(--red)',
    placeholder: 'Dán nguyên văn error message / traceback vào đây.',
  },
  {
    id: 'math-coach',
    name: 'Math Coach',
    icon: '📐',
    role: 'Dạy toán bằng code và hình dung',
    rule: 'Trực giác trước công thức.',
    color: 'var(--gold)',
    placeholder: 'Khái niệm toán nào bạn muốn hiểu? Ví dụ: "Big-O", "xác suất", "log".',
  },
  {
    id: 'english-coach',
    name: 'English Coach',
    icon: '🗣️',
    role: 'Sửa commit, README, stand-up và phát âm',
    rule: 'Giữ nguyên thuật ngữ kỹ thuật bằng tiếng Anh.',
    color: '#4FD1C5',
    placeholder: 'Dán commit message, PR description hoặc câu tiếng Anh cần sửa.',
  },
  {
    id: 'reviewer',
    name: 'Reviewer',
    icon: '🧐',
    role: 'Review correctness, tests, readability, security',
    rule: 'Trả findings theo mức nghiêm trọng, kèm bằng chứng.',
    color: '#F6AD55',
    placeholder: 'Dán code bạn muốn review (kể cả code do AI viết).',
  },
  {
    id: 'career-coach',
    name: 'Career Coach',
    icon: '💼',
    role: 'Biến artifact của bạn thành CV bullet và câu trả lời phỏng vấn',
    rule: 'Chỉ dùng bằng chứng bạn đã thật sự làm — không bịa skill hay project.',
    color: '#F687B3',
    placeholder: 'Mô tả một việc bạn đã làm xong (project, lab, bug đã sửa).',
  },
];

export const findAgent = (id) => AGENTS.find((a) => a.id === id) || null;

/* ==========================================================================
   Mở dần agent (progressive disclosure)

   Người mới mở AI Studio chỉ thấy MỘT trợ lý. Bảy agent còn lại xuất hiện
   đúng lúc người học thật sự cần chúng — sau lỗi đầu tiên, sau bài English
   đầu tiên, sau lần ship đầu tiên. Thấy tám agent ngay từ ngày 1 không giúp
   gì, chỉ làm người mới bối rối không biết chọn cái nào.
   ========================================================================== */
const lessonsDone = () => Object.values(S.progress || {}).filter((p) => p.status === 'done').length;

const UNLOCKS = {
  tutor: () => ({ ok: true }),

  'english-coach': () => ({
    ok: (S.mastery.english?.evidence.explain || 0) > 0,
    why: 'Mở sau khi bạn hoàn thành phần English của một bài học',
  }),

  'math-coach': () => ({
    ok: (S.mastery.math?.evidence.recall || 0) > 0 || lessonsDone() >= 4,
    why: 'Mở khi bạn gặp phần toán đầu tiên, hoặc sau 4 bài học',
  }),

  'code-coach': () => ({
    ok: (S.stats.exercisesWrong || 0) >= 1 || lessonsDone() >= 4,
    why: 'Mở sau khi bạn gặp câu đầu tiên làm chưa đúng',
  }),

  debugger: () => ({
    ok: !!S.labs?.sawError || lessonsDone() >= 8,
    why: 'Mở sau khi bạn gặp lỗi thật lần đầu trong Code Lab',
  }),

  reviewer: () => ({
    ok: Object.keys(S.labs?.drillsPassed || {}).length > 0 || lessonsDone() >= 12,
    why: 'Mở sau khi bạn pass hết test của một bài drill trong Code Lab',
  }),

  'career-coach': () => ({
    ok: (S.stats.shipped || 0) >= 1,
    why: 'Mở sau khi bạn ship lab đầu tiên — nó chỉ dùng bằng chứng bạn thật sự có',
  }),

  orchestrator: (unlockedCount) => ({
    ok: unlockedCount >= 4,
    why: 'Mở khi bạn đã có từ 4 agent trở lên — lúc đó mới cần người điều phối',
  }),
};

/**
 * Trạng thái mở khoá của từng agent.
 * @returns {{id, agent, unlocked, why}[]} theo thứ tự: primary trước, rồi mở, rồi khoá.
 */
export function agentAvailability() {
  const base = AGENTS.filter((a) => a.id !== 'orchestrator').map((a) => {
    const u = (UNLOCKS[a.id] || (() => ({ ok: true })))();
    return { id: a.id, agent: a, unlocked: !!u.ok, why: u.why || '' };
  });

  const count = base.filter((x) => x.unlocked).length;
  const orch = findAgent('orchestrator');
  const ou = UNLOCKS.orchestrator(count);
  const all = [...base, { id: 'orchestrator', agent: orch, unlocked: !!ou.ok, why: ou.why }];

  return all.sort((a, b) => {
    const rank = (x) => (x.agent.primary ? 0 : x.unlocked ? 1 : 2);
    return rank(a) - rank(b);
  });
}

export const agentUnlocked = (id) => {
  const row = agentAvailability().find((x) => x.id === id);
  return row ? row.unlocked : false;
};

/* ---------- Hợp đồng output ---------- */
function out({ summary, explanationVi, keyTermsEn = [], nextAction, hint = '', checkQuestion = '', riskFlags = [] }) {
  return { summary, explanationVi, keyTermsEn, nextAction, hint, checkQuestion, riskFlags };
}

/* ==========================================================================
   Nhận diện lỗi Python/JS phổ biến — nền của Debugger
   ========================================================================== */
const ERROR_RULES = [
  {
    match: /SyntaxError|invalid syntax|unexpected EOF|Unexpected token/i,
    name: 'SyntaxError',
    vi:
      'Câu lệnh sai ngữ pháp, nên chương trình **chưa chạy dòng nào cả**. ' +
      'Gần như luôn là một ký tự: thiếu `:` cuối dòng if/for/def, thiếu `)` hoặc `"` đóng.',
    next: 'Mở đúng số dòng mà lỗi chỉ ra, rồi đếm số ngoặc mở và ngoặc đóng trên dòng đó và dòng ngay trên.',
    hint: 'Nếu lỗi nói "unexpected EOF" thì bạn thiếu một dấu đóng ở đâu đó phía trên, không phải ở dòng cuối.',
    check: 'Dòng gây lỗi có đủ dấu `:` ở cuối và số ngoặc mở bằng số ngoặc đóng chưa?',
    terms: ['syntax', 'unexpected', 'EOF'],
  },
  {
    match: /IndentationError|unexpected indent|expected an indented block/i,
    name: 'IndentationError',
    vi:
      'Python dùng thụt lề làm cú pháp, nên khoảng trắng đầu dòng bị sai. ' +
      'Thường do trộn Tab với dấu cách, hoặc quên thụt phần thân sau `if`/`for`/`def`.',
    next: 'Chọn cả hàm đó và thụt lại bằng 4 dấu cách. Trong VS Code, bật "Render Whitespace" để thấy Tab.',
    hint: 'Sau mỗi dòng kết thúc bằng `:` phải có ít nhất một dòng thụt vào.',
    check: 'Bạn đang dùng Tab hay dấu cách? Cả file có nhất quán không?',
    terms: ['indentation', 'indented block'],
  },
  {
    match: /NameError|is not defined/i,
    name: 'NameError',
    vi:
      'Bạn dùng một tên mà Python chưa biết. Hai nguyên nhân: **gõ sai tên**, ' +
      'hoặc **dùng trước khi gán** (code chạy từ trên xuống).',
    next: 'So từng chữ của tên trong lỗi với nơi bạn tạo nó. Rồi kiểm tra dòng gán có nằm TRƯỚC dòng dùng không.',
    hint: 'Lỗi này nêu rõ tên bị thiếu. Dùng Ctrl+F tìm chính tên đó trong file — nếu chỉ thấy 1 kết quả, đó là lỗi gõ sai.',
    check: 'Tên trong thông báo lỗi có khớp CHÍNH XÁC tên bạn đã gán không, kể cả chữ hoa chữ thường?',
    terms: ['not defined', 'name'],
  },
  {
    match: /TypeError/i,
    name: 'TypeError',
    vi:
      'Kiểu dữ liệu không làm được việc bạn yêu cầu. Kinh điển nhất: cộng chuỗi với số — ' +
      'thường vì `input()` luôn trả về string.',
    next: 'Thêm `print(type(x), x)` ngay trước dòng lỗi cho từng biến liên quan. Rồi bọc `int()` hoặc `str()` đúng chỗ.',
    hint: 'Nếu lỗi nhắc tới "str" và "int", bạn đang trộn chữ với số. Nếu nhắc "NoneType", một hàm nào đó thiếu `return`.',
    check: 'Biến đó đang có kiểu gì, và bạn CẦN nó có kiểu gì?',
    terms: ['TypeError', 'concatenate', 'NoneType', 'unsupported operand'],
  },
  {
    match: /ValueError/i,
    name: 'ValueError',
    vi:
      'Kiểu đúng nhưng **giá trị** không dùng được. Hay gặp nhất: `int("abc")` — ' +
      'bạn đưa một chuỗi, đúng kiểu, nhưng nội dung không phải số.',
    next: 'Bọc phần đổi kiểu trong `try/except ValueError` và hỏi lại người dùng, thay vì để sập.',
    hint: 'Khác TypeError: ở đây kiểu đã đúng, chỉ nội dung sai. Nên cách sửa là validate dữ liệu vào, không phải ép kiểu.',
    check: 'Giá trị thật mà người dùng gõ vào là gì? In nó ra trước khi đổi kiểu.',
    terms: ['ValueError', 'invalid literal'],
  },
  {
    match: /IndexError|list index out of range/i,
    name: 'IndexError',
    vi:
      'Bạn truy cập một vị trí không có trong list. List `n` phần tử chỉ có index từ `0` đến `n-1`.',
    next: 'In `len(list)` ngay trước dòng lỗi, rồi so với index bạn đang dùng.',
    hint: 'Nếu bạn dùng `range(len(x))` thì index đã an toàn. Lỗi thường ở chỗ cộng thêm 1, hoặc dùng `len(x)` làm index.',
    check: 'List đó có bao nhiêu phần tử, và bạn đang hỏi index số mấy?',
    terms: ['IndexError', 'out of range'],
  },
  {
    match: /KeyError/i,
    name: 'KeyError',
    vi: 'Key không tồn tại trong dict. Có thể do gõ sai tên key, hoặc dữ liệu thật thiếu trường đó.',
    next: 'In `list(d.keys())` để xem dict thật có những key nào. Rồi đổi sang `d.get("key", default)` nếu trường đó có thể thiếu.',
    hint: 'Dùng `"key" in d` để kiểm tra trước khi truy cập.',
    check: 'Dict đó thật sự có những key nào? In ra xem.',
    terms: ['KeyError'],
  },
  {
    match: /ZeroDivisionError|division by zero/i,
    name: 'ZeroDivisionError',
    vi: 'Mẫu số bằng 0. Thường do chia cho `len(list)` khi list đang rỗng.',
    next: 'Thêm guard clause ở đầu hàm: `if not items: return 0`.',
    hint: 'Đây là edge case "list rỗng" trong danh sách edge case ở tuần 10.',
    check: 'Hàm của bạn nên trả về gì khi không có dữ liệu nào?',
    terms: ['ZeroDivisionError'],
  },
  {
    match: /ModuleNotFoundError|No module named|Cannot find module/i,
    name: 'ModuleNotFoundError',
    vi: 'Thư viện chưa được cài trong môi trường đang chạy, hoặc bạn gõ sai tên module.',
    next: 'Chạy `pip install <tên-thư-viện>`. Nếu đã cài rồi mà vẫn lỗi, bạn đang chạy ở môi trường ảo khác — kiểm tra bằng `which python`.',
    hint: 'Tên để `pip install` có thể khác tên để `import` (vd: cài `pillow` nhưng `import PIL`).',
    check: 'Bạn cài thư viện vào cùng môi trường Python mà bạn đang chạy chương trình không?',
    terms: ['ModuleNotFoundError', 'No module named'],
  },
  {
    match: /FileNotFoundError|No such file or directory/i,
    name: 'FileNotFoundError',
    vi:
      'Lỗi này nói về **vị trí**, không phải về code. Terminal đang đứng ở folder khác với chỗ bạn nghĩ.',
    next: 'Chạy `pwd` và `ls` trước khi sửa bất cứ dòng code nào. 9/10 lần bạn chỉ đang đứng sai folder.',
    hint: 'Nếu đây là lần đầu chạy app có lưu file, file dữ liệu chưa tồn tại — hãy bắt lỗi này và trả về list rỗng.',
    check: '`ls` có thấy file đó trong folder hiện tại không?',
    terms: ['FileNotFoundError', 'No such file'],
  },
  {
    match: /Address already in use|EADDRINUSE/i,
    name: 'Address already in use',
    vi: 'Một process cũ vẫn đang giữ port đó — thường là server bạn chạy lần trước chưa tắt.',
    next: 'Chạy `lsof -i :8000` để lấy PID, rồi `kill <PID>`. Hoặc chạy server ở port khác.',
    hint: 'Không phải lỗi code. Đây là lỗi môi trường.',
    check: 'Process nào đang giữ port đó?',
    terms: ['Address already in use', 'port'],
  },
  {
    match: /401|Unauthorized/i,
    name: '401 Unauthorized',
    vi: 'Request chưa được xác thực — thiếu hoặc sai token/credential. Khác `403`, nghĩa là "đã đăng nhập nhưng không có quyền".',
    next: 'Kiểm tra header `Authorization` có được gửi không, và token còn hiệu lực không.',
    hint: 'Đừng dán token thật vào đây hay vào code. Dùng biến môi trường.',
    check: 'Bạn có gửi header xác thực, và token còn hạn không?',
    terms: ['401', 'Unauthorized', 'token'],
    risk: 'Không bao giờ dán token hay API key vào code, chat, hay commit.',
  },
  {
    match: /500|Internal Server Error/i,
    name: '500 Internal Server Error',
    vi: 'Code phía server sập. Nếu nguyên nhân là dữ liệu người dùng gửi sai, thì đây là **thiếu validation** — lẽ ra phải trả `422`.',
    next: 'Xem log của server để lấy traceback thật. `500` ở phía client không bao giờ cho bạn đủ thông tin.',
    hint: 'Người dùng gửi dữ liệu sai thì phải nhận 4xx. Trả 500 nghĩa là bạn chưa chặn dữ liệu xấu.',
    check: 'Log server nói gì ở đúng thời điểm request đó?',
    terms: ['500', 'Internal Server Error'],
  },
];

/* ==========================================================================
   Phát hiện secret — chạy cho mọi input, mọi agent
   ========================================================================== */
const SECRET_PATTERNS = [
  { re: /sk-[A-Za-z0-9]{16,}/, what: 'OpenAI-style API key' },
  { re: /sk-ant-[A-Za-z0-9\-_]{16,}/, what: 'Anthropic API key' },
  { re: /gh[pousr]_[A-Za-z0-9]{20,}/, what: 'GitHub token' },
  { re: /AKIA[0-9A-Z]{16}/, what: 'AWS access key id' },
  { re: /AIza[0-9A-Za-z\-_]{30,}/, what: 'Google API key' },
  { re: /eyJ[A-Za-z0-9\-_]{10,}\.[A-Za-z0-9\-_]{10,}\./, what: 'JWT' },
  { re: /(password|passwd|secret|api[_-]?key|token)\s*[:=]\s*["'][^"'\s]{6,}["']/i, what: 'credential gán cứng trong code' },
  { re: /postgres(ql)?:\/\/[^\s:]+:[^\s@]+@/i, what: 'database connection string có mật khẩu' },
  { re: /-----BEGIN [A-Z ]*PRIVATE KEY-----/, what: 'private key' },
];

export function scanSecrets(text) {
  const found = [];
  for (const p of SECRET_PATTERNS) {
    if (p.re.test(String(text || ''))) found.push(p.what);
  }
  return [...new Set(found)];
}

/* ==========================================================================
   Reviewer — quét code smell có bằng chứng
   ========================================================================== */
const SMELLS = [
  {
    id: 'bare-except',
    severity: 'high',
    re: /except\s*:|except\s+Exception\s*:[\s\S]{0,40}pass|catch\s*\([\s\S]{0,20}\)\s*\{\s*\}/,
    title: 'Bắt mọi lỗi rồi bỏ qua',
    why: '`except:` trần (hoặc catch rỗng) nuốt cả bug thật. Lỗi sẽ im lặng và rất khó tìm.',
    fix: 'Nêu rõ loại lỗi bạn lường trước (`except ValueError:`) và xử lý tử tế, đừng dùng `pass`.',
  },
  {
    id: 'hardcoded-secret',
    severity: 'critical',
    re: /(password|api[_-]?key|secret|token)\s*[:=]\s*["'][^"'\s]{4,}["']/i,
    title: 'Secret gán cứng trong code',
    why: 'Mọi thứ trong code sẽ vào Git, và một khi đã push thì coi như đã công khai.',
    fix: 'Đọc từ biến môi trường: `os.environ["API_KEY"]`, và thêm `.env` vào `.gitignore`.',
  },
  {
    id: 'sql-concat',
    severity: 'critical',
    re: /(SELECT|INSERT|UPDATE|DELETE)[^;\n]*["']\s*\+|f["']\s*(SELECT|INSERT|UPDATE|DELETE)[^"']*\{/i,
    title: 'Nối chuỗi để tạo câu SQL',
    why: 'Đây là lỗ hổng SQL injection. Người dùng có thể gửi dữ liệu làm đổi cả câu query.',
    fix: 'Dùng tham số hoá: `cursor.execute("… WHERE id = ?", (user_id,))`.',
  },
  {
    id: 'magic-number',
    severity: 'low',
    re: /[*/+\-]\s*0\.\d{1,3}\b[\s\S]*[*/+\-]\s*0\.\d{1,3}\b/,
    title: 'Magic number lặp lại',
    why: 'Cùng một hằng số xuất hiện nhiều chỗ. Sửa một chỗ, quên chỗ khác là cách bug sinh ra.',
    fix: 'Đặt tên: `TAX_RATE = 0.1` ở đầu file, rồi dùng tên đó.',
  },
  {
    id: 'deep-nesting',
    severity: 'medium',
    re: /\n {16,}\S/,
    title: 'Thụt lề quá sâu',
    why: 'Quá 3 tầng lồng nhau thì rất khó đọc và khó test.',
    fix: 'Dùng guard clause và return sớm để làm phẳng, hoặc tách phần trong ra thành hàm riêng.',
  },
  {
    id: 'print-debug',
    severity: 'low',
    re: /print\s*\(\s*["'](debug|here|test|aaa|xxx|1{2,})/i,
    title: 'Còn sót print debug',
    why: 'Print tạm thời lẫn vào output thật làm log khó đọc.',
    fix: 'Xoá sau khi sửa xong, hoặc chuyển sang `logging.debug()`.',
  },
  {
    id: 'mutate-while-iterating',
    severity: 'high',
    re: /for\s+(\w+)\s+in\s+(\w+)\s*:[\s\S]{0,120}?\2\.(remove|pop)\s*\(/,
    title: 'Sửa list ngay khi đang lặp qua nó',
    why: 'Python sẽ bỏ sót phần tử. Kết quả sai nhưng không có lỗi nào được báo.',
    fix: 'Tạo list mới chứa phần tử muốn giữ, thay vì xoá khỏi list đang lặp.',
  },
  {
    id: 'eq-none',
    severity: 'low',
    re: /==\s*None|!=\s*None/,
    title: 'So sánh với None bằng ==',
    why: 'Quy ước Python là dùng `is None` / `is not None` — rõ nghĩa hơn và đúng trong mọi trường hợp.',
    fix: 'Đổi `x == None` thành `x is None`.',
  },
  {
    id: 'no-return',
    severity: 'medium',
    re: /def\s+(calc|compute|get|total|sum|average|avg)\w*\s*\([^)]*\)\s*:(?:[^\n]*\n)(?:(?! *return)[^\n]*\n){0,8}?(?=\ndef |\n[^ \n])/,
    title: 'Hàm tính toán nhưng không có return',
    why: 'Hàm có tên kiểu tính toán mà không `return` thì trả về `None`, nên kết quả không dùng lại được.',
    fix: 'Trả giá trị về bằng `return` thay vì chỉ `print`.',
  },
];

function reviewCode(code) {
  const findings = [];
  for (const s of SMELLS) {
    const m = s.re.exec(code);
    if (m) {
      const upTo = code.slice(0, m.index);
      findings.push({ ...s, line: upTo.split('\n').length, evidence: String(m[0]).slice(0, 70).trim() });
    }
  }
  const order = { critical: 0, high: 1, medium: 2, low: 3 };
  return findings.sort((a, b) => order[a.severity] - order[b.severity]);
}

/* ==========================================================================
   English Coach — kiểm tra commit message / câu tiếng Anh
   ========================================================================== */
const CONVENTIONAL = /^(feat|fix|docs|style|refactor|test|chore|perf|build|ci)(\([a-z0-9\-]+\))?: .{3,}/;

function coachEnglish(text) {
  const t = String(text || '').trim();
  const notes = [];
  const first = t.split('\n')[0];

  if (/^(feat|fix|docs|refactor|test|chore|perf|style|ci|build)\b/i.test(first) || first.includes(':')) {
    if (!CONVENTIONAL.test(first)) {
      notes.push('Commit message gần đúng quy ước nhưng chưa khớp: cần dạng `type: mô tả ngắn`, type viết thường, có dấu hai chấm và một dấu cách.');
    } else {
      notes.push('Commit message đúng quy ước conventional commits.');
    }
    if (/\.$/.test(first)) notes.push('Bỏ dấu chấm cuối dòng tiêu đề commit — quy ước là không có.');
    if (first.length > 72) notes.push(`Dòng tiêu đề dài ${first.length} ký tự; nên giữ dưới 72 để Git hiển thị đẹp.`);
  }

  if (/\b(I|we)\s+(fix|add|update|make|change)\b/i.test(t)) {
    notes.push('Commit message thường viết ở thể mệnh lệnh: "add validation", không phải "I added validation".');
  }
  if (/\b(it works|works now|done|fixed it|ok now)\b/i.test(t)) {
    notes.push('"It works" không nói được gì cho người review. Hãy nêu *đã kiểm chứng thế nào*: test nào chạy, dữ liệu nào thử.');
  }
  if (/\b(sửa|thêm|lỗi|chương trình|biến|hàm)\b/i.test(t)) {
    notes.push('Có từ tiếng Việt trong văn bản. README, commit và PR nên viết toàn bộ bằng tiếng Anh.');
  }
  if (/\bvery\s+(good|bad|easy|hard)\b/i.test(t)) {
    notes.push('Thay "very good/bad" bằng từ cụ thể hơn: "reliable", "slow", "fragile", "straightforward".');
  }
  if (t.length < 15) notes.push('Quá ngắn để đánh giá. Viết thêm một câu nữa.');

  const terms = ['request', 'response', 'dependency', 'validation', 'edge case', 'root cause', 'regression'];
  const missing = terms.filter((x) => !t.toLowerCase().includes(x));

  return { notes, suggestTerms: missing.slice(0, 3) };
}

/* ==========================================================================
   API chính
   ========================================================================== */
export function askAgent(agentId, context = {}) {
  const text = String(context.text || '').trim();
  const lesson = context.lesson || null;
  const risks = scanSecrets(text).map((w) => `Phát hiện có thể là ${w} trong nội dung bạn dán — đừng chia sẻ, và hãy thu hồi/tạo lại nó nếu đó là key thật.`);

  switch (agentId) {
    case 'orchestrator': return orchestrate(context, risks);
    case 'debugger':     return debug(text, risks);
    case 'tutor':        return tutor(text, lesson, risks);
    case 'code-coach':   return codeCoach(text, context, risks);
    case 'math-coach':   return mathCoach(text, risks);
    case 'english-coach':return english(text, risks);
    case 'reviewer':     return review(text, risks);
    case 'career-coach': return career(text, risks);
    default:
      return out({
        summary: 'Agent không tồn tại',
        explanationVi: 'Hãy chọn một agent trong danh sách.',
        nextAction: 'Quay lại danh sách agent.',
      });
  }
}

/* ---------- Orchestrator ---------- */
function orchestrate(ctx, risks) {
  const weak = weakestSkills(2);
  const lesson = ctx.lesson;
  const pick = masteryScore('english') < 35 ? 'english-coach'
    : masteryScore('math') < 35 ? 'math-coach'
    : masteryScore(weak[0]) < 40 ? 'tutor'
    : 'code-coach';
  const agent = findAgent(pick);

  return out({
    summary: `Nên làm tiếp: ${lesson ? lesson.title : 'bài tiếp theo trong Today'}`,
    explanationVi:
      `Điểm yếu nhất hiện tại của bạn là **${SKILL_LABELS[weak[0]]}** (${masteryScore(weak[0])}%)` +
      ` và **${SKILL_LABELS[weak[1]]}** (${masteryScore(weak[1])}%).\n` +
      `Với một nhiệm vụ, chỉ nên dùng **một agent chính + một reviewer** — nhiều hơn chỉ gây rối và tốn thời gian.\n` +
      `Agent phù hợp lúc này: **${agent.name}** — ${agent.role.toLowerCase()}.`,
    keyTermsEn: ['orchestrate', 'next action', 'weak skill'],
    nextAction: `Mở ${agent.name} và mang theo một câu hỏi cụ thể.`,
    checkQuestion: 'Bạn định hỏi agent đó câu gì? Viết ra trước khi mở.',
    riskFlags: risks,
  });
}

/* ---------- Debugger ---------- */
function debug(text, risks) {
  if (!text) {
    return out({
      summary: 'Cần reproduction trước khi chẩn đoán',
      explanationVi:
        'Tôi không đoán về code chưa được đọc. Hãy cho tôi ba thứ:\n' +
        '• Nguyên văn error message (dán cả traceback)\n' +
        '• Bạn đã làm gì để lỗi xuất hiện\n' +
        '• Bạn **kỳ vọng** gì và **thực tế** nhận được gì',
      keyTermsEn: ['reproduce', 'traceback', 'expected vs actual'],
      nextAction: 'Dán nguyên văn error message vào đây.',
      checkQuestion: 'Lỗi này có xuất hiện lại mỗi lần bạn làm cùng một việc không?',
      riskFlags: risks,
    });
  }

  const rule = ERROR_RULES.find((r) => r.match.test(text));
  if (!rule) {
    const line = /line (\d+)/i.exec(text);
    return out({
      summary: 'Chưa nhận ra loại lỗi này — đây là quy trình chung',
      explanationVi:
        'Tôi không khớp được lỗi này với mẫu nào đã biết, nên áp dụng quy trình 3 bước của tuần 7:\n' +
        '**1.** Đọc **dòng cuối cùng** của traceback — đó là loại lỗi và lý do.\n' +
        `**2.** Mở đúng số dòng được chỉ ra${line ? ` (ở đây là dòng ${line[1]})` : ''} và dòng ngay trên nó.\n` +
        '**3.** In `print(type(x), x)` cho từng biến trên dòng đó.',
      keyTermsEn: ['traceback', 'root cause', 'narrow down'],
      nextAction: 'Dán cho tôi **dòng cuối cùng** của traceback và dòng code mà nó chỉ tới.',
      hint: 'Nếu chương trình chạy xong mà kết quả sai (không có traceback), hãy đặt một print ở giữa để thu hẹp vùng lỗi.',
      checkQuestion: 'Kỳ vọng của bạn là gì, và thực tế nhận được gì?',
      riskFlags: risks,
    });
  }

  return out({
    summary: `${rule.name} — ${rule.name === 'FileNotFoundError' ? 'lỗi về vị trí, không phải về code' : 'đã nhận diện được'}`,
    explanationVi: rule.vi,
    keyTermsEn: rule.terms,
    nextAction: rule.next,
    hint: rule.hint,
    checkQuestion: rule.check,
    riskFlags: rule.risk ? [...risks, rule.risk] : risks,
  });
}

/* ---------- Tutor ---------- */
const CONCEPTS = [
  {
    keys: ['input', 'string', 'chuỗi', 'ép kiểu', 'int('],
    title: 'Vì sao input() luôn trả về string',
    vi:
      'Bàn phím chỉ gửi **ký tự**. Python không đoán ý bạn, nên nó trả về đúng những ký tự đó dưới dạng `str`.\n' +
      'Người dùng gõ `20` thì bạn nhận `"20"` — nhìn giống số nhưng là chữ.\n' +
      'Muốn số thì nói rõ: `int(input("Tuổi? "))`. Đọc từ trong ra ngoài: input lấy chữ → int đổi thành số.',
    next: 'Thử `n = input("Số? ")` rồi `print(type(n))` để thấy tận mắt.',
    check: 'Nếu người dùng gõ "hai mươi" thì `int()` sẽ làm gì?',
    terms: ['input', 'convert', 'string', 'integer'],
  },
  {
    keys: ['biến', 'variable', 'gán', 'assign'],
    title: 'Biến là cái hộp có tên',
    vi:
      'Biến là một cái tên trỏ tới một giá trị. Dấu `=` nghĩa là **"gán vào"**, không phải "bằng nhau".\n' +
      'Một biến chỉ giữ **một** giá trị tại một thời điểm — gán lại thì giá trị cũ bị thay thế.',
    next: 'Chạy `x = 1` rồi `x = 2` rồi `print(x)` và tự giải thích vì sao ra 2.',
    check: 'Sau `a = 5` và `b = a` và `a = 9`, thì `b` bằng mấy?',
    terms: ['variable', 'assign', 'value'],
  },
  {
    keys: ['return', 'print', 'hàm', 'function'],
    title: 'print cho người xem, return cho code dùng',
    vi:
      '`print` hiện chữ ra màn hình — người đọc thấy, nhưng chương trình không "giữ" gì cả.\n' +
      '`return` đưa giá trị **về cho dòng code đã gọi hàm**, nên bạn tính tiếp được.\n' +
      'Hàm không có `return` sẽ trả về `None`, và `None + 1` sẽ TypeError.',
    next: 'Viết `def add(a,b): return a+b` rồi thử `print(add(2,3) * 10)`. Đổi `return` thành `print` và xem lỗi.',
    check: 'Nếu hàm chỉ `print` kết quả, bạn có dùng lại kết quả đó ở nơi khác được không?',
    terms: ['return', 'return value', 'None'],
  },
  {
    keys: ['range', 'vòng lặp', 'loop', 'for'],
    title: 'Vì sao range(3) cho 0, 1, 2',
    vi:
      '`range(a, b)` lấy từ `a` tới `b - 1`: **số đầu có, số cuối không**.\n' +
      'Nên `range(3)` là 0, 1, 2 — đúng 3 số. Và `range(a, b)` luôn có đúng `b - a` phần tử.\n' +
      'Nhớ công thức đó là bạn không bao giờ bị lệch một đơn vị (off-by-one).',
    next: 'Muốn in 1..5 thì viết `range(1, 6)`. Thử và kiểm tra bằng `len(list(range(1,6)))`.',
    check: '`range(2, 7)` có bao nhiêu số?',
    terms: ['range', 'off-by-one', 'iterate'],
  },
  {
    keys: ['index', 'list', 'mảng', 'out of range'],
    title: 'Index đếm từ 0',
    vi:
      'Phần tử đầu tiên ở vị trí `0`. List có `n` phần tử thì index hợp lệ là `0` tới `n-1`.\n' +
      'Index âm đếm từ cuối: `-1` là phần tử cuối cùng.\n' +
      '`list[n]` luôn IndexError, vì vị trí đó vượt một bậc.',
    next: 'Với `a = [10,20,30]`, thử `a[0]`, `a[-1]`, `a[1:3]`, rồi `a[3]` để thấy lỗi.',
    check: 'List có 5 phần tử thì index lớn nhất hợp lệ là bao nhiêu?',
    terms: ['index', 'out of range', 'slice'],
  },
  {
    keys: ['dict', 'từ điển', 'key', 'get'],
    title: 'Dict tra theo tên, list tra theo số',
    vi:
      'List giữ **thứ tự** và tra bằng số. Dict tra bằng **tên khoá**, và key phải duy nhất.\n' +
      'Truy cập key không tồn tại bằng `[]` sẽ KeyError và dừng chương trình. ' +
      '`d.get("k", default)` an toàn hơn vì nó trả về giá trị mặc định.',
    next: 'Thử `d = {"a":1}` rồi so sánh `d["z"]` với `d.get("z", 0)`.',
    check: 'Khi nào bạn nên dùng dict thay vì list?',
    terms: ['dictionary', 'key', 'lookup', 'missing key'],
  },
  {
    keys: ['git', 'commit', 'branch', 'push'],
    title: 'Git lưu lịch sử, GitHub lưu trên mạng',
    vi:
      '**Git** chạy trên máy bạn và chụp ảnh dự án mỗi lần bạn `commit`. **GitHub** là website lưu bản sao đó.\n' +
      'Vòng hằng ngày: `git status` (đã đổi gì) → `git add` (xếp lên khay) → `git commit` (chụp) → `git push` (đẩy lên).\n' +
      'Cái khay (staging) tồn tại vì bạn thường sửa nhiều file nhưng chỉ muốn commit những file thuộc cùng một việc.',
    next: 'Chạy `git log --oneline` để xem lịch sử commit của bạn.',
    check: 'Vì sao có bước `git add` mà không commit thẳng?',
    terms: ['repository', 'commit', 'stage', 'push'],
  },
  {
    keys: ['big-o', 'big o', 'phức tạp', 'complexity', 'chậm'],
    title: 'Big-O đo tốc độ tăng, không đo giây',
    vi:
      'Big-O trả lời: **dữ liệu tăng gấp đôi thì thời gian tăng bao nhiêu?**\n' +
      'Không vòng lặp → O(1). Một vòng lặp → O(n). Vòng lặp trong vòng lặp → O(n²). Chia đôi mỗi bước → O(log n).\n' +
      'Với n = 1000: O(n) là 1.000 bước, O(n²) là 1.000.000 bước. Code O(n²) chạy mượt khi test, treo khi chạy thật.',
    next: 'Đổi một chỗ tra cứu từ `list` sang `set` và đo lại thời gian — đây là tối ưu dễ nhất.',
    check: 'n tăng 10 lần thì thuật toán O(n²) chậm hơn bao nhiêu lần?',
    terms: ['complexity', 'nested loop', 'linear', 'scale'],
  },
  {
    keys: ['test', 'assert', 'pytest'],
    title: 'Test là lưới an toàn cho lần sửa sau',
    vi:
      '`assert điều_kiện` nói "cái này phải đúng". Nếu sai, bạn nhận AssertionError ngay tại dòng đó.\n' +
      'Giá trị thật của test không phải lúc viết, mà là **lần sau** khi bạn sửa code: chạy lại là biết ngay còn đúng hay không.\n' +
      'Test ba nhóm: trường hợp thường, trường hợp biên (0, rỗng, âm), và dữ liệu lạ. Bug hầu như luôn trốn ở nhóm thứ hai.',
    next: 'Viết 3 assert cho một hàm bạn đã có, trong đó một cái cho list rỗng.',
    check: 'Edge case quan trọng nhất của hàm `average(nums)` là gì?',
    terms: ['test case', 'edge case', 'assert', 'regression'],
  },
  {
    keys: ['http', 'api', 'status', 'rest', 'json'],
    title: 'HTTP là một cặp request/response',
    vi:
      'Client gửi **request** (method + path + headers + body), server trả **response** (status code + body). Mỗi lần là một cặp độc lập.\n' +
      'Chữ số đầu của status nói tất cả: **2xx** thành công, **4xx** bạn gửi sai, **5xx** code server sai.\n' +
      '`401` là chưa đăng nhập; `403` là đã đăng nhập nhưng không có quyền.',
    next: 'Chạy `curl -i https://api.github.com` và đọc dòng status đầu tiên.',
    check: 'API trả 500 khi người dùng gửi dữ liệu sai — lỗi đó của ai?',
    terms: ['request', 'response', 'status code', 'endpoint'],
  },
];

function tutor(text, lesson, risks) {
  const q = text.toLowerCase();
  const hit = q && CONCEPTS.find((c) => c.keys.some((k) => q.includes(k)));

  if (hit) {
    return out({
      summary: hit.title,
      explanationVi: hit.vi,
      keyTermsEn: hit.terms,
      nextAction: hit.next,
      checkQuestion: hit.check,
      riskFlags: risks,
    });
  }

  if (!text) {
    return out({
      summary: 'Bạn đang mắc ở khái niệm nào?',
      explanationVi:
        'Hỏi tôi một khái niệm cụ thể thì tôi giải thích được từ đầu. Vài câu tôi trả lời tốt nhất:\n' +
        '• "vì sao input() trả về string?"\n' +
        '• "khác nhau giữa print và return?"\n' +
        '• "vì sao range(3) cho 0, 1, 2?"\n' +
        '• "Big-O là gì?"\n' +
        '• "khi nào dùng dict thay vì list?"',
      keyTermsEn: ['concept', 'explain', 'from scratch'],
      nextAction: 'Gõ một câu hỏi cụ thể vào ô bên dưới.',
      riskFlags: risks,
    });
  }

  return out({
    summary: 'Chưa có bài giải thích sẵn cho câu này',
    explanationVi:
      `Tôi chạy bằng rule nên chỉ trả lời chắc chắn những khái niệm đã được biên soạn.\n` +
      (lesson ? `Bài bạn đang học — **${lesson.title}** — có phần lý thuyết giải thích chính khái niệm này; hãy đọc lại phần Learn.\n` : '') +
      'Nếu vẫn chưa rõ, hãy hỏi lại bằng một câu hẹp hơn, nêu đúng từ khoá bạn không hiểu.',
    keyTermsEn: ['rephrase', 'narrow question'],
    nextAction: 'Hỏi lại bằng một câu chỉ chứa một khái niệm duy nhất.',
    checkQuestion: 'Bạn hiểu tới đâu rồi, và chỗ đầu tiên bạn thấy mơ hồ là ở đâu?',
    riskFlags: risks,
  });
}

/* ---------- Code Coach (hint trước, không đổ đáp án) ---------- */
function codeCoach(text, ctx, risks) {
  const level = Math.min(3, Math.max(1, ctx.hintLevel || 1));

  if (!text) {
    return out({
      summary: 'Mô tả việc bạn muốn làm, bằng tiếng Việt thường',
      explanationVi:
        'Tôi hướng dẫn tốt nhất khi bạn nói rõ **đầu vào** và **đầu ra mong muốn**.\n' +
        'Trước khi viết dòng code nào, hãy viết các bước ra tiếng Việt. Mỗi bước sẽ thành một hàm.',
      keyTermsEn: ['break down', 'input', 'expected output'],
      nextAction: 'Viết 3–5 bước bằng tiếng Việt cho việc bạn muốn làm, rồi dán vào đây.',
      checkQuestion: 'Đầu vào là gì và đầu ra mong muốn là gì?',
      riskFlags: risks,
    });
  }

  const hasCode = /[={}();]|def |function |return/.test(text);
  const steps = [
    {
      vi:
        'Mức 1 — **chưa có code**:\n' +
        'Chia việc thành các bước nhỏ, mỗi bước một hàm có `return`:\n' +
        '• lấy dữ liệu → `get_input()`\n' +
        '• kiểm tra hợp lệ → `is_valid(x)`\n' +
        '• tính → `calculate(x)`\n' +
        '• hiển thị → `show(result)`\n\n' +
        'Viết tên 4 hàm đó trước, thân hàm để `pass`. Bạn sẽ thấy mỗi hàm chỉ cần 2–5 dòng.',
      next: 'Viết khung 4 hàm với thân `pass`, rồi quay lại đây hỏi mức 2.',
    },
    {
      vi:
        'Mức 2 — **điền thân hàm**:\n' +
        'Làm hàm **dễ nhất trước**, thường là hàm kiểm tra hợp lệ. Viết `assert` cho nó ngay khi viết xong.\n' +
        'Mỗi hàm nên `return` một giá trị, không `print` bên trong — như vậy mới test được.\n' +
        'Nếu một hàm cần hơn 10 dòng, nó đang làm nhiều hơn một việc; tách tiếp.',
      next: 'Viết xong một hàm + 2 assert cho nó, rồi chạy thử.',
    },
    {
      vi:
        'Mức 3 — **mắc ở một hàm cụ thể**:\n' +
        'Làm ba việc này theo thứ tự:\n' +
        '1. Viết ra **expected** và **actual** cho một đầu vào cụ thể\n' +
        '2. Thêm `print(type(x), x)` ở đầu hàm\n' +
        '3. Nếu có traceback, mang nó sang **Debugger** — agent đó chuyên việc này\n\n' +
        'Tôi không viết hộ đáp án: nếu bạn không giải thích được code thì bài chưa được tính là mastered.',
      next: 'Dán hàm đó kèm expected/actual, hoặc mở Debugger nếu có error message.',
    },
  ];
  const s = steps[level - 1];

  return out({
    summary: `Hint mức ${level}/3${hasCode ? ' — đã thấy code của bạn' : ''}`,
    explanationVi: s.vi,
    keyTermsEn: ['single responsibility', 'helper function', 'expected vs actual'],
    nextAction: s.next,
    hint: level < 3 ? 'Bấm "Hint sâu hơn" nếu bạn đã thử mà vẫn mắc.' : 'Đây là mức hint cuối — tôi sẽ không đưa code hoàn chỉnh.',
    checkQuestion: 'Bạn giải thích được từng dòng mình vừa viết làm gì chưa?',
    riskFlags: risks,
  });
}

/* ---------- Math Coach ---------- */
const MATH_TOPICS = [
  {
    keys: ['big-o', 'big o', 'phức tạp', 'complexity'],
    title: 'Big-O: tốc độ tăng',
    vi:
      '**Trực giác trước:** tưởng tượng bạn tìm một cái tên trong sổ.\n' +
      '• Lật từng trang → mỗi trang thêm vào là thêm một bước → O(n)\n' +
      '• Lật giữa sổ rồi bỏ nửa → O(log n), vì mỗi bước loại một nửa\n' +
      '• So mọi tên với mọi tên → O(n²)\n\n' +
      '**Công thức sau:** với n = 1000 thì O(n) là 1.000 bước, O(log n) khoảng 10, O(n²) là 1.000.000.',
    code: 'n = 1000\nprint(n)       # O(n)\nprint(n * n)   # O(n^2)',
    next: 'Đếm số vòng lặp lồng nhau trong một hàm của bạn — đó là số mũ của n.',
    check: 'n tăng 10 lần thì O(n²) chậm hơn bao nhiêu lần?',
  },
  {
    keys: ['xác suất', 'probability', 'bayes'],
    title: 'Xác suất: đếm khả năng',
    vi:
      '**Trực giác trước:** xác suất là "số cách thành công chia số cách tổng".\n' +
      'Tung 2 đồng xu có 4 kết cục (NN, NS, SN, SS). Hai mặt ngửa là 1 trong 4 → 0.25.\n\n' +
      '**Quy tắc:** các sự kiện độc lập thì **nhân** xác suất. 0.5 × 0.5 = 0.25 — khớp với cách đếm.',
    code: 'import random\nhits = sum(1 for _ in range(10000)\n           if random.random() < 0.5 and random.random() < 0.5)\nprint(hits / 10000)   # ~0.25',
    next: 'Chạy mô phỏng 10.000 lần và so với con số lý thuyết. Đây là Monte Carlo ở dạng đơn giản nhất.',
    check: 'Tung 3 đồng xu, xác suất được cả 3 mặt ngửa là bao nhiêu?',
  },
  {
    keys: ['log', 'logarit', 'logarithm'],
    title: 'Logarit: cần bao nhiêu lần nhân đôi',
    vi:
      '**Trực giác trước:** `log₂(n)` trả lời "phải nhân đôi bao nhiêu lần để từ 1 lên tới n?"\n' +
      '1 → 2 → 4 → 8 → 16: bốn lần, nên log₂(16) = 4.\n\n' +
      'Vì vậy binary search trên 1 triệu phần tử chỉ cần ~20 bước: 2²⁰ ≈ 1 triệu.',
    code: 'import math\nprint(math.log2(16))        # 4.0\nprint(math.log2(1_000_000))  # ~19.9',
    next: 'Tính xem cần bao nhiêu bước binary search cho 1 tỉ phần tử.',
    check: 'log₂(1024) bằng bao nhiêu?',
  },
  {
    keys: ['lãi', 'kép', 'compound', 'return', 'lợi suất'],
    title: 'Lãi kép: nhân liên tiếp, không cộng',
    vi:
      '**Trực giác trước:** năm thứ hai bạn ăn lãi trên cả phần lãi của năm thứ nhất. Vì vậy đường tăng là đường cong, không phải đường thẳng.\n\n' +
      '**Công thức sau:** `cuối = đầu × (1 + r)^n`.\n' +
      '1000 với 7% trong 10 năm: 1000 × 1.07¹⁰ ≈ 1967, trong khi cộng đơn giản chỉ cho 1700.',
    code: 'print(round(1000 * 1.07 ** 10, 2))   # 1967.15',
    next: 'Viết hàm `grow(start, rate, years)` và so với lãi đơn.',
    check: '1000 với 10%/năm, sau 2 năm là bao nhiêu?',
  },
  {
    keys: ['trung bình', 'mean', 'median', 'độ lệch', 'std', 'thống kê'],
    title: 'Mean, median và độ lệch chuẩn',
    vi:
      '**Trực giác trước:** mean là điểm cân của dữ liệu; median là giá trị đứng giữa khi xếp theo thứ tự.\n' +
      'Một giá trị cực lớn kéo mean đi nhưng gần như không ảnh hưởng median — nên lương thường được báo bằng median.\n\n' +
      '**Độ lệch chuẩn** đo dữ liệu tản ra bao xa so với mean. Cùng mean, std lớn hơn nghĩa là rủi ro cao hơn.',
    code: 'import statistics as st\nxs = [1, 2, 2, 3, 100]\nprint(st.mean(xs))    # 21.6\nprint(st.median(xs))  # 2\nprint(round(st.stdev(xs), 2))',
    next: 'Tính mean và median cho dữ liệu chi tiêu của bạn và giải thích vì sao chúng lệch nhau.',
    check: 'Vì sao báo cáo lương thường dùng median thay vì mean?',
  },
];

function mathCoach(text, risks) {
  const q = text.toLowerCase();
  const hit = q && MATH_TOPICS.find((t) => t.keys.some((k) => q.includes(k)));

  if (!hit) {
    return out({
      summary: 'Chọn một khái niệm toán',
      explanationVi:
        'Tôi dạy theo thứ tự: **trực giác → công thức → code → câu hỏi kiểm tra**.\n' +
        'Các chủ đề tôi có sẵn: Big-O, xác suất, logarit, lãi kép, mean/median/độ lệch chuẩn.',
      keyTermsEn: ['intuition', 'formula', 'verify'],
      nextAction: 'Gõ tên một khái niệm trong danh sách trên.',
      riskFlags: risks,
    });
  }

  return out({
    summary: hit.title,
    explanationVi: hit.vi + (hit.code ? `\n\n\`\`\`\n${hit.code}\n\`\`\`` : ''),
    keyTermsEn: ['intuition', 'formula', 'simulate'],
    nextAction: hit.next,
    checkQuestion: hit.check,
    riskFlags: risks,
  });
}

/* ---------- English Coach ---------- */
function english(text, risks) {
  if (!text) {
    return out({
      summary: 'Dán văn bản tiếng Anh cần sửa',
      explanationVi:
        'Tôi sửa commit message, PR description, README và stand-up update.\n' +
        'Tôi **giữ nguyên thuật ngữ kỹ thuật bằng tiếng Anh** — `request`, `endpoint`, `dependency` không dịch sang tiếng Việt.',
      keyTermsEn: ['commit message', 'pull request', 'stand-up'],
      nextAction: 'Dán một commit message hoặc một câu tiếng Anh vào đây.',
      riskFlags: risks,
    });
  }

  const { notes, suggestTerms } = coachEnglish(text);
  return out({
    summary: notes.length ? `${notes.length} điểm cần chỉnh` : 'Văn bản này ổn',
    explanationVi: notes.length
      ? notes.map((n, i) => `**${i + 1}.** ${n}`).join('\n')
      : 'Không thấy vấn đề về quy ước. Nếu muốn sắc hơn: dùng động từ cụ thể, và luôn nêu bạn đã kiểm chứng thế nào.',
    keyTermsEn: suggestTerms.length ? suggestTerms : ['imperative mood', 'concise'],
    nextAction: notes.length
      ? 'Viết lại một lần nữa theo các điểm trên, rồi dán lại cho tôi xem.'
      : 'Đọc to câu đó một lần để luyện phát âm, rồi dùng nút 🔊 ở phần English của bài học.',
    checkQuestion: 'Người review đọc câu này có biết bạn đã kiểm chứng thế nào không?',
    riskFlags: risks,
  });
}

/* ---------- Reviewer ---------- */
function review(text, risks) {
  if (!text) {
    return out({
      summary: 'Dán code cần review',
      explanationVi:
        'Tôi review theo 4 trục: **correctness, tests, readability, security**, và trả findings theo mức nghiêm trọng kèm bằng chứng (số dòng).\n' +
        'Tôi đặc biệt dùng được cho code do AI viết — bạn **phải** review trước khi ship.',
      keyTermsEn: ['code review', 'severity', 'evidence'],
      nextAction: 'Dán code vào đây.',
      riskFlags: risks,
    });
  }

  const findings = reviewCode(text);
  const hasTest = /assert |def test_|it\(|expect\(/.test(text);
  const lines = text.split('\n').length;

  const extra = [];
  if (!hasTest && lines > 12) {
    extra.push({
      severity: 'medium',
      line: null,
      title: 'Không thấy test nào',
      why: 'Đoạn code này dài hơn 12 dòng mà không có `assert` hay hàm test. Lần sửa sau bạn sẽ không biết mình có làm hỏng gì.',
      fix: 'Thêm ít nhất 2 assert: một trường hợp thường, một trường hợp biên.',
      evidence: `${lines} dòng, 0 test`,
    });
  }

  const all = [...findings, ...extra];
  const order = { critical: 0, high: 1, medium: 2, low: 3 };
  all.sort((a, b) => order[a.severity] - order[b.severity]);

  const SEV_VI = { critical: 'NGHIÊM TRỌNG', high: 'CAO', medium: 'TRUNG BÌNH', low: 'THẤP' };

  if (!all.length) {
    return out({
      summary: 'Không tìm thấy vấn đề nào trong các mẫu tôi kiểm tra',
      explanationVi:
        'Tôi đã quét: secret gán cứng, SQL injection, bắt lỗi quá rộng, magic number, lồng sâu, sửa list khi đang lặp, so sánh None, hàm thiếu return, và sự hiện diện của test.\n\n' +
        '**Lưu ý:** tôi chạy bằng rule nên chỉ thấy những mẫu đã biết. Không có finding **không** đồng nghĩa code đúng — bạn vẫn phải chạy test và tự giải thích được từng dòng.',
      keyTermsEn: ['clean', 'false negative', 'verify'],
      nextAction: 'Chạy test của bạn, rồi tự giải thích code này làm gì và dữ liệu đi qua đâu.',
      checkQuestion: 'Nếu đầu vào là list rỗng hoặc None thì code này chạy thế nào?',
      riskFlags: risks,
    });
  }

  const body = all
    .map((f, i) =>
      `**${i + 1}. [${SEV_VI[f.severity]}] ${f.title}**` +
      (f.line ? ` _(khoảng dòng ${f.line})_` : '') +
      `\n${f.why}\n→ *Sửa:* ${f.fix}` +
      (f.evidence ? `\n→ *Bằng chứng:* \`${f.evidence}\`` : '')
    )
    .join('\n\n');

  const worst = all[0].severity;
  return out({
    summary: `${all.length} finding — nghiêm trọng nhất: ${SEV_VI[worst]}`,
    explanationVi: body,
    keyTermsEn: ['severity', 'finding', 'remediation'],
    nextAction:
      worst === 'critical'
        ? 'Sửa finding nghiêm trọng trước khi commit. Nếu đã commit secret thì phải thu hồi và tạo lại key đó.'
        : 'Sửa theo thứ tự từ trên xuống, chạy test sau mỗi lần sửa.',
    checkQuestion: 'Bạn giải thích được vì sao mỗi finding là vấn đề thật chưa?',
    riskFlags: risks,
  });
}

/* ---------- Career Coach (chỉ dùng bằng chứng thật) ---------- */
function career(text, risks) {
  const projects = Object.values(S.portfolio.projects || {});
  const shipped = projects.filter((p) => p.shipped);
  const evidence = (S.portfolio.evidenceLinks || []).length;
  const doneCount = Object.values(S.progress || {}).filter((p) => p.status === 'done').length;

  if (!text && !shipped.length) {
    return out({
      summary: 'Chưa có bằng chứng nào để biến thành CV bullet',
      explanationVi:
        'Tôi **chỉ** viết CV bullet từ việc bạn đã thật sự làm. Bịa skill hay project là cách nhanh nhất để sập ở vòng phỏng vấn kỹ thuật.\n\n' +
        `Hiện tại tôi thấy: **${doneCount}** bài đã hoàn thành, **${shipped.length}** project đã ship, **${evidence}** link bằng chứng.\n\n` +
        'Hãy ship một project (có README và test) hoặc mô tả một việc bạn đã làm xong, rồi quay lại.',
      keyTermsEn: ['evidence', 'portfolio', 'deliverable'],
      nextAction: 'Hoàn thành một lab có evidence link, hoặc mô tả một việc bạn đã làm xong vào ô bên dưới.',
      riskFlags: risks,
    });
  }

  const what = text || `project "${shipped[0].name || shipped[0].id}"`;
  const hasNumber = /\d/.test(text);

  return out({
    summary: 'CV bullet nháp theo cấu trúc STAR',
    explanationVi:
      `Dựa trên việc bạn nói đã làm: *${what}*\n\n` +
      '**Cấu trúc CV bullet:** động từ hành động + bạn làm gì + bằng công nghệ nào + kết quả đo được.\n\n' +
      '**Nháp:**\n' +
      `• "Built a ${/api|rest/i.test(text) ? 'REST API' : /sql|database|query/i.test(text) ? 'SQL-backed data tool' : 'command line application'} in ` +
      `${/c#|\.net/i.test(text) ? 'C#/.NET' : /javascript|node/i.test(text) ? 'JavaScript' : 'Python'}, with automated tests and a documented setup."\n` +
      (hasNumber
        ? '• Bạn đã có số liệu trong mô tả — rất tốt, hãy đưa đúng con số đó vào bullet.\n'
        : '• **Thiếu con số.** Thêm một số đo được: số endpoint, số test, số dòng dữ liệu xử lý, thời gian giảm từ X xuống Y.\n') +
      '\n**Câu hỏi phỏng vấn gần như chắc chắn sẽ được hỏi:**\n' +
      '• "What was the hardest part, and how did you solve it?"\n' +
      '• "How did you test it?"\n' +
      '• "What would you do differently next time?"\n\n' +
      'Chuẩn bị câu trả lời cho ba câu đó bằng **chi tiết thật** từ project. Nhà tuyển dụng hỏi sâu rất nhanh.',
    keyTermsEn: ['action verb', 'measurable result', 'STAR'],
    nextAction: hasNumber
      ? 'Viết lại bullet với con số của bạn, rồi luyện trả lời 3 câu hỏi trên trong 2 phút bằng tiếng Anh.'
      : 'Tìm một con số thật từ project (số test, số endpoint, số dòng dữ liệu) rồi viết lại bullet.',
    checkQuestion: 'Mọi thứ trong bullet này đều là việc bạn tự làm và giải thích được chứ?',
    riskFlags: risks,
  });
}

/* ==========================================================================
   Ba cổng kiểm tra cho mọi nhiệm vụ dùng AI (roadmap §15)
   ========================================================================== */
export const AI_GATES = [
  {
    id: 'understand',
    name: 'Understand',
    desc: 'Bạn trả lời được: code này làm gì, và dữ liệu đi qua đâu?',
  },
  {
    id: 'verify',
    name: 'Verify',
    desc: 'Đã chạy test, thử edge case, và kiểm tra lỗi/security?',
  },
  {
    id: 'own',
    name: 'Own',
    desc: 'Bạn đã tự sửa ít nhất một phần và viết commit message của mình?',
  },
];

/** Vòng lặp AI-native (roadmap §15). */
export const AI_LOOP = ['Spec', 'Generate', 'Review Diff', 'Test', 'Explain', 'Ship'];

/** Diff đơn giản theo dòng — dùng cho bước Review Diff. */
export function lineDiff(before, after) {
  const a = String(before || '').split('\n');
  const b = String(after || '').split('\n');
  const setA = new Set(a);
  const setB = new Set(b);
  const rows = [];
  for (const line of a) if (!setB.has(line)) rows.push({ kind: 'del', line });
  for (const line of b) rows.push({ kind: setA.has(line) ? 'same' : 'add', line });
  return rows;
}

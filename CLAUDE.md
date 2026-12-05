# CodeMaster V4 — bàn giao cho Claude Code

File này Claude Code tự đọc khi mở project. Đọc hết trước khi sửa bất cứ gì.

---

## 1. Đây là gì

App tự học cho **Ken** (Lam Viet Phat Pham), sinh viên năm 3 Software Engineering
+ Public Health ở Flinders University, Adelaide. Ken đang học lại từ mức **chưa
biết code**, dễ mất tập trung, mục tiêu là đủ nền để nộp internship.

Chương trình 32 tuần, mỗi ngày một nhiệm vụ. Dạy **ba thứ cùng lúc**: lập trình,
tiếng Anh kỹ thuật, và toán — toán và tiếng Anh gắn vào đúng chỗ chúng được
dùng, không tách thành môn riêng.

Toàn bộ UI bằng **tiếng Việt**. Thuật ngữ kỹ thuật giữ nguyên tiếng Anh
(`request`, `endpoint`, `dependency`) — đây là chủ ý, không phải thiếu sót.

Spec gốc: `CodeMaster_V4_Product_Roadmap.md` (Ken giữ). Các mục §3 §4 §9 §10 §15
§17 §18 được nhắc tới trong comment khắp codebase.

---

## 2. Trạng thái hiện tại

**Đã xong (MVP 1), đã test, đã publish.**

| Phần | Trạng thái |
|---|---|
| Tuần 1–8 Foundation | ✅ 32 bài đầy đủ chiều sâu |
| Tuần 9–16 Common Core | ✅ 16 bài + 4 bài thử `english.skill` (tuần 12) |
| Tuần 17–24 Track | ⚠️ Chỉ có lộ trình + 1 bài nhập môn mỗi track |
| Tuần 25–32 Internship | ⚠️ Chỉ có lộ trình |
| Code Lab (JavaScript) | ✅ Web Worker, 6 drill, test tự động |
| SQL Lab (SQLite WASM) | ✅ 5 database seed |
| 8 agent rule-based | ✅ Mở dần theo tín hiệu |
| PWA / offline | ✅ |
| Kiểm tra ngữ pháp English (LanguageTool API) | ✅ Gợi ý, không chặn — xem §4 `grammar.js` |
| Đồng bộ nhiều máy (Supabase) | ✅ Best-effort, không chặn học nếu mạng lỗi — xem §4 `sync.js` |
| Workspace giả lập + folder thật | ✅ `vfs.js` (mọi máy) + `workspace.js` (Chrome/Edge desktop) |
| Python trong browser | ❌ Release 2 (Pyodide) |
| Model AI thật | ❌ Cần backend proxy giữ key |

Tổng: **51 bài · 235+ bài tập · 32 lab · ~15.000 dòng code tự viết.**

---

## 3. Chạy và test

```bash
npm start                 # python3 -m http.server 8000
npm test                  # 113 test Playwright (79 + 34)
npm run shots             # chụp màn hình vào tests/shots/
```

Cần HTTP server — ES modules và service worker không chạy từ `file://`.
Test cần `npx playwright install chromium` một lần.

**Luôn chạy `npm test` trước khi commit.** Bộ test này đã bắt được 5 bug thật
(xem §8). Nó kiểm tra cả logic lẫn nguyên tắc sư phạm — ví dụ có case khẳng
định tài khoản mới chỉ thấy đúng 1 trợ lý, và case khẳng định không có thanh
hearts ở bất cứ đâu.

---

## 4. Kiến trúc

Nguyên tắc: **nội dung tách hoàn toàn khỏi render.** Không màn hình nào đọc
trực tiếp mảng lesson; tất cả đi qua `data/curriculum.js`.

```
index.html              khung app (boot splash, topbar, stage, bnav)
sw.js                   service worker — tăng VERSION mỗi lần đổi file
manifest.webmanifest
css/app.css             toàn bộ style, không framework
vendor/
  sql-wasm-inline.js    sql.js 1.17.0 (MIT) — vendored, KHÔNG dùng CDN
js/
  main.js               bootstrap, router theo hash, topbar, bottom nav
  core/
    ui.js               $ / el / esc / mini / hl / toast / modal / sfx / speak
    db.js               IndexedDB 3 store (kv, files, sqlstate) + fallback localStorage
    state.js            state, XP, streak, mastery, readiness, export/import, migrate V3
    sync.js             đồng bộ state nhiều máy qua Supabase — publishable key + mã UUID,
                        best-effort (push lỗi mạng bị nuốt im lặng, không chặn học)
    vfs.js              workspace giả lập trong IndexedDB (store 'files') — chạy mọi
                        thiết bị, không cần quyền, khác hẳn workspace.js
    workspace.js        folder THẬT trên máy qua File System Access API — chỉ
                        Chrome/Edge desktop, nơi khác tự rơi về vfs.js/checklist
  data/                 ◀ CONTENT — sửa nội dung thì sửa ở đây
    curriculum.js       registry, prerequisite, nextLesson, stats, recap theo ngày/tuần
    foundation-a.js     tuần 1–4 (16 bài)
    foundation-b.js     tuần 5–8 (16 bài)
    core.js             tuần 9–16 (16 bài)
    tracks.js           metadata 3 track + lộ trình tuần 17–32 + 3 bài nhập môn
    track-backend.js    nội dung đầy đủ track Backend tuần 17–24
    diagnostic.js       18 câu + 3 micro-task, chấm riêng 6 vùng
    sqlseeds.js         5 database (DDL + INSERT)
  engine/
    exercises.js        7 loại bài tập + hint 3 mức
    mission.js          Learn → English → Practice → Ship
    agents.js           8 agent + scan secret + review code + mở dần
    grammar.js          check ngữ pháp/chính tả câu English qua LanguageTool API
                        (free, không key) — gợi ý thôi, timeout cứng 8s, lỗi mạng im lặng bỏ qua
    runner.js           Code Lab JS + 6 drill
    sqlengine.js        SQLite WASM wrapper + dịch lỗi SQLite sang tiếng Việt
  screens/              onboarding, today, learn, labs, aistudio, me
  workers/
    js-runner.worker.js sandbox: timeout, giới hạn output, chặn network
tests/                  3 bộ test Playwright
```

### Shape của một lesson

Thêm bài mới = thêm object đúng shape này vào `data/`, không đụng engine:

```js
{
  id: 'f-w3-l2',            // <phase>-w<week>-l<n>
  week: 3,
  icon: '🔀',
  title: '...',
  duration: 20,
  prerequisites: ['f-w3-l1'],
  skills: ['programming'],   // programming|dsa|sql|linux|math|english
  outcomes: ['...'],
  theory: [{ h, text, code?, codeLabel?, note?: {kind,text}, terms?: [] }],
  english: { skill?: 'writing'|'reading'|'listening'|'speaking',  // mặc định 'writing' — bài cũ không cần sửa
             vocabulary: [{term,meaning,example}] x5, sentence: {en,vi},
             workplaceTask, taskHint, minWords,       // dùng khi skill === 'writing'
             reading?: { passage, question, options: [], answerIndex, explain },
             listening?: { lead?, audioText, question, blankAnswer, explain? },
             speaking?: { prompt, minSeconds? } },
             // 4 nhánh render ở mission.js renderEnglish() — chọn theo skill, không
             // đụng engine khi thêm bài (bất biến §9). speaking dùng MediaRecorder,
             // không có mic/quyền bị từ chối thì rơi về "tự nói to rồi Tiếp tục",
             // không chặn gì (bất biến §5.1), giống cách workspace.js rơi về vfs.js.
  math: null | { intuition, code, check, checkOptions, checkAnswer, checkExplain },
  exercises: [ ... ],        // xem 7 loại ở engine/exercises.js
  lab: { task, why, runner: 'local'|'js'|'sql', evidenceType: 'text'|'url',
         evidencePrompt, checklist: [], starter?, tests?,
         verify?: [{ path, type: 'dir'|'file', notEmpty?, hint? }] },
         // verify CÓ thì bắt buộc qua mới ship được (xem bất biến #1 ở §5) —
         // check bằng workspace giả lập (mọi máy, vfs.js) hoặc folder thật
         // (Chrome/Edge desktop, workspace.js). hint hiện khi mục đó chưa qua.
  resources: [{title, note}],
}
```

### Shape của state

```js
{
  profile: { track, dailyMinutes, selfRating, diagnosticScores, startedFromZero },
  progress: { [lessonId]: { status, score, attempts, lastStep, lastPhase, completedAt } },
  mastery:  { [skill]: { score, evidence: { recall, apply, explain, ship } } },
  habits:   { streak, bestStreak, lastActiveDate, rescueTokens, history, returningEasy },
  xp, gems,                  // gems đã ngừng dùng, giữ để import V3 không vỡ
  portfolio: { projects, evidenceLinks },
  career:   { cvReady, githubReady, applications, interviews, checklist, problemsSolved },
  labs:     { lastSqlDb, lastCodeDrill, drillsPassed, explained, sawError, ranCode },
  settings: { sound, bilingual },
  sync:     { id, lastPushedAt, lastPulledAt },  // id = null nghĩa là chưa bật đồng bộ
  ui:       { moreOpen },
}
```

---

## 5. ⚠️ Bất biến — đừng phá

Đây là phần quan trọng nhất của file này. Mỗi dòng dưới đây là một quyết định
có lý do, rất dễ bị "tối ưu" nhầm.

1. **Không có gì chặn người học vì TRẢ LỜI SAI.** Không hearts, không mạng
   sống, không khoá bài vì trả lời sai. Sai 2 lần → mở lại lý thuyết + hint
   miễn phí + câu đó quay lại cuối để làm lại. **Hint không bao giờ tốn gem.**
   Ngoại lệ DUY NHẤT: bước Ship khi lesson có `lab.verify` — khi đó nút "Đã
   ship" đòi `M.verifyOk === true` (workspace giả lập hoặc folder thật đã xác
   nhận file/folder yêu cầu có thật), không chỉ tick checklist + dán text tuỳ
   ý. Đây KHÔNG phải "chặn vì sai", mà chặn gian dối bằng chứng — vì 'ship'
   chiếm 30% công thức mastery (nặng nhất trong 4 loại bằng chứng) và evidence
   còn lưu vào Projects để dùng cho CV/phỏng vấn sau này, nên phải thật. Bài
   không có `lab.verify` thì vẫn tự khai như cũ, không đổi gì.

2. **Mastery ≠ XP.** XP đo nỗ lực. Mastery tính từ 4 loại bằng chứng
   (recall 15% / apply 35% / explain 20% / ship 30%). Readiness dùng trọng số
   §10 và **XP không nằm trong công thức** — màn hình Career nói rõ điều này.
   Đừng bao giờ nối XP vào readiness.

3. **Pass test chưa phải là xong.** Code Lab có "Cổng Understand": pass hết test
   vẫn phải giải thích ≥20 từ mới tính mastered. AI-native loop có 3 cổng
   Understand / Verify / Own. Đây là chống "thử tới khi may mắn".

4. **Không có API key nào trong client.** 8 agent chạy bằng rule, offline.
   Nếu thêm model thật: bắt buộc qua backend proxy giữ key, có rate limit và
   audit log. Đừng bao giờ đặt key vào JS phía client.

5. **Code người học không bao giờ chạy trên main thread.** Luôn qua
   `js-runner.worker.js`: có timeout, giới hạn output, chặn `fetch`/`XHR`/
   `WebSocket`/`importScripts`. Mọi nội dung đi vào DOM phải qua `esc()`.

6. **Mở dần, không bày hết.** Tài khoản mới thấy **đúng 1 trợ lý**. 7 cái còn
   lại mở theo tín hiệu thật (lỗi đầu tiên trong Code Lab, bài English đầu
   tiên, lần ship đầu). Logic ở `agents.js → UNLOCKS`. Có test khẳng định điều này.

7. **Today chỉ nhấn mạnh MỘT việc.** Thống kê nằm trong `<details>` gập lại.
   Đừng thêm widget vào phần trên màn hình Today.

8. **Curriculum dạy Python; Code Lab chạy JavaScript.** Đây là chủ ý của
   Release 1 và app nói thẳng điều đó với người học, không giấu. Lab Python làm
   trên máy thật — vì dùng được terminal là mục tiêu của tuần 1–3.

9. **Nội dung tách khỏi render.** Thêm bài = thêm data. Nếu phải sửa engine để
   thêm một bài thì shape đang sai ở đâu đó.

10. **Giọng văn:** giải thích từ số 0, không dùng jargon chưa giải thích, theory
    ≤180 từ mỗi trang, code ≤8 dòng ở tuần 1–2. Trung thực về giới hạn —
    track Quant nói thẳng "đây là nhánh khó nhất", track Cyber cảnh báo pháp lý.

11. **Ghi state ở thời điểm quan trọng thì `flush()`, không `save()`.**
    `save()` là debounce 260ms và sẽ mất nếu người học reload ngay sau đó.
    `saveResumePoint` và kết thúc mission đều dùng `flush()`.

12. **Tăng `VERSION` trong `sw.js`** mỗi lần đổi file tĩnh, nếu không trình
    duyệt phục vụ bản cũ từ cache.

13. **Mọi gọi mạng ra ngoài phải có timeout, không chỉ bắt lỗi.** `fetch()`
    không tự reject khi server treo/không phản hồi — không có timeout thì
    nút bấm đứng "Đang kiểm tra…" mãi (xem bug #6 ở §8). `grammar.js` dùng
    `AbortSignal.timeout(8000)`. Bất cứ chỗ nào gọi `fetch` ra ngoài app
    (LanguageTool, Supabase) đều phải nghĩ tới timeout, không chỉ try/catch.

---

## 6. Việc tiếp theo, theo thứ tự ưu tiên

### A. Nội dung track tuần 17–24 — ưu tiên cao nhất
Đây là thứ chặn "internship-ready" thành sự thật. Khung đã sẵn trong
`data/tracks.js` (`TRACK_WEEKS`), mỗi tuần đã có title + deliverable.

Cần viết lesson đúng shape §4, mỗi track 8 tuần × 3–4 bài:
- **Backend** (ưu tiên — Ken có nền C#): C# → ASP.NET Core → EF → validation/
  logging → auth/JWT → async/testing → Docker/CI → capstone
- **Cyber**: Linux hardening → TCP/IP/TLS → log automation → OWASP → threat
  model → detection → container security → capstone
- **Quant**: Math Bridge → NumPy/pandas → probability → statistics → linear
  algebra → calculus → time series → capstone

Tạo file mới `data/track-backend.js` v.v., rồi đăng ký trong `curriculum.js`
(thêm vào mảng `LESSONS` với `phase: 'track'`).

### B. Giai đoạn C tuần 25–32
Project chính, deployment, technical English, CV, mock interview.

### C. Python trong browser (Pyodide)
`engine/runner.js` đã tách sẵn interface. Thêm `engine/py-runner.js` cùng
contract (`{ok, output, tests, error, ms}`), rồi cho `lab.runner: 'py'`.
Nhớ đo performance trên điện thoại trước — Pyodide nặng ~10MB.

### D. AI thật qua backend proxy
Chỉ khi thực sự cần. Giữ `agents.js` làm fallback offline: acceptance criterion
§17 nói "nếu AI/backend tạm ngừng, lesson và practice cơ bản vẫn hoạt động".

### E. Nhỏ hơn
- Sheets/export cho learning log
- Weekly Boss Fight (mini-project thay vì quiz)
- Nội dung drill Code Lab cho tuần 7–16

---

## 7. Quyết định đã chốt (đừng mở lại)

| Quyết định | Lý do |
|---|---|
| sql.js vendored, không CDN | Offline thật, không lệ thuộc mạng, phiên bản bị ghim |
| Bảng SQL tên số nhiều (`orders`) | Tránh phải quote từ khoá SQL — bớt một thứ gây rối cho người mới |
| Bỏ gems | Không mở khoá được gì; hiện ra chỉ làm người học tưởng có hệ thống tiền tệ |
| IndexedDB, không localStorage | Code Lab + SQL database vượt giới hạn 5MB |
| Không framework | Zero build step, Ken đọc được toàn bộ code |
| Vẽ bằng `innerHTML` + `esc()` | Đơn giản, đủ nhanh ở quy mô này; `esc()` là ranh giới an toàn |
| Đồng bộ dùng Supabase publishable key + mã UUID, không auth thật | Đủ cho app cá nhân một người dùng; publishable key thiết kế để lộ công khai, bảo vệ bằng RLS phía server — không vi phạm bất biến §5.4 (cái đó nói về key model AI) |
| Grammar check qua LanguageTool public API, không tự implement | Miễn phí, không cần key, đủ tốt cho mục đích gợi ý — không phải cổng chặn nên không cần chính xác tuyệt đối |
| Hai hệ workspace song song (`vfs.js` ảo + `workspace.js` thật) thay vì chọn một | `workspace.js` cần File System Access API (chỉ Chrome/Edge desktop); không có `vfs.js` thì điện thoại/Firefox/Safari không dùng được lab `runner:'local'` |

---

## 8. Bug đã gặp — đừng để tái diễn

5 cái đầu do test bắt; #6 do Ken chụp màn hình báo trực tiếp:

1. **`flush()` bỏ qua lần ghi khi đang ghi** → mất 50 XP của bước Ship. Sửa:
   cờ `dirty` + vòng lặp.
2. **`saveResumePoint` dùng debounce** → reload ngay sau khi thoát bài thì mất
   điểm resume. Sửa: `flush()` thẳng.
3. **Ghi DOM sau `await` khi người học đã rời tab** → `Cannot set properties of
   null`. Sửa: guard `if (!node) return` ở mọi chỗ chạm DOM sau await.
4. **Code Lab và SQL Lab dùng chung `saveTimer`** → chuyển tab huỷ mất autosave
   của tab kia. Sửa: hai timer riêng.
5. **Test chạy lại code từ đầu mỗi lần** → `console.log` cấp cao nhất in lặp 4
   lần. Sửa: phần test dùng console câm, chỉ giữ output lần chạy chính.
6. **`checkGrammar()` gọi `fetch` không timeout** → nếu LanguageTool API
   treo/không phản hồi, nút "🔍 Kiểm tra ngữ pháp" đứng mãi ở "Đang kiểm
   tra…", không bao giờ reset (try/finally không cứu được vì bản thân
   `await fetch` không bao giờ resolve/reject). Sửa: thêm
   `signal: AbortSignal.timeout(8000)` trong `grammar.js`.

Mẫu chung: **race giữa async và điều hướng** (bug 1–5), và **mạng ngoài không
tự có timeout** (bug 6). Khi thêm code có `await` rồi chạm DOM/state, nghĩ
"nếu người học rời màn hình giữa chừng thì sao". Khi thêm `fetch` ra ngoài
app, nghĩ "nếu server kia không bao giờ trả lời thì sao".

---

## 9. Ngữ cảnh về Ken

- Năm 3 SE + Public Health, Flinders University, Adelaide SA
- Có nền C# → vì vậy track Backend được đánh dấu "gợi ý"
- Mục tiêu: internship-ready trước Winter Break 2027
- WIL project về floor-plan / AI Vision → database `room_measurement` trong
  SQL Lab mô phỏng đúng bài toán đó
- Nói tiếng Việt; thích giải thích thẳng, không vòng vo
- App này Ken tự xây cho chính mình học — nên ưu tiên **đúng và trung thực**
  hơn là nhiều tính năng

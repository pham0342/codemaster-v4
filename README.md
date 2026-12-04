# CodeMaster V4 — MVP 1

Chương trình học 32 tuần: lập trình, tiếng Anh và toán qua nhiệm vụ hằng ngày,
từ chưa biết code đến internship-ready.

## Chạy

Cần một HTTP server (ES modules + service worker không chạy từ `file://`):

```
python3 -m http.server 8000
# rồi mở http://localhost:8000
```

Cài như app: mở trong Chrome/Safari → "Add to Home Screen" / "Install".

## Cấu trúc

```
index.html              khung app
sw.js                   service worker (offline)
manifest.webmanifest    PWA manifest
css/app.css             toàn bộ style
vendor/                 sql.js (SQLite WASM, MIT) — vendored để chạy offline
js/
  main.js               bootstrap + router theo hash
  core/
    ui.js               DOM helper, escaping, toast, modal, âm thanh, highlight
    db.js               IndexedDB (fallback localStorage)
    state.js            state, XP, streak, mastery, readiness, export/import
  data/                 CONTENT — tách hoàn toàn khỏi phần render
    curriculum.js       registry + prerequisite + thống kê
    foundation-a.js     tuần 1–4 (16 bài)
    foundation-b.js     tuần 5–8 (16 bài)
    core.js             tuần 9–16 Common Core (16 bài)
    tracks.js           Backend / Cyber / Quant + Phase C + 3 bài nhập môn
    diagnostic.js       18 câu + 3 micro-task, chấm riêng 6 vùng
    sqlseeds.js         5 database thực hành
  engine/
    exercises.js        7 loại bài tập + hint 3 mức
    mission.js          Learn → English → Practice → Ship
    agents.js           8 agent rule-based + scan secret + review code
    runner.js           Code Lab JS (Web Worker) + drill
    sqlengine.js        SQLite WASM wrapper
  screens/              onboarding, today, learn, labs, aistudio, me
  workers/
    js-runner.worker.js sandbox chạy code: timeout, giới hạn output, chặn network
```

## Nguyên tắc đã áp dụng

- Không có hearts chặn học; hint miễn phí, không thu gem.
- Mastery tính từ bằng chứng (recall / apply / explain / ship), không từ XP.
- Readiness theo trọng số §10, XP không nằm trong công thức.
- Không có API key nào trong client. Agent chạy bằng rule, offline.
- Code người học không bao giờ được eval trên main thread; mọi nội dung đều escape.
- Dữ liệu nằm trên máy người học; export/import JSON và Markdown.

## Chưa có trong MVP 1

- Nội dung chi tiết tuần 17–32 (mới có lộ trình + 1 bài nhập môn mỗi track).
- Python chạy trong browser (Pyodide) — lab Python hiện làm trên máy người học.
- Model AI thật (cần backend proxy giữ key).

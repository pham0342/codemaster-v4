/* ==========================================================================
   core.js — Giai đoạn A: Common Core, tuần 9–16 (roadmap §3)

   Mọi người học đều đi qua Common Core trước khi chọn track. Giai đoạn này
   giả định đã xong Giai đoạn 0, nên được phép dùng thuật ngữ đã giải thích
   (biến, hàm, list, dict, Git) — nhưng khái niệm MỚI vẫn giải thích từ đầu.
   ========================================================================== */

export const CORE = [
  /* ===================== TUẦN 9 — Git, terminal, English for devs ===================== */
  {
    id: 'core-w9-l1',
    week: 9,
    icon: '🌳',
    title: 'Branch và pull request — làm việc như trong công ty',
    duration: 20,
    prerequisites: ['f-w8-l4'],
    skills: ['programming', 'english'],
    outcomes: ['Tạo branch, merge và mở pull request', 'Viết PR description'],
    theory: [
      {
        h: 'Vì sao không ai làm việc trực tiếp trên main',
        text:
          'Ở công ty, `main` là nhánh "đang chạy thật". Nếu bạn sửa trực tiếp lên đó và làm sai, cả sản phẩm sập.\n\n' +
          'Nên quy ước là: mỗi việc một **branch** riêng. Làm xong, mở **pull request** (PR) để người khác xem trước khi gộp vào `main`.',
        code:
          'git checkout -b feat/add-categories   # tạo và sang nhánh mới\n# ... sửa code, commit ...\ngit push -u origin feat/add-categories\n# rồi mở PR trên GitHub',
        codeLabel: 'Vòng làm việc theo branch',
        note: {
          kind: 'info',
          text: 'Tên nhánh nên nói rõ việc: `feat/add-categories`, `fix/negative-amount`. Người xem repo biết ngay nhánh đó làm gì.',
        },
      },
      {
        h: 'PR description: viết cho người review',
        text:
          'Người review không biết bạn đã nghĩ gì. PR description trả lời ba câu: **đổi gì**, **vì sao**, **đã test thế nào**.',
        code:
          '## What\nAdd category field to each expense.\n\n## Why\nUsers could not tell food from transport costs.\n\n## How I tested\n- Added 3 asserts in test_expenses.py\n- Ran the app, added 5 expenses, checked the totals',
        codeLabel: 'PR description tối thiểu',
        note: {
          kind: 'tip',
          text: 'Phần "How I tested" là thứ phân biệt người mới và người đã làm việc thật. Không ai tin một PR không nói đã kiểm chứng thế nào.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'pull request', meaning: 'yêu cầu gộp code', example: 'I opened a pull request for review.' },
        { term: 'review', meaning: 'xem xét code', example: 'Could you review my PR?' },
        { term: 'merge', meaning: 'gộp nhánh', example: 'Merge it after the tests pass.' },
        { term: 'conflict', meaning: 'xung đột khi gộp', example: 'I resolved the merge conflict.' },
        { term: 'approve', meaning: 'chấp thuận', example: 'Two reviewers approved the change.' },
      ],
      sentence: {
        en: 'I opened a pull request and described what I changed, why, and how I tested it.',
        vi: 'Tôi đã mở một pull request và mô tả tôi đổi gì, vì sao, và đã kiểm thử thế nào.',
      },
      workplaceTask: 'Viết một PR description tiếng Anh đủ 3 phần What / Why / How I tested cho thay đổi gần nhất của bạn.',
      taskHint: 'Giữ mỗi phần 1–2 câu. Phần How I tested phải nêu hành động cụ thể, không viết "it works".',
      minWords: 35,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Vì sao nên làm việc trên branch riêng thay vì main?',
        options: [
          'Để main luôn giữ được bản đang chạy ổn định',
          'Vì Git bắt buộc như vậy',
          'Để code chạy nhanh hơn',
          'Để tiết kiệm dung lượng',
        ],
        answer: 0,
        explain: '`main` là bản đang chạy thật. Branch cho bạn thử nghiệm mà không ảnh hưởng nó.',
        hint: ['Nếu bạn làm sai trực tiếp trên main thì sao?'],
      },
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Lệnh nào tạo và chuyển sang nhánh mới cùng lúc?',
        options: ['git checkout -b ten-nhanh', 'git branch ten-nhanh', 'git merge ten-nhanh', 'git push origin main'],
        answer: 0,
        explain: '`git branch` chỉ tạo nhánh. Thêm `checkout -b` để tạo và chuyển sang luôn.',
        hint: ['Cần cả tạo và chuyển.'],
      },
      {
        type: 'mc',
        skill: 'english',
        prompt: 'Phần nào quan trọng nhất trong PR description mà người mới hay bỏ qua?',
        options: ['How I tested', 'Tên tác giả', 'Số dòng đã đổi', 'Ngày tạo PR'],
        answer: 0,
        explain: 'Không nói đã kiểm chứng thế nào thì reviewer không có cơ sở để tin thay đổi an toàn.',
        hint: ['Reviewer cần biết bạn đã chứng minh điều gì.'],
      },
      {
        type: 'match',
        skill: 'programming',
        prompt: 'Nối thuật ngữ Git với nghĩa.',
        pairs: [
          { a: 'branch', b: 'Nhánh làm việc riêng' },
          { a: 'merge', b: 'Gộp nhánh vào nhánh khác' },
          { a: 'pull request', b: 'Đề nghị gộp, để người khác review' },
          { a: 'conflict', b: 'Hai nhánh sửa cùng một dòng' },
        ],
        explain: 'PR là cơ chế của GitHub, không phải của Git. Git chỉ có branch và merge.',
        hint: ['Cái nào là tính năng của website?'],
      },
    ],
    lab: {
      task: 'Trên repo expense tracker: tạo branch `feat/add-category`, thêm trường category, commit, push, mở PR với description đủ 3 phần, rồi tự merge.',
      why: 'Đây là đúng quy trình bạn sẽ làm trong internship từ ngày đầu.',
      runner: 'local',
      evidenceType: 'url',
      evidencePrompt: 'Dán link pull request của bạn',
      checklist: [
        'Branch có tên mô tả việc (feat/… hoặc fix/…)',
        'PR có đủ What / Why / How I tested',
        'PR viết bằng tiếng Anh',
        'Đã merge và xoá branch sau khi merge',
      ],
    },
    resources: [],
  },

  {
    id: 'core-w9-l2',
    week: 9,
    icon: '🐧',
    title: 'Terminal nâng cao — grep, pipe và quyền file',
    duration: 20,
    prerequisites: ['core-w9-l1'],
    skills: ['linux'],
    outcomes: ['Dùng grep và pipe để tìm trong file', 'Đọc quyền file rwx'],
    theory: [
      {
        h: 'Pipe: nối đầu ra của lệnh này vào lệnh kia',
        text:
          'Ký tự `|` (pipe) lấy kết quả lệnh bên trái và đưa làm đầu vào cho lệnh bên phải. Đây là ý tưởng trung tâm của Unix: nhiều công cụ nhỏ, ghép lại.',
        code:
          'cat log.txt | grep "ERROR"            # chỉ dòng có ERROR\ncat log.txt | grep "ERROR" | wc -l    # đếm số dòng đó\nls -la | grep ".py"                   # chỉ file .py',
        codeLabel: 'Ghép công cụ bằng pipe',
        note: {
          kind: 'info',
          text: '`grep` tìm dòng khớp mẫu. `wc -l` đếm số dòng. Hai lệnh đơn giản, ghép lại thành "đếm số lỗi trong log" — việc bạn sẽ làm thật ở track Cyber.',
        },
      },
      {
        h: 'Quyền file: rwx cho ba nhóm',
        text:
          '`ls -la` hiện một cột như `-rw-r--r--`. Đọc theo nhóm 3 ký tự: **chủ sở hữu**, **nhóm**, **mọi người**.\n\n' +
          '`r` đọc, `w` ghi, `x` chạy. Dấu `-` là không có quyền đó.',
        code:
          '-rw-r--r--   # chủ: đọc+ghi, còn lại: chỉ đọc\n-rwxr-xr-x   # ai cũng chạy được, chỉ chủ ghi được\n\nchmod +x script.sh    # cho phép chạy\nchmod 600 .env        # chỉ chủ đọc/ghi — dùng cho file bí mật',
        codeLabel: 'Đọc và đổi quyền',
        note: {
          kind: 'warn',
          text: 'File chứa secret (`.env`, key SSH) nên là `600`: chỉ bạn đọc được. Nhiều hệ thống sẽ từ chối dùng key nếu quyền quá mở.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'pipe', meaning: 'nối đầu ra vào đầu vào', example: 'Pipe the output into grep.' },
        { term: 'permission', meaning: 'quyền truy cập', example: 'Permission denied.' },
        { term: 'owner', meaning: 'chủ sở hữu file', example: 'Only the owner can write to it.' },
        { term: 'executable', meaning: 'chạy được', example: 'Make the script executable.' },
        { term: 'pattern', meaning: 'mẫu tìm kiếm', example: 'grep searches for a pattern.' },
      ],
      sentence: {
        en: 'I piped the log file into grep to count how many error lines there were.',
        vi: 'Tôi đã nối file log vào grep để đếm có bao nhiêu dòng lỗi.',
      },
      workplaceTask: 'Viết 1 câu tiếng Anh mô tả một lệnh pipe bạn vừa chạy và nó trả lời câu hỏi gì.',
      taskHint: 'Mẫu: "I ran cat app.log | grep ERROR | wc -l to find out how many errors happened today."',
      minWords: 14,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'linux',
        prompt: 'Ký tự `|` làm gì?',
        options: [
          'Đưa kết quả lệnh bên trái làm đầu vào cho lệnh bên phải',
          'Chạy hai lệnh song song',
          'Ghi kết quả ra file',
          'Lặp lại lệnh',
        ],
        answer: 0,
        explain: 'Pipe nối các công cụ nhỏ thành một chuỗi xử lý.',
        hint: ['Kết quả đi theo chiều nào?'],
      },
      {
        type: 'mc',
        skill: 'linux',
        prompt: '`cat log.txt | grep "ERROR" | wc -l` trả về gì?',
        options: ['Số dòng có chữ ERROR', 'Nội dung toàn bộ log', 'Dòng ERROR đầu tiên', 'Số file log'],
        answer: 0,
        explain: 'grep lọc dòng có ERROR, rồi `wc -l` đếm số dòng còn lại.',
        hint: ['Đọc từ trái sang phải, lần lượt từng bước.'],
      },
      {
        type: 'mc',
        skill: 'linux',
        prompt: 'Quyền `-rw-------` nghĩa là gì?',
        options: [
          'Chỉ chủ sở hữu đọc và ghi được',
          'Ai cũng đọc được',
          'Ai cũng chạy được',
          'Không ai truy cập được',
        ],
        answer: 0,
        explain: 'Nhóm đầu `rw-` là chủ sở hữu; hai nhóm sau toàn dấu `-` nên không ai khác có quyền gì.',
        hint: ['Chia thành 3 nhóm 3 ký tự.'],
      },
      {
        type: 'mc',
        skill: 'linux',
        prompt: 'Nên đặt quyền nào cho file `.env` chứa secret?',
        options: ['600', '777', '755', '644'],
        answer: 0,
        explain: '`600` = chỉ chủ đọc/ghi. `777` cho mọi người toàn quyền — rất nguy hiểm với file secret.',
        hint: ['Càng ít người truy cập càng tốt.'],
      },
    ],
    lab: {
      task: 'Tạo file log giả 20 dòng (có INFO, WARN, ERROR). Dùng pipe để: đếm số ERROR, in 5 dòng ERROR đầu, và lưu các dòng ERROR ra file riêng.',
      why: 'Phân tích log bằng terminal là kỹ năng dùng hằng ngày ở cả backend và security.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán 3 lệnh bạn dùng và kết quả của chúng',
      checklist: [
        'Dùng `grep` và `wc -l` với pipe',
        'Dùng `head` để giới hạn 5 dòng',
        'Dùng `>` để ghi kết quả ra file',
        'Giải thích được từng bước trong chuỗi pipe',
      ],
    },
    resources: [],
  },

  /* ===================== TUẦN 10 — Python problem solving ===================== */
  {
    id: 'core-w10-l1',
    week: 10,
    icon: '♻️',
    title: 'Refactor — làm code tốt hơn mà không đổi hành vi',
    duration: 20,
    prerequisites: ['core-w9-l2'],
    skills: ['programming'],
    outcomes: ['Nhận diện code smell', 'Refactor an toàn nhờ có test'],
    theory: [
      {
        h: 'Refactor là đổi cấu trúc, giữ nguyên kết quả',
        text:
          '**Refactor** nghĩa là sửa code cho dễ đọc, dễ sửa — nhưng chương trình làm **đúng y như trước**. Nếu hành vi thay đổi, đó là sửa bug hoặc thêm tính năng, không phải refactor.\n\n' +
          'Điều kiện bắt buộc: **phải có test trước khi refactor**. Không có test thì bạn chỉ đang đổi code và cầu mong.',
        code:
          '# Trước\nif x == 1 or x == 2 or x == 3:\n    pass\n\n# Sau\nif x in (1, 2, 3):\n    pass',
        codeLabel: 'Cùng hành vi, dễ đọc hơn',
      },
      {
        h: 'Bốn code smell hay gặp nhất',
        text:
          '• **Magic number** — số `0.1` rải rác khắp file. Đặt tên: `TAX_RATE = 0.1`.\n' +
          '• **Lặp code** — cùng 4 dòng ở 3 chỗ. Tách thành hàm.\n' +
          '• **Hàm quá dài** — hơn một màn hình. Chia nhỏ.\n' +
          '• **Lồng quá sâu** — 4 tầng `if`. Dùng return sớm để làm phẳng.',
        code:
          '# Lồng sâu\ndef check(u):\n    if u:\n        if u.active:\n            return "ok"\n    return "no"\n\n# Phẳng hơn\ndef check(u):\n    if not u:\n        return "no"\n    if not u.active:\n        return "no"\n    return "ok"',
        codeLabel: 'Làm phẳng bằng return sớm',
        note: {
          kind: 'tip',
          text: 'Quy tắc thực dụng: nếu thụt lề quá 3 tầng, gần như luôn có cách viết phẳng hơn.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'refactor', meaning: 'tái cấu trúc code', example: 'I refactored the function without changing behaviour.' },
        { term: 'readability', meaning: 'tính dễ đọc', example: 'This improves readability.' },
        { term: 'duplication', meaning: 'sự trùng lặp', example: 'Remove the duplication.' },
        { term: 'magic number', meaning: 'số không tên', example: 'Replace the magic number with a constant.' },
        { term: 'behaviour', meaning: 'hành vi chương trình', example: 'The behaviour must stay the same.' },
      ],
      sentence: {
        en: 'I refactored the function to remove duplication, and all the existing tests still pass.',
        vi: 'Tôi đã tái cấu trúc hàm để loại bỏ trùng lặp, và toàn bộ test cũ vẫn đạt.',
      },
      workplaceTask: 'Viết 2 câu tiếng Anh: bạn refactor cái gì và vì sao hành vi không đổi.',
      taskHint: 'Mẫu: "I extracted the discount logic into its own function to remove duplication. The behaviour is unchanged because all nine existing asserts still pass."',
      minWords: 20,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Refactor nghĩa là gì?',
        options: [
          'Đổi cấu trúc code nhưng giữ nguyên hành vi',
          'Thêm tính năng mới',
          'Sửa bug',
          'Viết lại từ đầu bằng ngôn ngữ khác',
        ],
        answer: 0,
        explain: 'Nếu hành vi đổi thì đó không còn là refactor.',
        hint: ['Cái gì được giữ nguyên?'],
      },
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Cần có gì TRƯỚC khi refactor?',
        options: ['Test cho code đang hoạt động', 'Một branch mới', 'Một reviewer', 'README'],
        answer: 0,
        explain: 'Test là thứ chứng minh hành vi không đổi. Không có test thì không biết mình vừa làm hỏng gì.',
        hint: ['Làm sao chứng minh hành vi giữ nguyên?'],
      },
      {
        type: 'mc',
        skill: 'programming',
        prompt: '`if x == 1 or x == 2 or x == 3:` viết gọn lại thế nào?',
        options: ['if x in (1, 2, 3):', 'if x = 1, 2, 3:', 'if x == (1, 2, 3):', 'if x any 1, 2, 3:'],
        answer: 0,
        explain: 'Toán tử `in` kiểm tra thành viên, đọc gần với tiếng Anh và ngắn hơn nhiều.',
        hint: ['Toán tử kiểm tra "có nằm trong" là gì?'],
      },
      {
        type: 'bug',
        skill: 'programming',
        prompt: 'Đây là code smell gì?',
        code: ['total = price * 0.1', 'tax = amount * 0.1', 'fee = base * 0.1'],
        answer: 0,
        explain: 'Magic number: `0.1` lặp 3 chỗ. Đặt `TAX_RATE = 0.1` để sửa một chỗ là đổi hết.',
        hint: ['Con số nào xuất hiện nhiều lần không có tên?'],
      },
    ],
    lab: {
      task: 'Refactor expense tracker: thay mọi magic number bằng hằng số có tên, tách hàm lặp, làm phẳng if lồng sâu. Chạy test sau mỗi bước.',
      why: 'Test từ tuần 7 giờ chứng minh giá trị của nó: bạn sửa cấu trúc mà vẫn chắc chắn không làm hỏng gì.',
      runner: 'local',
      evidenceType: 'url',
      evidencePrompt: 'Dán link commit refactor',
      checklist: [
        'Không còn magic number trong code',
        'Đã tách ít nhất một đoạn lặp thành hàm',
        'Không còn chỗ nào thụt lề quá 3 tầng',
        'Tất cả test cũ vẫn pass sau refactor',
        'Commit message bắt đầu bằng `refactor:`',
      ],
    },
    resources: [],
  },

  {
    id: 'core-w10-l2',
    week: 10,
    icon: '🧪',
    title: 'Edge case — nghĩ trước những gì sẽ hỏng',
    duration: 20,
    prerequisites: ['core-w10-l1'],
    skills: ['programming', 'dsa'],
    outcomes: ['Liệt kê edge case có hệ thống', 'Viết hàm chịu được dữ liệu xấu'],
    theory: [
      {
        h: 'Danh sách edge case dùng được cho mọi hàm',
        text:
          'Trước khi viết hàm, chạy qua danh sách này. Nó bắt được phần lớn bug thật:\n\n' +
          '• **Rỗng** — list rỗng, chuỗi rỗng, dict rỗng\n' +
          '• **Một phần tử** — nhiều thuật toán sai ở n = 1\n' +
          '• **Số không và số âm** — chia cho 0, giá âm\n' +
          '• **Trùng lặp** — hai phần tử giống nhau\n' +
          '• **Rất lớn** — 1 triệu phần tử\n' +
          '• **Kiểu sai** — `None` thay vì số',
        code:
          'def average(nums):\n    if not nums:\n        return 0        # edge: list rỗng\n    return sum(nums) / len(nums)\n\nassert average([]) == 0\nassert average([5]) == 5',
        codeLabel: 'Xử lý list rỗng trước',
        note: {
          kind: 'warn',
          text: 'Không có dòng `if not nums` thì `average([])` chia cho 0 và sập. Đây là bug kinh điển nhất trong mọi bài phỏng vấn.',
        },
      },
      {
        h: 'Guard clause — chặn dữ liệu xấu ở cửa',
        text:
          'Kiểm tra điều kiện xấu ngay đầu hàm và `return` sớm. Phần còn lại của hàm được yên tâm là dữ liệu đã sạch.',
        code:
          'def apply_discount(price, pct):\n    if price is None or price < 0:\n        return 0\n    if not 0 <= pct <= 100:\n        return price\n    return price * (1 - pct / 100)',
        codeLabel: 'Hai guard clause',
        note: {
          kind: 'tip',
          text: 'Mẫu này giúp phần logic chính chỉ nằm ở dòng cuối, không bị bọc trong nhiều tầng `if`.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'edge case', meaning: 'trường hợp biên', example: 'An empty list is an edge case.' },
        { term: 'guard clause', meaning: 'câu lệnh chặn đầu hàm', example: 'Add a guard clause for null input.' },
        { term: 'empty', meaning: 'rỗng', example: 'Handle the empty list first.' },
        { term: 'boundary', meaning: 'ranh giới', example: 'Test the boundary values.' },
        { term: 'robust', meaning: 'chắc chắn, chịu lỗi tốt', example: 'This makes the function more robust.' },
      ],
      sentence: {
        en: 'I added a guard clause for the empty list, because dividing by its length would crash.',
        vi: 'Tôi đã thêm một guard clause cho danh sách rỗng, vì chia cho độ dài của nó sẽ gây sập.',
      },
      workplaceTask: 'Liệt kê bằng tiếng Anh 4 edge case cho một hàm tìm giá lớn nhất trong list.',
      taskHint: 'Mẫu: "empty list, a single item, all values equal, negative values only"',
      minWords: 12,
    },
    math: {
      intuition:
        'Chia cho 0 không có kết quả trong toán học, nên máy tính phải báo lỗi. Mọi công thức có mẫu số đều cần kiểm tra mẫu khác 0 trước.',
      code: 'nums = []\n# sum(nums) / len(nums)  → ZeroDivisionError\nprint(sum(nums) / len(nums) if nums else 0)   # 0',
      check: '`average([])` nên trả về gì để an toàn nhất?',
      checkOptions: ['0 hoặc None, tuỳ quy ước — nhưng không được sập', 'Luôn 1', 'Chuỗi "lỗi"', 'Số âm'],
      checkAnswer: 0,
      checkExplain: 'Điều quan trọng là hàm có hành vi xác định và có ghi trong test, thay vì sập bất ngờ.',
    },
    exercises: [
      {
        type: 'mc',
        skill: 'dsa',
        prompt: 'Edge case quan trọng nhất của `average(nums)` là gì?',
        options: ['List rỗng', 'List 3 số', 'List có số 1', 'List đã sắp xếp'],
        answer: 0,
        explain: 'List rỗng làm `len(nums)` bằng 0 → chia cho 0 → sập.',
        hint: ['Mẫu số là gì, và khi nào nó bằng 0?'],
      },
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Guard clause nên đặt ở đâu trong hàm?',
        options: ['Ngay đầu hàm', 'Cuối hàm', 'Giữa hàm', 'Trong vòng lặp'],
        answer: 0,
        explain: 'Chặn dữ liệu xấu ngay ở cửa, để phần còn lại của hàm chỉ xử lý dữ liệu sạch.',
        hint: ['Bạn muốn chặn trước hay sau khi tính toán?'],
      },
      {
        type: 'out',
        skill: 'programming',
        prompt: 'In ra gì?',
        code: 'def avg(n):\n    if not n:\n        return 0\n    return sum(n) / len(n)\n\nprint(avg([]))',
        options: ['0', 'ZeroDivisionError', 'None', '0.0'],
        answer: 0,
        explain: '`not []` là True nên guard clause trả về 0 trước khi tới phép chia.',
        hint: ['List rỗng có "truthy" không?'],
      },
      {
        type: 'bug',
        skill: 'programming',
        prompt: 'Hàm sập với list rỗng. Thiếu gì?',
        code: ['def biggest(nums):', '    return max(nums)', ''],
        answer: 1,
        explain: '`max([])` gây ValueError. Cần guard clause: `if not nums: return None`.',
        hint: ['max của một list rỗng là gì?'],
      },
    ],
    lab: {
      task: 'Với 5 hàm từ tuần 5: liệt kê 4 edge case mỗi hàm, thêm guard clause cần thiết, và viết assert cho từng edge case.',
      why: 'Đây đúng là cách phỏng vấn kỹ thuật đánh giá bạn: không phải code chạy được, mà code chịu được dữ liệu xấu.',
      runner: 'local',
      evidenceType: 'url',
      evidencePrompt: 'Dán link commit có test edge case',
      checklist: [
        'Mỗi hàm có ≥ 4 edge case được liệt kê',
        'Có guard clause cho mọi edge case gây sập',
        'Mỗi edge case có một assert tương ứng',
        'Không hàm nào sập với list rỗng hoặc None',
      ],
    },
    resources: [],
  },

  /* ===================== TUẦN 11 — DSA nhập môn và Big-O ===================== */
  {
    id: 'core-w11-l1',
    week: 11,
    icon: '📊',
    title: 'Big-O trực quan — vì sao code chậm',
    duration: 20,
    prerequisites: ['core-w10-l2'],
    skills: ['dsa', 'math'],
    outcomes: ['Giải thích O(1), O(n), O(n²), O(log n)', 'Nhận ra vòng lặp lồng là O(n²)'],
    theory: [
      {
        h: 'Big-O trả lời: khi dữ liệu tăng gấp đôi, thời gian tăng bao nhiêu?',
        text:
          'Big-O **không** đo giây. Nó đo **tốc độ tăng**. Đó mới là thứ quan trọng, vì dữ liệu thật luôn lớn hơn dữ liệu bạn test.',
        code:
          '# O(1) — không phụ thuộc n\nnums[0]\n\n# O(n) — mỗi phần tử một lần\nfor x in nums: ...\n\n# O(n²) — vòng lặp lồng\nfor a in nums:\n    for b in nums: ...',
        codeLabel: 'Ba mức bạn gặp nhiều nhất',
        note: {
          kind: 'info',
          text: 'Dấu hiệu nhanh: không vòng lặp → O(1). Một vòng lặp → O(n). Vòng lặp trong vòng lặp → O(n²). Chia đôi mỗi bước → O(log n).',
        },
      },
      {
        h: 'Con số cho thấy vì sao điều này quan trọng',
        text:
          'Với n = 1000:\n\n' +
          '• O(1) → 1 bước\n' +
          '• O(log n) → khoảng 10 bước\n' +
          '• O(n) → 1.000 bước\n' +
          '• O(n log n) → khoảng 10.000 bước\n' +
          '• O(n²) → 1.000.000 bước\n\n' +
          'Code O(n²) chạy mượt với 100 dòng dữ liệu test sẽ treo với 100.000 dòng dữ liệu thật.',
        code:
          'print(len(nums))     # O(1) — Python lưu sẵn độ dài\nprint(x in my_list)  # O(n) — phải quét\nprint(x in my_dict)  # O(1) — tra bảng băm',
        codeLabel: 'Cùng toán tử `in`, hai chi phí khác nhau',
        note: {
          kind: 'tip',
          text: 'Đổi `list` sang `dict`/`set` khi cần tra cứu nhiều là cách tối ưu dễ nhất và hiệu quả nhất cho người mới.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'complexity', meaning: 'độ phức tạp', example: 'What is the time complexity?' },
        { term: 'linear', meaning: 'tuyến tính', example: 'This is a linear scan.' },
        { term: 'nested loop', meaning: 'vòng lặp lồng', example: 'A nested loop makes it quadratic.' },
        { term: 'scale', meaning: 'tăng quy mô', example: 'This does not scale to a million rows.' },
        { term: 'lookup', meaning: 'tra cứu', example: 'A dict lookup is constant time.' },
      ],
      sentence: {
        en: 'The nested loop makes it quadratic, so it will not scale to a million rows.',
        vi: 'Vòng lặp lồng làm nó thành bậc hai, nên nó không mở rộng được tới một triệu dòng.',
      },
      workplaceTask: 'Viết 1 câu tiếng Anh nói độ phức tạp của một hàm bạn viết và vì sao.',
      taskHint: 'Mẫu: "This function is O(n) because it scans the list once and does constant work per item."',
      minWords: 14,
    },
    math: {
      intuition:
        'O(n²) với n = 1000 là một triệu bước, gấp 1000 lần O(n). Mỗi lần n tăng 10 lần, O(n) tăng 10 lần nhưng O(n²) tăng 100 lần.',
      code: 'n = 1000\nprint(n)        # O(n)    = 1000\nprint(n * n)    # O(n^2)  = 1000000',
      check: 'n tăng từ 100 lên 1000. Thuật toán O(n²) chạy chậm hơn bao nhiêu lần?',
      checkOptions: ['100 lần', '10 lần', '1000 lần', '2 lần'],
      checkAnswer: 0,
      checkExplain: 'n tăng 10 lần, nên n² tăng 10² = 100 lần.',
    },
    exercises: [
      {
        type: 'mc',
        skill: 'dsa',
        prompt: 'Độ phức tạp của một vòng lặp lồng trong vòng lặp?',
        options: ['O(n²)', 'O(n)', 'O(1)', 'O(log n)'],
        answer: 0,
        explain: 'Mỗi phần tử ngoài chạy qua toàn bộ phần tử trong → n × n bước.',
        hint: ['Nhân số lần của hai vòng lặp.'],
      },
      {
        type: 'mc',
        skill: 'dsa',
        prompt: '`len(my_list)` trong Python là độ phức tạp gì?',
        options: ['O(1)', 'O(n)', 'O(n²)', 'O(log n)'],
        answer: 0,
        explain: 'Python lưu sẵn độ dài, nên chỉ cần đọc một giá trị — không phụ thuộc n.',
        hint: ['Có cần đếm lại từng phần tử không?'],
      },
      {
        type: 'match',
        skill: 'dsa',
        prompt: 'Nối thao tác với độ phức tạp.',
        pairs: [
          { a: 'nums[0]', b: 'O(1)' },
          { a: 'for x in nums', b: 'O(n)' },
          { a: 'hai vòng lặp lồng', b: 'O(n²)' },
          { a: 'binary search', b: 'O(log n)' },
        ],
        explain: 'Đếm số vòng lặp lồng nhau là cách nhận biết nhanh nhất.',
        hint: ['Cái nào chia đôi phạm vi mỗi bước?'],
      },
      {
        type: 'mc',
        skill: 'dsa',
        prompt: 'Cần tra cứu 10.000 lần. Nên dùng gì?',
        options: ['dict hoặc set — tra O(1)', 'list — tra O(n)', 'Cả hai như nhau', 'String'],
        answer: 0,
        explain: '`x in dict` là O(1), còn `x in list` là O(n). Với 10.000 lần tra, khác biệt rất lớn.',
        hint: ['Cấu trúc nào tra cứu theo khoá?'],
      },
    ],
    lab: {
      task: 'Viết 2 hàm tìm phần tử trùng trong list: một dùng vòng lặp lồng O(n²), một dùng set O(n). Đo thời gian với list 10.000 phần tử bằng `time.time()`.',
      why: 'Thấy tận mắt chênh lệch thời gian thuyết phục hơn mọi lý thuyết về Big-O.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán thời gian chạy của hai cách',
      checklist: [
        'Cả hai hàm trả về cùng kết quả',
        'Đã đo thời gian bằng `time.time()`',
        'Bản dùng set nhanh hơn rõ rệt',
        'Giải thích được vì sao, bằng Big-O',
      ],
    },
    resources: [
      { title: 'Module 3E — Graphs: Single Source Shortest Path', note: 'Tài liệu môn học, dùng ở tuần 11–12 khi học graph' },
    ],
  },

  {
    id: 'core-w11-l2',
    week: 11,
    icon: '🗃️',
    title: 'Stack và queue — hai cấu trúc đơn giản, dùng khắp nơi',
    duration: 20,
    prerequisites: ['core-w11-l1'],
    skills: ['dsa'],
    outcomes: ['Phân biệt LIFO và FIFO', 'Dùng list và deque đúng cách'],
    theory: [
      {
        h: 'Stack: vào sau ra trước (LIFO)',
        text:
          'Như chồng đĩa: bạn chỉ lấy được cái trên cùng. **LIFO** = Last In, First Out.\n\n' +
          'Dùng ở: nút Undo, nút Back của trình duyệt, và chính cái *call stack* trong traceback bạn đọc ở tuần 7.',
        code:
          'stack = []\nstack.append(1)     # [1]\nstack.append(2)     # [1, 2]\ntop = stack.pop()   # top=2, stack=[1]',
        codeLabel: 'Stack bằng list',
        note: {
          kind: 'info',
          text: 'Giờ bạn hiểu "stack overflow": gọi hàm lồng nhau quá sâu (thường do đệ quy vô hạn) làm chồng đĩa cao quá mức cho phép.',
        },
      },
      {
        h: 'Queue: vào trước ra trước (FIFO)',
        text:
          'Như xếp hàng mua vé: ai đến trước được phục vụ trước. **FIFO** = First In, First Out.\n\n' +
          'Dùng ở: hàng đợi in, xử lý job nền, và thuật toán tìm đường BFS.',
        code:
          'from collections import deque\n\nq = deque()\nq.append(1)        # vào cuối\nq.append(2)\nfirst = q.popleft() # first=1',
        codeLabel: 'Queue bằng deque',
        note: {
          kind: 'warn',
          text: 'Đừng dùng `list.pop(0)` làm queue: nó là O(n) vì phải dịch mọi phần tử. `deque.popleft()` là O(1).',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'stack', meaning: 'ngăn xếp (LIFO)', example: 'Push the item onto the stack.' },
        { term: 'queue', meaning: 'hàng đợi (FIFO)', example: 'Add the job to the queue.' },
        { term: 'push / pop', meaning: 'đẩy vào / lấy ra', example: 'Pop the last element.' },
        { term: 'LIFO / FIFO', meaning: 'vào sau ra trước / vào trước ra trước', example: 'A stack is LIFO.' },
        { term: 'overflow', meaning: 'tràn', example: 'Infinite recursion causes a stack overflow.' },
      ],
      sentence: {
        en: 'A stack is last in first out, while a queue is first in first out.',
        vi: 'Stack là vào sau ra trước, còn queue là vào trước ra trước.',
      },
      workplaceTask: 'Viết 2 câu tiếng Anh nêu một ví dụ thật cho stack và một cho queue.',
      taskHint: 'Mẫu: "The browser back button uses a stack, because the last page you visited is the first one you return to. A print queue is FIFO, because the first document sent is printed first."',
      minWords: 22,
    },
    math: null,
    exercises: [
      {
        type: 'out',
        skill: 'dsa',
        prompt: 'In ra gì?',
        code: 's = []\ns.append(1)\ns.append(2)\nprint(s.pop())',
        options: ['2', '1', '[1]', '[1, 2]'],
        answer: 0,
        explain: 'Stack là LIFO: `pop()` lấy phần tử vào sau cùng, tức là 2.',
        hint: ['Cái nào vào sau?'],
      },
      {
        type: 'mc',
        skill: 'dsa',
        prompt: 'Nút Back của trình duyệt dùng cấu trúc nào?',
        options: ['Stack', 'Queue', 'Dictionary', 'Set'],
        answer: 0,
        explain: 'Trang bạn vừa xem là trang đầu tiên bạn quay về → LIFO → stack.',
        hint: ['Bạn quay về trang nào trước?'],
      },
      {
        type: 'mc',
        skill: 'dsa',
        prompt: 'Vì sao không nên dùng `list.pop(0)` làm queue?',
        options: [
          'Vì nó là O(n) — phải dịch mọi phần tử còn lại',
          'Vì Python không cho phép',
          'Vì nó lấy sai phần tử',
          'Vì nó tốn bộ nhớ',
        ],
        answer: 0,
        explain: 'Xoá đầu list buộc dịch toàn bộ phần tử. `deque.popleft()` là O(1).',
        hint: ['Chuyện gì xảy ra với các phần tử sau khi xoá phần tử đầu?'],
      },
      {
        type: 'match',
        skill: 'dsa',
        prompt: 'Nối cấu trúc với ứng dụng.',
        pairs: [
          { a: 'Stack', b: 'Undo, nút Back' },
          { a: 'Queue', b: 'Hàng đợi in, job nền' },
          { a: 'Dict', b: 'Tra cứu theo khoá' },
          { a: 'Set', b: 'Loại bỏ trùng lặp' },
        ],
        explain: 'Chọn cấu trúc theo thứ tự truy cập mà bài toán cần.',
        hint: ['Cái nào cần lấy ra theo thứ tự đến?'],
      },
    ],
    lab: {
      task: 'Viết hàm `is_balanced(s)` kiểm tra chuỗi ngoặc `()[]{}` có cân bằng, dùng stack. Viết ≥ 6 assert gồm edge case chuỗi rỗng.',
      why: 'Đây là bài phỏng vấn kinh điển, và nó cho bạn hiểu vì sao editor biết bạn thiếu dấu ngoặc.',
      runner: 'js',
      language: 'javascript',
      starter:
        '// Trả về true nếu chuỗi ngoặc cân bằng\nfunction isBalanced(s) {\n  const stack = [];\n  const pairs = { ")": "(", "]": "[", "}": "{" };\n  // TODO: duyệt từng ký tự\n  //  - nếu là ngoặc mở thì push\n  //  - nếu là ngoặc đóng thì kiểm tra đỉnh stack\n  return stack.length === 0;\n}\n',
      tests: [
        { name: 'chuỗi rỗng là cân bằng', call: 'isBalanced("")', expect: true },
        { name: '"()" cân bằng', call: 'isBalanced("()")', expect: true },
        { name: '"([{}])" cân bằng', call: 'isBalanced("([{}])")', expect: true },
        { name: '"(]" không cân bằng', call: 'isBalanced("(]")', expect: false },
        { name: '"(()" không cân bằng', call: 'isBalanced("(()")', expect: false },
        { name: '")(" không cân bằng', call: 'isBalanced(")(")', expect: false },
      ],
      evidenceType: 'text',
      evidencePrompt: 'Dán code hàm của bạn (hoặc ghi "đã pass trong Code Lab")',
      checklist: [
        'Dùng stack, không dùng đếm số ngoặc',
        'Xử lý đúng cả 3 loại ngoặc',
        'Chuỗi rỗng trả về true',
        'Ngoặc đóng sai loại trả về false',
        'Tất cả test trong Code Lab đều pass',
      ],
    },
    resources: [],
  },

  /* ===================== TUẦN 12 — SQL và database design ===================== */
  {
    id: 'core-w12-l1',
    week: 12,
    icon: '🗄️',
    title: 'SELECT — câu hỏi đầu tiên gửi cho database',
    duration: 20,
    prerequisites: ['core-w11-l2'],
    skills: ['sql'],
    outcomes: ['Viết SELECT với WHERE và ORDER BY', 'Hiểu bảng, dòng, cột'],
    theory: [
      {
        h: 'Database là một bộ bảng',
        text:
          'Một **table** (bảng) giống một sheet Excel: có **column** (cột, kiểu dữ liệu cố định) và **row** (dòng, một bản ghi).\n\n' +
          '**SQL** là ngôn ngữ bạn dùng để hỏi database. Khác Python, SQL mô tả *bạn muốn gì*, không phải *làm thế nào để lấy*.',
        code:
          'SELECT name, price\nFROM product\nWHERE price > 50\nORDER BY price DESC;',
        codeLabel: 'Bốn mệnh đề cơ bản',
        note: {
          kind: 'info',
          text: '`SELECT` chọn cột, `FROM` chọn bảng, `WHERE` lọc dòng, `ORDER BY` sắp xếp (`DESC` giảm dần). Thứ tự viết luôn như vậy.',
        },
      },
      {
        h: 'Lọc dữ liệu — giống if nhưng cho cả bảng',
        text:
          '`WHERE` dùng chính các toán tử bạn đã học ở tuần 3, cộng thêm vài cái riêng của SQL.',
        code:
          "WHERE price BETWEEN 10 AND 50\nWHERE name LIKE 'Áo%'      -- bắt đầu bằng 'Áo'\nWHERE category IN ('food', 'drink')\nWHERE note IS NULL          -- chưa có giá trị",
        codeLabel: 'Các cách lọc hay dùng',
        note: {
          kind: 'warn',
          text: '`NULL` nghĩa là "không có giá trị", và nó **không** bằng bất cứ gì — kể cả chính nó. Phải viết `IS NULL`, không được viết `= NULL`.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'table / row / column', meaning: 'bảng / dòng / cột', example: 'Each row is one order.' },
        { term: 'query', meaning: 'câu truy vấn', example: 'Run the query and check the result.' },
        { term: 'filter', meaning: 'lọc', example: 'Filter the rows with WHERE.' },
        { term: 'sort', meaning: 'sắp xếp', example: 'Sort by price descending.' },
        { term: 'NULL', meaning: 'không có giá trị', example: 'Use IS NULL, not equals NULL.' },
      ],
      sentence: {
        en: 'This query selects the name and price of every product over fifty, sorted from high to low.',
        vi: 'Câu truy vấn này lấy tên và giá của mọi sản phẩm trên 50, sắp xếp từ cao xuống thấp.',
      },
      workplaceTask: 'Viết 1 câu tiếng Anh mô tả câu query bạn vừa viết trả lời câu hỏi gì.',
      taskHint: 'Mẫu: "This query answers which five customers placed the most orders last month."',
      minWords: 12,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'sql',
        prompt: 'Mệnh đề nào lọc dòng trong SQL?',
        options: ['WHERE', 'SELECT', 'FROM', 'ORDER BY'],
        answer: 0,
        explain: '`SELECT` chọn cột, `WHERE` lọc dòng.',
        hint: ['Cái nào tương ứng với `if` trong Python?'],
      },
      {
        type: 'mc',
        skill: 'sql',
        prompt: 'Cách viết nào đúng để tìm dòng chưa có ghi chú?',
        options: ['WHERE note IS NULL', 'WHERE note = NULL', 'WHERE note == NULL', 'WHERE note IS EMPTY'],
        answer: 0,
        explain: '`NULL` không bằng bất cứ gì, nên phải dùng `IS NULL`.',
        hint: ['NULL so sánh được bằng dấu = không?'],
      },
      {
        type: 'fill',
        skill: 'sql',
        prompt: 'Sắp xếp giá từ cao xuống thấp.',
        template: 'SELECT name FROM product ORDER BY price ___;',
        blanks: [{ options: ['DESC', 'ASC', 'DOWN', 'HIGH'], answer: 0 }],
        explain: '`DESC` là descending (giảm dần). `ASC` là mặc định, tăng dần.',
        hint: ['Viết tắt của descending.'],
      },
      {
        type: 'order',
        skill: 'sql',
        prompt: 'Sắp xếp đúng thứ tự các mệnh đề SQL.',
        lines: ['SELECT name, price', 'FROM product', 'WHERE price > 50', 'ORDER BY price DESC;'],
        answer: [0, 1, 2, 3],
        explain: 'Thứ tự viết luôn là SELECT → FROM → WHERE → ORDER BY.',
        hint: ['Chọn cột trước, rồi mới nói lấy từ bảng nào.'],
      },
    ],
    lab: {
      task: 'Trong SQL Lab, dùng database `beginner_store`: viết 5 query — tất cả sản phẩm, sản phẩm trên 50, 3 sản phẩm đắt nhất, sản phẩm theo một category, và sản phẩm có tên bắt đầu bằng một chữ.',
      why: 'Query thật trên database thật, chạy ngay trong app. Đây là nền cho mọi backend.',
      runner: 'sql',
      database: 'beginner_store',
      evidenceType: 'text',
      evidencePrompt: 'Dán 5 câu query của bạn',
      checklist: [
        'Cả 5 query chạy không lỗi trong SQL Lab',
        'Có dùng WHERE, ORDER BY và LIMIT',
        'Có dùng LIKE cho tìm theo tên',
        'Giải thích được mỗi query trả lời câu hỏi gì',
      ],
    },
    resources: [
      { title: 'Ch06 — Introduction to SQL.pptx', note: 'Slide môn học, khớp với bài này' },
      { title: 'Tong_hop_8_chuong_Database.docx', note: 'Tổng hợp database, dùng cho cả tuần 12' },
    ],
  },

  {
    id: 'core-w12-l2',
    week: 12,
    icon: '🔗',
    title: 'JOIN và GROUP BY — nối bảng và tổng hợp',
    duration: 25,
    prerequisites: ['core-w12-l1'],
    skills: ['sql'],
    outcomes: ['Viết INNER JOIN và LEFT JOIN', 'Dùng GROUP BY với COUNT/SUM'],
    theory: [
      {
        h: 'Vì sao dữ liệu nằm ở nhiều bảng',
        text:
          'Nếu lưu tên khách trong mọi đơn hàng, một khách đổi tên là bạn phải sửa hàng nghìn dòng. Nên dữ liệu được tách ra, và các bảng nối nhau qua **khoá**.\n\n' +
          '**Primary key** là id duy nhất của một bảng. **Foreign key** là cột trỏ tới primary key của bảng khác.',
        code:
          'SELECT o.id, c.name, o.total\nFROM orders o\nJOIN customer c ON o.customer_id = c.id;',
        codeLabel: 'INNER JOIN',
        note: {
          kind: 'info',
          text: '`o` và `c` là bí danh (alias) cho tên bảng, giúp câu query ngắn. `ON` nói rõ hai bảng khớp nhau ở cột nào.',
        },
      },
      {
        h: 'INNER JOIN bỏ dòng không khớp, LEFT JOIN giữ lại',
        text:
          '`JOIN` (tức INNER JOIN) chỉ giữ dòng có ở **cả hai** bảng. `LEFT JOIN` giữ **mọi** dòng bảng bên trái, bên phải thiếu thì điền `NULL`.',
        code:
          '-- Khách chưa từng mua gì sẽ KHÔNG xuất hiện\nSELECT c.name, o.id FROM customer c\nJOIN orders o ON o.customer_id = c.id;\n\n-- Khách chưa mua vẫn xuất hiện, o.id là NULL\nSELECT c.name, o.id FROM customer c\nLEFT JOIN orders o ON o.customer_id = c.id;',
        codeLabel: 'Khác biệt quan trọng',
        note: {
          kind: 'tip',
          text: 'Câu hỏi "khách nào chưa mua gì?" chỉ trả lời được bằng `LEFT JOIN ... WHERE o.id IS NULL`.',
        },
      },
      {
        h: 'GROUP BY — gom dòng rồi tính',
        text:
          '`GROUP BY` gom các dòng cùng giá trị thành nhóm, rồi hàm tổng hợp tính trên từng nhóm.',
        code:
          'SELECT c.name, COUNT(o.id) AS orders, SUM(o.total) AS spent\nFROM customer c\nLEFT JOIN orders o ON o.customer_id = c.id\nGROUP BY c.id, c.name\nHAVING COUNT(o.id) > 1\nORDER BY spent DESC;',
        codeLabel: 'Gom nhóm và lọc nhóm',
        note: {
          kind: 'warn',
          text: '`WHERE` lọc **dòng trước khi** gom nhóm. `HAVING` lọc **nhóm sau khi** gom. Dùng sai chỗ là một lỗi SQL rất phổ biến.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'join', meaning: 'nối bảng', example: 'Join the orders to the customers.' },
        { term: 'primary key', meaning: 'khoá chính', example: 'Every table needs a primary key.' },
        { term: 'foreign key', meaning: 'khoá ngoại', example: 'The foreign key points to customer.id.' },
        { term: 'aggregate', meaning: 'hàm tổng hợp', example: 'COUNT is an aggregate function.' },
        { term: 'group by', meaning: 'gom nhóm', example: 'Group the rows by customer.' },
      ],
      sentence: {
        en: 'I used a left join so customers with no orders still appear in the result.',
        vi: 'Tôi dùng left join để khách chưa có đơn hàng vẫn xuất hiện trong kết quả.',
      },
      workplaceTask: 'Viết 2 câu tiếng Anh giải thích khác biệt giữa WHERE và HAVING.',
      taskHint: 'Mẫu: "WHERE filters individual rows before grouping. HAVING filters the groups after the aggregate has been calculated."',
      minWords: 18,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'sql',
        prompt: 'Muốn thấy cả khách CHƯA từng mua gì, dùng gì?',
        options: ['LEFT JOIN', 'INNER JOIN', 'GROUP BY', 'ORDER BY'],
        answer: 0,
        explain: '`LEFT JOIN` giữ mọi dòng bảng bên trái, kể cả khi bảng bên phải không có dòng khớp.',
        hint: ['Cái nào không bỏ dòng nào của bảng trái?'],
      },
      {
        type: 'mc',
        skill: 'sql',
        prompt: 'Khác biệt giữa WHERE và HAVING?',
        options: [
          'WHERE lọc dòng trước khi gom nhóm, HAVING lọc nhóm sau khi gom',
          'Chúng giống nhau',
          'HAVING chỉ dùng với ORDER BY',
          'WHERE chỉ dùng với JOIN',
        ],
        answer: 0,
        explain: 'Thứ tự xử lý: WHERE → GROUP BY → HAVING. Nên HAVING mới dùng được hàm tổng hợp.',
        hint: ['Cái nào dùng được COUNT()?'],
      },
      {
        type: 'fill',
        skill: 'sql',
        prompt: 'Đếm số đơn hàng của mỗi khách.',
        template: 'SELECT customer_id, ___(*) FROM orders GROUP BY customer_id;',
        blanks: [{ options: ['COUNT', 'SUM', 'MAX', 'TOTAL'], answer: 0 }],
        explain: '`COUNT(*)` đếm số dòng trong mỗi nhóm. `SUM` cộng giá trị một cột.',
        hint: ['Đếm số lượng, không cộng giá trị.'],
      },
      {
        type: 'match',
        skill: 'sql',
        prompt: 'Nối khái niệm với nghĩa.',
        pairs: [
          { a: 'primary key', b: 'Id duy nhất của bảng' },
          { a: 'foreign key', b: 'Cột trỏ tới bảng khác' },
          { a: 'INNER JOIN', b: 'Chỉ giữ dòng khớp cả hai bên' },
          { a: 'LEFT JOIN', b: 'Giữ mọi dòng bảng bên trái' },
        ],
        explain: 'Khoá ngoại là sợi dây nối hai bảng; JOIN là cách đi theo sợi dây đó.',
        hint: ['Cái nào là id của chính bảng mình?'],
      },
    ],
    lab: {
      task:
        'Trong SQL Lab với `beginner_store`: viết 5 query dùng JOIN và GROUP BY — tổng chi tiêu mỗi khách, top 3 sản phẩm bán chạy, khách chưa từng mua (LEFT JOIN), doanh thu theo category, khách có hơn 1 đơn (HAVING).',
      why: 'Những query này chính là nội dung của mọi dashboard và báo cáo bạn sẽ xây sau này.',
      runner: 'sql',
      database: 'beginner_store',
      evidenceType: 'text',
      evidencePrompt: 'Dán 5 câu query của bạn',
      checklist: [
        'Có ít nhất một INNER JOIN và một LEFT JOIN',
        'Có dùng GROUP BY với COUNT và SUM',
        'Có dùng HAVING để lọc nhóm',
        'Query "khách chưa từng mua" trả về đúng kết quả',
        'Dùng alias cho tên bảng',
      ],
    },
    resources: [
      { title: 'Ch07 — Advanced SQL.pptx', note: 'Query nâng cao, view và hiệu năng' },
    ],
  },

  /* ===================== BẢN THỬ: english.skill — 4 dạng, mỗi lesson 1 dạng =====================
     Dùng chung database beginner_store cho cả bốn, để câu hỏi tiếng Anh gắn liền
     với chính SQL đang học, không tách thành môn riêng (bất biến §1). */
  {
    id: 'core-w12-l3',
    week: 12,
    icon: '📖',
    title: 'READING — đọc yêu cầu tiếng Anh cho đúng, trước khi viết query',
    duration: 15,
    prerequisites: ['core-w12-l2'],
    skills: ['sql', 'english'],
    outcomes: ['Phân biệt "under" và "at most" trong yêu cầu tiếng Anh', 'Chọn đúng operator SQL theo yêu cầu'],
    theory: [
      {
        h: '"Under $15" không giống "$15 or less"',
        text:
          'Yêu cầu thật ở công việc luôn viết bằng tiếng Anh. Đọc sai một chữ là viết sai cả câu query — dù SQL không báo lỗi gì.',
        code: "-- \"products under $15\"\nWHERE price < 15\n\n-- \"products at $15 or less\"\nWHERE price <= 15",
        codeLabel: '< so với <=',
        note: { kind: 'warn', text: '"Under", "less than", "below" → `<`. "At most", "up to", "or less" → `<=`.' },
      },
    ],
    english: {
      skill: 'reading',
      vocabulary: [
        { term: 'under', meaning: 'dưới (không tính mốc)', example: 'Products under $15 are cheap.' },
        { term: 'at most', meaning: 'nhiều nhất là (tính cả mốc)', example: 'Spend at most $50.' },
        { term: 'requirement', meaning: 'yêu cầu', example: 'Read the requirement carefully.' },
        { term: 'inclusive', meaning: 'bao gồm cả mốc', example: '"At most" is inclusive.' },
        { term: 'strictly', meaning: 'nghiêm ngặt, không tính mốc', example: '"Under" means strictly less than.' },
      ],
      sentence: {
        en: 'The manager asked for every accessory priced under $15, not including fifteen itself.',
        vi: 'Quản lý yêu cầu mọi accessory giá dưới $15, không tính luôn $15.',
      },
      reading: {
        passage:
          'Yêu cầu từ quản lý cửa hàng (tiếng Anh, nguyên văn):\n\n' +
          '*"Show me every accessory priced **under $15**. I don\'t want to see the $15 ones — just the cheaper options."*',
        question: 'Dòng `Shaker Bottle` giá đúng $12.00 và `Water Jug 2L` giá đúng $15.00. Operator nào đúng với yêu cầu trên?',
        options: ['price < 15', 'price <= 15', 'price = 15', 'price > 15'],
        answerIndex: 0,
        explain: '"Under $15" là nghiêm ngặt nhỏ hơn — không tính $15. Nên `Water Jug 2L` ($15.00) KHÔNG được xuất hiện trong kết quả.',
      },
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'sql',
        prompt: 'Viết lại: "accessories that cost $15 or less" thành SQL.',
        options: ['WHERE category = \'accessory\' AND price <= 15', 'WHERE category = \'accessory\' AND price < 15', 'WHERE price <= 15', 'WHERE category = \'accessory\' OR price <= 15'],
        answer: 0,
        explain: '"Or less" bao gồm cả mốc 15, nên dùng `<=`. Vẫn cần lọc đúng category.',
        hint: ['"Or less" có tính luôn con số đó không?'],
      },
    ],
    lab: {
      task: 'Trong SQL Lab với `beginner_store`: viết query trả về mọi accessory giá dưới $15 (không tính $15), sắp theo giá tăng dần.',
      why: 'Đọc đúng yêu cầu tiếng Anh trước khi viết SQL là kỹ năng dùng mỗi ngày khi làm với product owner/khách hàng nói tiếng Anh.',
      runner: 'sql',
      database: 'beginner_store',
      evidenceType: 'text',
      evidencePrompt: 'Dán query của bạn',
      checklist: [
        'Dùng `<` chứ không phải `<=`',
        'Có lọc category = \'accessory\'',
        'Kết quả không có Water Jug 2L ($15.00)',
      ],
    },
    resources: [],
  },

  {
    id: 'core-w12-l4',
    week: 12,
    icon: '🎧',
    title: 'LISTENING — nghe số đúng trước khi gõ vào WHERE',
    duration: 12,
    prerequisites: ['core-w12-l3'],
    skills: ['sql', 'english'],
    outcomes: ['Phân biệt phát âm "fifty" và "fifteen"', 'Không gõ sai số vào query vì nghe nhầm'],
    theory: [
      {
        h: '"Fifty" và "fifteen" — một âm /n/ làm sai cả báo cáo',
        text:
          'Đồng nghiệp đọc số qua voice call, không gõ ra. Nghe nhầm "fifty" ($50) thành "fifteen" ($15) là bug không SQL nào bắt được.',
        note: { kind: 'tip', text: 'Trọng âm khác nhau: FIF-ty (nhấn đầu) so với fif-TEEN (nhấn cuối, có âm /n/ rõ).' },
      },
    ],
    english: {
      skill: 'listening',
      vocabulary: [
        { term: 'fifty', meaning: 'năm mươi (50)', example: 'The budget is fifty dollars.' },
        { term: 'fifteen', meaning: 'mười lăm (15)', example: 'Only fifteen dollars left.' },
        { term: 'threshold', meaning: 'ngưỡng, mốc', example: 'Fifty is the threshold for free shipping.' },
        { term: 'correction', meaning: 'sửa lại', example: 'Sorry, let me make a correction.' },
        { term: 'confirm', meaning: 'xác nhận', example: 'Can you confirm that number?' },
      ],
      sentence: {
        en: 'Wait, I said fifty, not fifteen — please update the price filter.',
        vi: 'Khoan, tôi nói năm mươi, không phải mười lăm — sửa lại filter giá đi.',
      },
      listening: {
        lead: 'Đồng nghiệp nói qua voice call, rồi sửa lại ngay sau đó:',
        audioText: 'Wait, I said fifty, not fifteen.',
        question: 'Nghe câu sửa lại — điền đúng con số (chỉ số) mà đồng nghiệp MUỐN DÙNG.',
        blankAnswer: '50',
        explain: 'Người nói tự sửa: "I said fifty, not fifteen" — nghĩa là con số đúng là 50, không phải 15.',
      },
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'sql',
        prompt: 'Sau khi nghe đúng, câu WHERE nào đúng?',
        options: ['WHERE price > 50', 'WHERE price > 15', 'WHERE price = 15', 'WHERE price < 50'],
        answer: 0,
        explain: 'Con số đúng là 50 (fifty), không phải 15 (fifteen).',
        hint: ['Nghe lại câu sửa lại ở trên nếu chưa chắc.'],
      },
    ],
    lab: {
      task: 'Trong SQL Lab với `beginner_store`: viết query trả về mọi sản phẩm giá trên $50.',
      why: 'Số liệu sai vì nghe nhầm là lỗi thật, hay gặp khi làm việc với đồng nghiệp nói tiếng Anh qua call.',
      runner: 'sql',
      database: 'beginner_store',
      evidenceType: 'text',
      evidencePrompt: 'Dán query của bạn',
      checklist: [
        'Dùng đúng mốc $50, không phải $15',
        'Kết quả chỉ có Whey Protein 1kg (65.00)',
      ],
    },
    resources: [],
  },

  {
    id: 'core-w12-l5',
    week: 12,
    icon: '🎙️',
    title: 'SPEAKING — giải thích bằng miệng vì sao một dòng xuất hiện trong kết quả',
    duration: 15,
    prerequisites: ['core-w12-l4'],
    skills: ['sql', 'english'],
    outcomes: ['Nói được 45–60 giây giải thích logic WHERE bằng tiếng Anh', 'Luyện phản xạ trả lời miệng trong buổi review/standup'],
    theory: [
      {
        h: 'Review code không chỉ đọc, mà còn phải NÓI',
        text:
          'Trong standup hay code review, bạn thường phải giải thích miệng — không có thời gian gõ văn bản hoàn chỉnh. Luyện nói ngắn, đúng trọng tâm quan trọng hơn nói hay.',
        note: { kind: 'info', text: 'Cấu trúc gợi ý: "This row is included because... / This one is excluded because..."' },
      },
    ],
    english: {
      skill: 'speaking',
      vocabulary: [
        { term: 'included', meaning: 'được bao gồm', example: 'This row is included in the result.' },
        { term: 'excluded', meaning: 'bị loại ra', example: 'That row is excluded by the filter.' },
        { term: 'condition', meaning: 'điều kiện', example: 'The WHERE condition is price > 15.' },
        { term: 'because', meaning: 'bởi vì', example: 'It matches because its price is higher.' },
        { term: 'edge case', meaning: 'trường hợp biên', example: 'Fifteen dollars exactly is an edge case.' },
      ],
      sentence: {
        en: 'This row is included because its price of fifteen dollars satisfies the condition price greater than or equal to fifteen.',
        vi: 'Dòng này được bao gồm vì giá mười lăm đô thoả điều kiện giá lớn hơn hoặc bằng mười lăm.',
      },
      speaking: {
        prompt:
          'Giả sử query là `WHERE price >= 15`. Sản phẩm `Water Jug 2L` giá đúng $15.00 có xuất hiện trong kết quả. ' +
          'Nói 45–60 giây bằng tiếng Anh: giải thích VÌ SAO dòng này được bao gồm (included), dùng từ "condition" và "edge case".',
        minSeconds: 45,
      },
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'sql',
        prompt: '`WHERE price >= 15` — sản phẩm giá đúng $15.00 có xuất hiện không?',
        options: ['Có, vì >= bao gồm cả mốc 15', 'Không, vì >= loại mốc 15', 'Chỉ khi category là accessory', 'Không đủ thông tin'],
        answer: 0,
        explain: '`>=` (greater than or equal) bao gồm cả giá trị bằng đúng mốc.',
        hint: ['Dấu = trong >= có nghĩa gì?'],
      },
    ],
    lab: {
      task: 'Trong SQL Lab với `beginner_store`: viết query `WHERE price >= 15`, xem Water Jug 2L có trong kết quả không, rồi ghi lại (text) câu giải thích tiếng Anh bạn vừa nói.',
      why: 'Giải thích được logic WHERE bằng cả nói và viết là bằng chứng "explain" thật, không chỉ chạy được là xong.',
      runner: 'sql',
      database: 'beginner_store',
      evidenceType: 'text',
      evidencePrompt: 'Dán query và 1-2 câu tiếng Anh giải thích edge case $15.00',
      checklist: [
        'Query dùng `>=`, không phải `>`',
        'Giải thích có nhắc tới Water Jug 2L ($15.00) là edge case',
      ],
    },
    resources: [],
  },

  {
    id: 'core-w12-l6',
    week: 12,
    icon: '✍️',
    title: 'WRITING — so sánh hai bảng kết quả kiểu IELTS Writing Task 1',
    duration: 18,
    prerequisites: ['core-w12-l5'],
    skills: ['sql', 'english'],
    outcomes: ['Viết đoạn so sánh hai kết quả SQL bằng tiếng Anh', 'Dùng từ so sánh (more than, fewer, the same as) đúng ngữ cảnh'],
    theory: [
      {
        h: 'Một báo cáo không chỉ là bảng số — còn là đoạn văn giải thích nó',
        text:
          'IELTS Writing Task 1 luyện đúng kỹ năng dùng trong công việc: nhìn hai bộ số, viết đoạn văn so sánh rõ ràng, không chỉ liệt kê số.',
        code: 'Category "supplement" has more products (5) than category "accessory" (5)... \n-- so sánh rõ hơn: dùng số liệu thật từ query của bạn',
        codeLabel: 'Khung câu so sánh',
        note: { kind: 'tip', text: 'Cụm hay dùng: "X has more/fewer ... than Y", "X and Y have the same number of ...", "the gap between X and Y is...".' },
      },
    ],
    english: {
      skill: 'writing',
      vocabulary: [
        { term: 'compare', meaning: 'so sánh', example: 'Compare the two result sets.' },
        { term: 'significantly', meaning: 'đáng kể', example: 'Revenue is significantly higher.' },
        { term: 'the same as', meaning: 'bằng với', example: 'The count is the same as last week.' },
        { term: 'gap', meaning: 'khoảng cách, chênh lệch', example: 'The gap between the two totals is $20.' },
        { term: 'overall', meaning: 'nhìn chung', example: 'Overall, supplements sell better.' },
      ],
      sentence: {
        en: 'Overall, the supplement category generated significantly more revenue than the accessory category.',
        vi: 'Nhìn chung, category supplement tạo ra doanh thu đáng kể hơn category accessory.',
      },
      workplaceTask:
        'Chạy hai query: doanh thu theo category, và số sản phẩm theo category (từ bài core-w12-l2). Viết 1 đoạn (3-4 câu) tiếng Anh so sánh hai bảng kết quả — dùng ít nhất 2 từ trong danh sách trên.',
      taskHint:
        'Mẫu: "Overall, the supplement category has fewer products than accessory, but it generates significantly more revenue. The gap suggests supplements are priced higher on average."',
      minWords: 30,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'sql',
        prompt: 'Query nào cho ra doanh thu theo category để so sánh?',
        options: [
          'SELECT category, SUM(unit_price*quantity) FROM order_item JOIN product ON product_id=product.id GROUP BY category',
          'SELECT category FROM product',
          'SELECT SUM(price) FROM product',
          'SELECT * FROM order_item',
        ],
        answer: 0,
        explain: 'Cần JOIN order_item với product để lấy category, rồi GROUP BY category và SUM doanh thu thực tế (unit_price × quantity).',
        hint: ['Doanh thu nằm ở order_item, category nằm ở product — cần JOIN.'],
      },
    ],
    lab: {
      task: 'Trong SQL Lab với `beginner_store`: chạy hai query (doanh thu theo category, số sản phẩm theo category), rồi viết đoạn văn tiếng Anh so sánh.',
      why: 'Đây đúng là việc một báo cáo thật yêu cầu: không chỉ query đúng, mà phải viết được nhận xét bằng tiếng Anh.',
      runner: 'sql',
      database: 'beginner_store',
      evidenceType: 'text',
      evidencePrompt: 'Dán 2 query và đoạn văn so sánh',
      checklist: [
        'Cả hai query chạy đúng',
        'Đoạn văn có ít nhất 2 từ so sánh từ danh sách vocabulary',
        'Đoạn văn nhắc tới số liệu thật từ kết quả',
      ],
    },
    resources: [],
  },

  /* ===================== TUẦN 13 — HTTP, REST, JSON, API ===================== */
  {
    id: 'core-w13-l1',
    week: 13,
    icon: '🌐',
    title: 'HTTP — request, response và status code',
    duration: 20,
    prerequisites: ['core-w12-l2'],
    skills: ['linux', 'programming'],
    outcomes: ['Giải thích vòng request/response', 'Đọc status code đúng nghĩa'],
    theory: [
      {
        h: 'Mọi thứ trên web là một cặp request/response',
        text:
          'Bạn mở một trang: trình duyệt gửi **request**, server trả **response**. Hết. Không có kết nối duy trì, mỗi lần là một cặp mới.\n\n' +
          'Một request gồm: **method** (làm gì), **path** (ở đâu), **headers** (thông tin phụ), và có thể có **body** (dữ liệu gửi lên).',
        code:
          'GET /api/products?limit=10        # lấy danh sách\nPOST /api/products                # tạo mới (có body)\nPUT /api/products/42              # cập nhật toàn bộ\nPATCH /api/products/42            # cập nhật một phần\nDELETE /api/products/42           # xoá',
        codeLabel: 'Năm method bạn dùng 95% thời gian',
        note: {
          kind: 'info',
          text: '`GET` chỉ đọc, không được làm thay đổi gì trên server. Đây là quy ước quan trọng: trình duyệt và cache giả định điều đó.',
        },
      },
      {
        h: 'Status code — chữ số đầu nói tất cả',
        text:
          '• **2xx** thành công → `200 OK`, `201 Created`, `204 No Content`\n' +
          '• **3xx** chuyển hướng → `301`, `302`\n' +
          '• **4xx** lỗi phía client (bạn gửi sai) → `400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found`, `422` dữ liệu không hợp lệ\n' +
          '• **5xx** lỗi phía server (code server sai) → `500 Internal Server Error`',
        note: {
          kind: 'tip',
          text: 'Phân biệt `401` và `403`: **401** là "bạn chưa đăng nhập", **403** là "bạn đã đăng nhập nhưng không có quyền". Nhớ cặp này rất hữu ích khi làm authentication ở tuần 21.',
        },
      },
      {
        h: 'JSON — định dạng dữ liệu của API',
        text:
          '**JSON** là cách viết dữ liệu dưới dạng chữ, nhìn gần giống dict của Python.',
        code:
          '{\n  "id": 42,\n  "name": "Áo thun",\n  "price": 150000,\n  "tags": ["new", "sale"],\n  "note": null\n}',
        codeLabel: 'Một object JSON',
        note: {
          kind: 'warn',
          text: 'Khác Python: JSON bắt buộc dùng ngoặc kép `"` cho tên khoá và chuỗi, dùng `true/false/null` chữ thường, và **không** cho dấu phẩy sau phần tử cuối.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'request / response', meaning: 'yêu cầu / phản hồi', example: 'The request failed with a 500 response.' },
        { term: 'endpoint', meaning: 'địa chỉ API', example: 'Call the products endpoint.' },
        { term: 'status code', meaning: 'mã trạng thái', example: 'It returns a 404 status code.' },
        { term: 'payload / body', meaning: 'dữ liệu gửi kèm', example: 'Send the data in the request body.' },
        { term: 'header', meaning: 'thông tin phụ của request', example: 'Add the authorization header.' },
      ],
      sentence: {
        en: 'The endpoint returned 401, which means the request was not authenticated.',
        vi: 'Endpoint trả về 401, nghĩa là request chưa được xác thực.',
      },
      workplaceTask: 'Viết 2 câu tiếng Anh báo lỗi API: endpoint nào, status code gì, bạn nghĩ nguyên nhân gì.',
      taskHint: 'Mẫu: "POST /api/orders returns 422 when the quantity field is missing. I think the validation rejects it before it reaches the database."',
      minWords: 20,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Status code `404` nghĩa là gì?',
        options: ['Không tìm thấy tài nguyên', 'Lỗi server', 'Thành công', 'Chưa đăng nhập'],
        answer: 0,
        explain: '`404 Not Found` — đường dẫn hoặc tài nguyên không tồn tại. Đây là lỗi 4xx, tức lỗi phía client.',
        hint: ['4xx là lỗi của bên nào?'],
      },
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Khác biệt giữa 401 và 403?',
        options: [
          '401 là chưa đăng nhập, 403 là đã đăng nhập nhưng không có quyền',
          'Chúng giống nhau',
          '401 là lỗi server, 403 là lỗi client',
          '403 nghĩa là không tìm thấy',
        ],
        answer: 0,
        explain: '401 Unauthorized = chưa xác thực. 403 Forbidden = đã xác thực nhưng bị từ chối.',
        hint: ['Cái nào liên quan tới việc chưa đăng nhập?'],
      },
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Method nào dùng để tạo tài nguyên mới?',
        options: ['POST', 'GET', 'DELETE', 'HEAD'],
        answer: 0,
        explain: '`POST` tạo mới, thường trả về `201 Created`. `GET` chỉ đọc.',
        hint: ['Cái nào gửi dữ liệu lên server?'],
      },
      {
        type: 'bug',
        skill: 'programming',
        prompt: 'JSON này không hợp lệ. Dòng nào sai?',
        code: ['{', '  "name": "Ken",', "  'age': 20,", '  "ok": true', '}'],
        answer: 2,
        explain: 'JSON bắt buộc dùng ngoặc kép cho tên khoá. Dòng 3 dùng nháy đơn nên không hợp lệ.',
        hint: ['So sánh loại dấu ngoặc của các dòng.'],
      },
    ],
    lab: {
      task:
        'Dùng một API công khai (ví dụ `https://api.github.com/users/<tên-bạn>`): gọi bằng `curl`, rồi gọi lại bằng Python `requests`. Thử một URL sai để thấy 404. In ra status code và 3 trường từ JSON.',
      why: 'Gọi API là việc backend làm cả ngày. Thấy 404 thật giúp bạn không sợ nó nữa.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán status code và 3 trường bạn lấy được',
      checklist: [
        'Đã gọi API thành công và in được status 200',
        'Đã thấy một response 404 thật',
        'Đọc được 3 trường từ JSON trả về',
        'Dùng cả `curl` và Python',
        'Không đưa token hay key nào vào code',
      ],
    },
    resources: [],
  },

  {
    id: 'core-w13-l2',
    week: 13,
    icon: '🔌',
    title: 'Thiết kế REST API tối giản',
    duration: 25,
    prerequisites: ['core-w13-l1'],
    skills: ['programming'],
    outcomes: ['Thiết kế endpoint theo REST', 'Trả status code và lỗi nhất quán'],
    theory: [
      {
        h: 'REST: đường dẫn là danh từ, method là động từ',
        text:
          'Quy ước REST giúp người khác đoán được API của bạn mà không cần đọc tài liệu.\n\n' +
          'Đường dẫn chỉ **tài nguyên** (danh từ, số nhiều). Hành động nằm ở **method**.',
        code:
          'GET    /expenses          # danh sách\nPOST   /expenses          # tạo mới\nGET    /expenses/42       # một cái cụ thể\nPATCH  /expenses/42       # sửa một phần\nDELETE /expenses/42       # xoá\n\n# Sai kiểu REST:\nGET /getAllExpenses\nPOST /deleteExpense?id=42',
        codeLabel: 'Đúng và sai',
        note: {
          kind: 'warn',
          text: 'Đừng đặt động từ vào đường dẫn (`/getExpenses`, `/createUser`). Method đã là động từ rồi.',
        },
      },
      {
        h: 'Lỗi phải nhất quán và có ích',
        text:
          'Mọi lỗi nên có cùng một hình dạng, để client xử lý được bằng một đoạn code duy nhất.',
        code:
          '// 422 Unprocessable Entity\n{\n  "error": "validation_failed",\n  "message": "Amount must be greater than zero",\n  "fields": { "amount": "must be > 0" }\n}',
        codeLabel: 'Một hình dạng lỗi dùng cho cả API',
        note: {
          kind: 'bad',
          text: 'Đừng bao giờ trả về `200 OK` kèm `{"error": "..."}`. Client sẽ tưởng là thành công. Status code phải nói thật.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'resource', meaning: 'tài nguyên', example: 'Each endpoint represents one resource.' },
        { term: 'consistent', meaning: 'nhất quán', example: 'Keep the error format consistent.' },
        { term: 'validation', meaning: 'kiểm tra dữ liệu vào', example: 'Validation failed on the amount field.' },
        { term: 'contract', meaning: 'thoả thuận giao diện API', example: 'Do not break the API contract.' },
        { term: 'idempotent', meaning: 'gọi nhiều lần cùng kết quả', example: 'DELETE should be idempotent.' },
      ],
      sentence: {
        en: 'Every error response uses the same shape, so the client can handle them in one place.',
        vi: 'Mọi phản hồi lỗi dùng cùng một hình dạng, nên client xử lý chúng ở một chỗ duy nhất.',
      },
      workplaceTask: 'Viết tài liệu tiếng Anh cho 2 endpoint của bạn: method, path, body, status code thành công và lỗi.',
      taskHint: 'Mẫu: "POST /expenses — body: {amount, category}. Returns 201 with the created record, or 422 if amount is not a positive number."',
      minWords: 30,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Đường dẫn nào đúng kiểu REST để xoá expense số 42?',
        options: [
          'DELETE /expenses/42',
          'GET /deleteExpense?id=42',
          'POST /expenses/delete/42',
          'DELETE /removeExpenseById/42',
        ],
        answer: 0,
        explain: 'Đường dẫn là danh từ chỉ tài nguyên; hành động xoá nằm ở method `DELETE`.',
        hint: ['Không có động từ nào trong đường dẫn.'],
      },
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Status code nào đúng khi tạo mới thành công?',
        options: ['201 Created', '200 OK', '204 No Content', '302 Found'],
        answer: 0,
        explain: '`201 Created` nói rõ đã tạo tài nguyên mới. `200` chỉ là "ổn" chung chung.',
        hint: ['Có một mã riêng cho việc tạo mới.'],
      },
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Vì sao không nên trả `200 OK` kèm `{"error": ...}`?',
        options: [
          'Vì client sẽ tưởng request thành công',
          'Vì JSON không cho phép',
          'Vì nó chậm hơn',
          'Vì 200 chỉ dùng cho GET',
        ],
        answer: 0,
        explain: 'Status code là tín hiệu đầu tiên client kiểm tra. Nói sai ở đó khiến mọi xử lý lỗi thất bại.',
        hint: ['Client kiểm tra cái gì trước khi đọc body?'],
      },
      {
        type: 'match',
        skill: 'programming',
        prompt: 'Nối hành động với method và status thành công.',
        pairs: [
          { a: 'Lấy danh sách', b: 'GET → 200' },
          { a: 'Tạo mới', b: 'POST → 201' },
          { a: 'Xoá', b: 'DELETE → 204' },
          { a: 'Sửa một phần', b: 'PATCH → 200' },
        ],
        explain: '`204 No Content` phù hợp cho DELETE vì không còn gì để trả về.',
        hint: ['Sau khi xoá thì còn dữ liệu nào để trả không?'],
      },
    ],
    lab: {
      task:
        'Thiết kế trên giấy API cho expense tracker: 5 endpoint, nêu rõ method, path, request body, status code thành công và các lỗi có thể. Định nghĩa một hình dạng lỗi chung.',
      why: 'Thiết kế trước khi code là thứ phân biệt backend engineer với người chỉ biết viết code.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán bảng thiết kế API của bạn',
      checklist: [
        'Đủ 5 endpoint theo quy ước REST',
        'Không có động từ nào trong đường dẫn',
        'Mỗi endpoint nêu rõ status code thành công',
        'Có một hình dạng lỗi chung cho cả API',
        'Có nêu endpoint nào cần authentication',
      ],
    },
    resources: [],
  },

  /* ===================== TUẦN 14 — Debugging, testing, clean code ===================== */
  {
    id: 'core-w14-l1',
    week: 14,
    icon: '🧷',
    title: 'pytest — từ assert lên framework test',
    duration: 20,
    prerequisites: ['core-w13-l2'],
    skills: ['programming'],
    outcomes: ['Viết và chạy test bằng pytest', 'Dùng parametrize cho nhiều trường hợp'],
    theory: [
      {
        h: 'pytest chạy mọi test bằng một lệnh',
        text:
          '`assert` của bạn ở tuần 7 vẫn đúng nguyên tắc. `pytest` chỉ thêm: tìm test tự động, chạy hết dù có cái fail, và báo cáo rõ ràng.',
        code:
          '# test_expenses.py\nfrom expenses import total\n\ndef test_total_basic():\n    assert total([10, 20]) == 30\n\ndef test_total_empty():\n    assert total([]) == 0',
        codeLabel: 'File test cho pytest',
        note: {
          kind: 'info',
          text: 'Quy ước: file tên `test_*.py`, hàm tên `test_*`. Chạy bằng `pytest -v`. Không cần import pytest cho test cơ bản.',
        },
      },
      {
        h: 'parametrize — một test, nhiều dữ liệu',
        text:
          'Thay vì viết 5 hàm test gần giống nhau, khai báo 5 bộ dữ liệu.',
        code:
          'import pytest\n\n@pytest.mark.parametrize("nums,want", [\n    ([10, 20], 30),\n    ([], 0),\n    ([5], 5),\n    ([-5, 5], 0),\n])\ndef test_total(nums, want):\n    assert total(nums) == want',
        codeLabel: 'Bốn trường hợp, một hàm',
        note: {
          kind: 'tip',
          text: 'pytest báo riêng từng bộ dữ liệu, nên bạn biết chính xác trường hợp nào fail.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'unit test', meaning: 'test một đơn vị code', example: 'Write a unit test for that function.' },
        { term: 'coverage', meaning: 'độ bao phủ test', example: 'Test coverage is around 70 percent.' },
        { term: 'fixture', meaning: 'dữ liệu dựng sẵn cho test', example: 'Use a fixture for the sample data.' },
        { term: 'parametrize', meaning: 'chạy test với nhiều bộ dữ liệu', example: 'Parametrize the test cases.' },
        { term: 'suite', meaning: 'bộ test', example: 'The whole test suite runs in two seconds.' },
      ],
      sentence: {
        en: 'The test suite has twelve unit tests and the whole run takes under a second.',
        vi: 'Bộ test có mười hai unit test và cả lần chạy mất dưới một giây.',
      },
      workplaceTask: 'Viết 2 câu tiếng Anh báo cáo kết quả test: bao nhiêu test, pass hết chưa, còn thiếu gì.',
      taskHint: 'Mẫu: "The suite now has 14 unit tests and all of them pass. I still need tests for the delete command."',
      minWords: 18,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'pytest tìm test ở đâu?',
        options: [
          'File tên `test_*.py` và hàm tên `test_*`',
          'Mọi file trong project',
          'Chỉ file `main.py`',
          'File có import pytest',
        ],
        answer: 0,
        explain: 'pytest dựa vào quy ước tên để tự tìm. Đặt tên đúng là đủ, không cần cấu hình.',
        hint: ['Quy ước đặt tên.'],
      },
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Lợi ích của `parametrize`?',
        options: [
          'Một hàm test chạy nhiều bộ dữ liệu, báo riêng từng bộ',
          'Làm test chạy nhanh hơn',
          'Tự sinh dữ liệu test',
          'Bỏ qua test bị fail',
        ],
        answer: 0,
        explain: 'Giảm trùng lặp mà vẫn biết chính xác trường hợp nào fail.',
        hint: ['Nó giải quyết vấn đề gì về trùng lặp?'],
      },
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Ưu điểm của pytest so với chạy assert trong file thường?',
        options: [
          'Nó chạy hết mọi test dù có cái fail, rồi báo cáo tổng hợp',
          'Nó sửa bug tự động',
          'Nó không cần assert',
          'Nó chỉ chạy test đầu tiên',
        ],
        answer: 0,
        explain: 'File assert thường dừng ở lỗi đầu tiên. pytest cho bạn thấy toàn cảnh.',
        hint: ['Chuyện gì xảy ra khi assert đầu tiên fail trong file thường?'],
      },
      {
        type: 'fill',
        skill: 'programming',
        prompt: 'Đặt tên hàm test đúng quy ước pytest.',
        template: 'def ___(): \n    assert total([]) == 0',
        blanks: [{ options: ['test_total_empty', 'check_total', 'totalTest', 'run_test1'], answer: 0 }],
        explain: 'pytest chỉ nhận hàm bắt đầu bằng `test_`. Tên nên nói rõ đang test trường hợp nào.',
        hint: ['Phải bắt đầu bằng tiền tố nào?'],
      },
    ],
    lab: {
      task: 'Chuyển file test tuần 7 sang pytest: `pip install pytest`, đổi thành các hàm `test_*`, dùng `parametrize` cho ít nhất một hàm, chạy `pytest -v`.',
      why: 'Mọi project Python trong công việc thật đều dùng pytest. Chuyển sớm để quen.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán kết quả `pytest -v`',
      checklist: [
        '`pytest -v` chạy và pass hết',
        'Có ít nhất 10 test',
        'Có dùng `parametrize` cho ít nhất một hàm',
        'Tên test nói rõ trường hợp đang kiểm tra',
        'Đã thêm `pytest` vào requirements.txt',
      ],
    },
    resources: [],
  },

  {
    id: 'core-w14-l2',
    week: 14,
    icon: '🧼',
    title: 'Clean code — viết cho người đọc sau bạn',
    duration: 20,
    prerequisites: ['core-w14-l1'],
    skills: ['programming', 'english'],
    outcomes: ['Đặt tên rõ nghĩa', 'Viết comment giải thích WHY'],
    theory: [
      {
        h: 'Tên là tài liệu rẻ nhất',
        text:
          'Code được đọc nhiều hơn được viết. Tên tốt loại bỏ phần lớn nhu cầu comment.',
        code:
          '# Khó đọc\nd = {}\nfor i in l:\n    if i[2] > 100:\n        d[i[0]] = i[2]\n\n# Dễ đọc\nbig_orders = {}\nfor order in orders:\n    if order.total > LARGE_ORDER_THRESHOLD:\n        big_orders[order.id] = order.total',
        codeLabel: 'Cùng logic, khác tên',
        note: {
          kind: 'tip',
          text: 'Quy ước Python: `snake_case` cho biến và hàm, `UPPER_CASE` cho hằng số, `PascalCase` cho class. Hàm trả True/False bắt đầu bằng `is_` hoặc `has_`.',
        },
      },
      {
        h: 'Comment nói WHY, không nói WHAT',
        text:
          'Code đã nói nó làm gì. Comment nên nói vì sao nó làm vậy — thứ không đọc ra được từ code.',
        code:
          '# Tệ: nhắc lại code\nx += 1   # tăng x lên 1\n\n# Tốt: giải thích lý do\nx += 1   # bù cho index bắt đầu từ 0\n\n# TODO: cần xử lý lỗi mạng\n# FIXME: sai khi đơn hàng rỗng\n# NOTE: API bên thứ ba giới hạn 100 req/phút',
        codeLabel: 'Comment có giá trị',
        note: {
          kind: 'info',
          text: '`TODO` = cần làm, `FIXME` = có bug đã biết, `NOTE` = thông tin quan trọng. Editor và công cụ CI đều tìm được các nhãn này.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'naming', meaning: 'cách đặt tên', example: 'Good naming removes the need for comments.' },
        { term: 'readable', meaning: 'dễ đọc', example: 'Keep the function readable.' },
        { term: 'convention', meaning: 'quy ước', example: 'Follow the project naming convention.' },
        { term: 'self-documenting', meaning: 'tự giải thích', example: 'Self-documenting code needs fewer comments.' },
        { term: 'technical debt', meaning: 'nợ kỹ thuật', example: 'That shortcut created technical debt.' },
      ],
      sentence: {
        en: 'I renamed the variables so the function is self-documenting and needs fewer comments.',
        vi: 'Tôi đã đổi tên các biến để hàm tự giải thích và cần ít comment hơn.',
      },
      workplaceTask: 'Viết 3 comment tiếng Anh dùng TODO, FIXME và NOTE cho project của bạn.',
      taskHint: 'Mẫu: "# TODO: add pagination to the list command" / "# FIXME: total is wrong when the list is empty" / "# NOTE: the JSON file is rewritten on every change"',
      minWords: 20,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Comment nào có giá trị?',
        options: [
          '# bù cho index bắt đầu từ 0',
          '# tăng x lên 1',
          '# vòng lặp',
          '# đây là một hàm',
        ],
        answer: 0,
        explain: 'Nó giải thích **vì sao**, điều không đọc được từ code. Các cái khác chỉ nhắc lại code.',
        hint: ['Cái nào nói điều code không nói được?'],
      },
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Tên nào tốt nhất cho hàm kiểm tra đơn hàng đã trả tiền?',
        options: ['is_paid(order)', 'check(order)', 'f(o)', 'doPaidCheck(order)'],
        answer: 0,
        explain: 'Hàm trả True/False nên bắt đầu bằng `is_`, và dùng snake_case theo quy ước Python.',
        hint: ['Hàm trả về boolean đặt tên thế nào?'],
      },
      {
        type: 'match',
        skill: 'programming',
        prompt: 'Nối nhãn comment với ý nghĩa.',
        pairs: [
          { a: 'TODO', b: 'Cần làm thêm' },
          { a: 'FIXME', b: 'Có bug đã biết' },
          { a: 'NOTE', b: 'Thông tin quan trọng' },
          { a: 'HACK', b: 'Giải pháp tạm' },
        ],
        explain: 'Các nhãn này là quy ước chung, công cụ tìm được chúng trong cả codebase.',
        hint: ['Cái nào báo hiệu một bug?'],
      },
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Quy ước Python cho tên hằng số?',
        options: ['TAX_RATE', 'taxRate', 'tax_rate', 'TaxRate'],
        answer: 0,
        explain: 'Hằng số viết `UPPER_CASE`. `snake_case` cho biến, `PascalCase` cho class.',
        hint: ['Hằng số viết hoa.'],
      },
    ],
    lab: {
      task: 'Đọc lại toàn bộ expense tracker: đổi mọi tên không rõ nghĩa, xoá comment vô ích, thêm 3 comment WHY, thêm TODO/FIXME/NOTE ở chỗ phù hợp.',
      why: 'Code này sẽ nằm trong portfolio. Người đọc đầu tiên có thể là nhà tuyển dụng.',
      runner: 'local',
      evidenceType: 'url',
      evidencePrompt: 'Dán link commit clean code',
      checklist: [
        'Không còn tên một chữ cái (trừ `i` trong vòng lặp ngắn)',
        'Hằng số viết UPPER_CASE',
        'Hàm boolean bắt đầu bằng `is_`/`has_`',
        'Không còn comment nhắc lại code',
        'Có ít nhất 3 comment giải thích WHY',
        'Test vẫn pass sau khi đổi tên',
      ],
    },
    resources: [],
  },

  /* ===================== TUẦN 15 — Linux, process, network, Docker ===================== */
  {
    id: 'core-w15-l1',
    week: 15,
    icon: '🔭',
    title: 'Process, port và DNS — những gì xảy ra khi app chạy',
    duration: 20,
    prerequisites: ['core-w14-l2'],
    skills: ['linux'],
    outcomes: ['Giải thích process và port', 'Theo được đường đi của một request'],
    theory: [
      {
        h: 'Process là một chương trình đang chạy',
        text:
          'File `main.py` nằm trên đĩa là **program**. Khi bạn chạy nó, hệ điều hành tạo một **process** — có id riêng (PID), bộ nhớ riêng, quyền riêng.',
        code:
          'ps aux | grep python     # các process python đang chạy\nkill 12345               # dừng process có PID 12345\nlsof -i :8000            # process nào đang giữ port 8000?',
        codeLabel: 'Xem và dừng process',
        note: {
          kind: 'tip',
          text: 'Lỗi `Address already in use` khi chạy server nghĩa là một process cũ còn giữ port. `lsof -i :8000` cho bạn PID để `kill`.',
        },
      },
      {
        h: 'Port là số cửa trên một máy',
        text:
          'Một máy có một địa chỉ IP nhưng chạy nhiều service. **Port** phân biệt chúng.\n\n' +
          '• 80 → HTTP\n' +
          '• 443 → HTTPS\n' +
          '• 5432 → PostgreSQL\n' +
          '• 8000 / 3000 → server lúc phát triển\n\n' +
          '`localhost:8000` nghĩa là "máy này, cửa số 8000".',
      },
      {
        h: 'Đường đi của một request',
        text:
          'Khi bạn mở `example.com`:\n\n' +
          '1. **DNS** đổi tên `example.com` thành một địa chỉ IP\n' +
          '2. **TCP** mở kết nối tới IP đó ở port 443\n' +
          '3. **TLS** thiết lập mã hoá (phần "s" trong https)\n' +
          '4. **HTTP** gửi request, nhận response\n\n' +
          'Lỗi ở mỗi tầng nhìn khác nhau: DNS sai → "server not found"; TCP bị chặn → treo rồi timeout; TLS sai → cảnh báo chứng chỉ.',
        code:
          'ping example.com         # có phân giải được tên không?\ncurl -I https://example.com   # xem headers\ncurl -v https://example.com   # xem từng bước, gồm TLS',
        codeLabel: 'Chẩn đoán theo tầng',
        note: {
          kind: 'info',
          text: 'Biết lỗi nằm ở tầng nào giúp bạn hỏi đúng câu. "Timeout" và "name not resolved" là hai vấn đề hoàn toàn khác nhau.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'process', meaning: 'tiến trình đang chạy', example: 'Kill the process on port 8000.' },
        { term: 'port', meaning: 'cổng', example: 'The server listens on port 3000.' },
        { term: 'DNS', meaning: 'phân giải tên miền', example: 'DNS resolves the name to an IP.' },
        { term: 'timeout', meaning: 'hết thời gian chờ', example: 'The request timed out.' },
        { term: 'in use', meaning: 'đang bị chiếm', example: 'Address already in use.' },
      ],
      sentence: {
        en: 'The port was already in use, so I found the process and stopped it.',
        vi: 'Port đã bị chiếm, nên tôi tìm tiến trình đó và dừng nó.',
      },
      workplaceTask: 'Viết 2 câu tiếng Anh mô tả một lỗi mạng bạn gặp và bạn xác định nó ở tầng nào.',
      taskHint: 'Mẫu: "The request timed out instead of failing fast, so the name resolved correctly and the problem was at the TCP level, probably a firewall."',
      minWords: 20,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'linux',
        prompt: '`Address already in use` nghĩa là gì?',
        options: [
          'Một process khác đang giữ port đó',
          'Không có internet',
          'Code bị lỗi cú pháp',
          'Hết bộ nhớ',
        ],
        answer: 0,
        explain: 'Mỗi port chỉ một process nghe được. Dùng `lsof -i :PORT` để tìm thủ phạm.',
        hint: ['"Address" ở đây gồm cả số port.'],
      },
      {
        type: 'mc',
        skill: 'linux',
        prompt: 'DNS làm gì?',
        options: [
          'Đổi tên miền thành địa chỉ IP',
          'Mã hoá dữ liệu',
          'Lưu trang web',
          'Mở port',
        ],
        answer: 0,
        explain: 'DNS là danh bạ của internet: tên → số IP.',
        hint: ['Nó là bước đầu tiên khi mở một trang.'],
      },
      {
        type: 'match',
        skill: 'linux',
        prompt: 'Nối port với service.',
        pairs: [
          { a: '443', b: 'HTTPS' },
          { a: '80', b: 'HTTP' },
          { a: '5432', b: 'PostgreSQL' },
          { a: '3000', b: 'Dev server' },
        ],
        explain: 'Biết các port quen giúp đọc log và cấu hình nhanh hơn.',
        hint: ['443 là bản có mã hoá của 80.'],
      },
      {
        type: 'mc',
        skill: 'linux',
        prompt: 'Request bị treo rồi timeout, nhưng tên miền phân giải được. Vấn đề ở tầng nào?',
        options: ['TCP — có thể bị firewall chặn', 'DNS', 'HTTP', 'TLS'],
        answer: 0,
        explain: 'Phân giải tên thành công nghĩa là DNS ổn. Treo khi mở kết nối là dấu hiệu tầng TCP.',
        hint: ['Tầng nào đứng sau DNS?'],
      },
    ],
    lab: {
      task: 'Chạy một server đơn giản (`python -m http.server 8000`). Tìm PID của nó, xem port đang mở, dùng `curl -v` để xem từng bước request, rồi `kill` nó.',
      why: 'Mọi backend engineer phải tự chẩn đoán được "app không chạy" trước khi hỏi ai.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán kết quả `lsof -i :8000` và vài dòng đầu của `curl -v`',
      checklist: [
        'Server chạy và `curl` lấy được response',
        'Tìm được PID đang giữ port 8000',
        '`curl -v` cho thấy các bước kết nối',
        'Đã kill được process và port được giải phóng',
      ],
    },
    resources: [],
  },

  {
    id: 'core-w15-l2',
    week: 15,
    icon: '🐳',
    title: 'Docker — "chạy được trên máy tôi" không còn là lý do',
    duration: 25,
    prerequisites: ['core-w15-l1'],
    skills: ['linux'],
    outcomes: ['Viết Dockerfile cho app Python', 'Build và run container'],
    theory: [
      {
        h: 'Vấn đề Docker giải quyết',
        text:
          'App chạy trên máy bạn nhưng lỗi trên máy bạn cùng nhóm: khác phiên bản Python, thiếu thư viện, khác hệ điều hành.\n\n' +
          '**Container** đóng gói app **cùng** môi trường của nó. Chạy ở đâu cũng giống nhau.',
        code:
          '# Dockerfile\nFROM python:3.12-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install -r requirements.txt\nCOPY . .\nCMD ["python", "main.py"]',
        codeLabel: 'Dockerfile tối giản',
        note: {
          kind: 'tip',
          text: 'Copy `requirements.txt` **trước** rồi mới copy code: Docker cache theo từng bước, nên sửa code không phải cài lại thư viện. Thứ tự này tiết kiệm rất nhiều thời gian build.',
        },
      },
      {
        h: 'Image và container',
        text:
          '**Image** là bản đóng gói, như một file cài đặt. **Container** là một lần chạy của image đó — như process so với program.',
        code:
          'docker build -t expense-tracker .\ndocker run --rm -it expense-tracker\ndocker ps              # container đang chạy\ndocker run -p 8000:8000 my-api   # mở port ra ngoài',
        codeLabel: 'Bốn lệnh dùng hằng ngày',
        note: {
          kind: 'warn',
          text: '`-p 8000:8000` nghĩa là "port 8000 của máy → port 8000 trong container". Không có cờ này thì bên ngoài không gọi được API, dù container chạy bình thường.',
        },
      },
      {
        h: 'Không bao giờ đưa secret vào image',
        text:
          'Mọi thứ `COPY` vào image đều nằm trong đó và ai có image cũng đọc được. Secret phải truyền lúc chạy.',
        code:
          '# Sai\nCOPY .env .\n\n# Đúng — truyền khi run\ndocker run -e DB_PASSWORD=... my-api\n\n# .dockerignore\n.env\n__pycache__/\n.git/',
        codeLabel: 'Secret và .dockerignore',
      },
    ],
    english: {
      vocabulary: [
        { term: 'container', meaning: 'môi trường chạy đóng gói', example: 'The app runs in a container.' },
        { term: 'image', meaning: 'bản đóng gói', example: 'Build the image first.' },
        { term: 'build', meaning: 'dựng image', example: 'The build takes 40 seconds.' },
        { term: 'environment variable', meaning: 'biến môi trường', example: 'Pass the password as an environment variable.' },
        { term: 'reproducible', meaning: 'tái lập được', example: 'Containers make builds reproducible.' },
      ],
      sentence: {
        en: 'The app runs in a container, so it behaves the same on my machine and on the server.',
        vi: 'App chạy trong một container, nên nó hoạt động giống nhau trên máy tôi và trên server.',
      },
      workplaceTask: 'Viết phần Setup của README bằng tiếng Anh, dùng Docker, để người khác chạy app chỉ bằng 2 lệnh.',
      taskHint: 'Mẫu: "## Setup with Docker\\n```\\ndocker build -t expense-tracker .\\ndocker run --rm -it expense-tracker\\n```"',
      minWords: 18,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'linux',
        prompt: 'Khác biệt giữa image và container?',
        options: [
          'Image là bản đóng gói, container là một lần chạy của image',
          'Chúng giống nhau',
          'Container nhỏ hơn image',
          'Image chỉ dùng cho Python',
        ],
        answer: 0,
        explain: 'Quan hệ giống program và process: một image chạy được nhiều container.',
        hint: ['Cái nào là file, cái nào đang chạy?'],
      },
      {
        type: 'mc',
        skill: 'linux',
        prompt: 'Vì sao `COPY requirements.txt` đặt TRƯỚC `COPY . .`?',
        options: [
          'Để Docker cache bước cài thư viện, sửa code không phải cài lại',
          'Vì Docker yêu cầu thứ tự đó',
          'Để image nhỏ hơn',
          'Không có lý do gì',
        ],
        answer: 0,
        explain: 'Docker cache theo từng bước. Nếu requirements không đổi, bước `pip install` được dùng lại.',
        hint: ['Docker cache hoạt động thế nào?'],
      },
      {
        type: 'mc',
        skill: 'linux',
        prompt: 'API chạy trong container nhưng gọi từ ngoài không được. Thiếu gì?',
        options: ['Cờ `-p` để map port', 'Thêm RUN vào Dockerfile', 'Cài lại Docker', 'Đổi sang WORKDIR khác'],
        answer: 0,
        explain: 'Container có mạng riêng. Phải map port ra máy chủ bằng `-p host:container`.',
        hint: ['Port của container có tự mở ra ngoài không?'],
      },
      {
        type: 'tf',
        skill: 'linux',
        prompt: '`COPY .env .` trong Dockerfile là cách an toàn để đưa mật khẩu vào app.',
        answer: false,
        explain: 'Mọi thứ copy vào image đều nằm trong đó và ai có image cũng đọc được. Dùng biến môi trường lúc run.',
        hint: ['Ai đọc được nội dung một image?'],
      },
    ],
    lab: {
      task: 'Viết `Dockerfile` và `.dockerignore` cho expense tracker. Build image, chạy container, xác nhận app hoạt động. Thêm phần Setup dùng Docker vào README.',
      why: '**Kết quả bắt buộc tuần 15.** Docker là yêu cầu gần như mặc định trong tin tuyển backend.',
      runner: 'local',
      evidenceType: 'url',
      evidencePrompt: 'Dán link commit có Dockerfile',
      checklist: [
        '`docker build` chạy thành công',
        'App hoạt động trong container',
        '`COPY requirements.txt` đặt trước `COPY . .`',
        '`.dockerignore` loại `.env`, `.git/`, `__pycache__/`',
        'Không có secret nào trong image',
        'README có phần Setup dùng Docker',
      ],
    },
    resources: [
      { title: 'Module7-Lecture-Slides — Containerisation-1.pdf', note: 'Slide môn học về containerisation' },
    ],
  },

  /* ===================== TUẦN 16 — Common Core capstone ===================== */
  {
    id: 'core-w16-l1',
    week: 16,
    icon: '🏗️',
    title: 'Capstone: thiết kế và dựng API có database',
    duration: 30,
    prerequisites: ['core-w15-l2'],
    skills: ['programming', 'sql'],
    outcomes: ['Dựng API CRUD nối database', 'Tách tầng rõ ràng'],
    theory: [
      {
        h: 'Ba tầng, mỗi tầng một việc',
        text:
          'Một API giữ được lâu dài luôn tách thành ba tầng. Mỗi tầng chỉ biết tầng ngay dưới nó.',
        code:
          'routes/     # nhận HTTP, kiểm tra input, trả status code\nservices/   # logic nghiệp vụ (không biết gì về HTTP)\nrepository/ # đọc/ghi database (không biết gì về nghiệp vụ)',
        codeLabel: 'Tách tầng',
        note: {
          kind: 'tip',
          text: 'Phép thử: nếu bạn muốn đổi từ API sang CLI, chỉ tầng `routes` phải viết lại. Nếu phải sửa cả `services` thì các tầng đang bị trộn.',
        },
      },
      {
        h: 'Định nghĩa "xong" cho capstone này',
        text:
          '• API có đủ 5 endpoint CRUD\n' +
          '• Dữ liệu lưu trong database thật, không phải biến trong bộ nhớ\n' +
          '• Input không hợp lệ trả `422`, không phải `500`\n' +
          '• Có test cho cả happy path và trường hợp lỗi\n' +
          '• Chạy được bằng `docker run`\n' +
          '• README tiếng Anh cho người lạ chạy được',
        note: {
          kind: 'warn',
          text: 'Lỗi `500` khi người dùng gửi dữ liệu sai nghĩa là code bạn thiếu validation. Đó là lỗi của bạn, không phải của họ.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'layer', meaning: 'tầng kiến trúc', example: 'Keep the database logic in one layer.' },
        { term: 'separation of concerns', meaning: 'tách biệt trách nhiệm', example: 'This improves separation of concerns.' },
        { term: 'happy path', meaning: 'luồng chạy đúng', example: 'Test the happy path first.' },
        { term: 'schema', meaning: 'cấu trúc bảng', example: 'The schema has three tables.' },
        { term: 'migration', meaning: 'thay đổi cấu trúc DB', example: 'Run the migration before starting.' },
      ],
      sentence: {
        en: 'The routes layer only handles HTTP, so the business logic can be tested on its own.',
        vi: 'Tầng routes chỉ xử lý HTTP, nên logic nghiệp vụ có thể được test riêng.',
      },
      workplaceTask:
        'Viết architecture note tiếng Anh 4–5 câu: các tầng, database schema, và một quyết định thiết kế bạn đã chọn kèm lý do.',
      taskHint: 'Mẫu: "The API has three layers: routes, services and repository. The schema has two tables, expense and category, linked by a foreign key. I chose SQLite because the app is single user and it needs no server."',
      minWords: 45,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Tầng `services` nên biết gì về HTTP?',
        options: [
          'Không gì cả — nó chỉ chứa logic nghiệp vụ',
          'Mọi status code',
          'Cả request và response',
          'Chỉ các header',
        ],
        answer: 0,
        explain: 'Tách tầng cho phép dùng lại logic ở CLI, job nền hay test mà không cần HTTP.',
        hint: ['Nếu sau này cần chạy logic đó từ dòng lệnh thì sao?'],
      },
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'API trả `500` khi người dùng gửi `amount: "abc"`. Vấn đề là gì?',
        options: [
          'Thiếu validation — phải trả 422 kèm thông báo rõ',
          'Database bị lỗi',
          'Đó là hành vi đúng',
          'Thiếu Docker',
        ],
        answer: 0,
        explain: '`500` nghĩa là code server sập. Dữ liệu vào sai phải bị chặn và trả `422`.',
        hint: ['5xx là lỗi của bên nào?'],
      },
      {
        type: 'mc',
        skill: 'sql',
        prompt: 'Vì sao dùng foreign key giữa `expense` và `category`?',
        options: [
          'Để đảm bảo mọi expense trỏ tới một category tồn tại',
          'Để query chạy nhanh hơn',
          'Để tiết kiệm dung lượng',
          'Vì SQL bắt buộc',
        ],
        answer: 0,
        explain: 'Foreign key là ràng buộc toàn vẹn: database tự chặn dữ liệu trỏ tới category không tồn tại.',
        hint: ['Ràng buộc này bảo vệ điều gì?'],
      },
      {
        type: 'order',
        skill: 'programming',
        prompt: 'Sắp xếp đường đi của một request POST.',
        lines: ['routes: nhận request, validate input', 'services: áp dụng logic nghiệp vụ', 'repository: ghi vào database', 'routes: trả 201 kèm dữ liệu'],
        answer: [0, 1, 2, 3],
        explain: 'Request đi từ ngoài vào trong, rồi kết quả đi ngược ra. Validation xảy ra sớm nhất có thể.',
        hint: ['Validate trước hay sau khi ghi database?'],
      },
    ],
    lab: {
      task:
        'Ship **Common Core capstone**: API CRUD cho expenses với SQLite, tách 3 tầng, validation trả 422, test happy path + error case, Dockerfile chạy được, README tiếng Anh, push GitHub.',
      why: '**Kết quả bắt buộc tuần 16.** Đây là project thứ hai trong portfolio và là cơ sở để chọn track ở tuần 17.',
      runner: 'local',
      evidenceType: 'url',
      evidencePrompt: 'Dán link GitHub repo của capstone',
      checklist: [
        'Đủ 5 endpoint CRUD, đúng quy ước REST',
        'Dữ liệu lưu trong SQLite, còn nguyên sau khi restart',
        'Input sai trả 422 kèm thông báo rõ, không trả 500',
        'Tách rõ routes / services / repository',
        'Có test cho cả happy path và error case',
        '`docker build` và `docker run` chạy được',
        'README tiếng Anh, người lạ chạy được theo hướng dẫn',
        'Không có secret trong repo',
        'Ít nhất 10 commit có message theo quy ước',
      ],
    },
    resources: [
      { title: 'Ch08 — Python with SQL Server 2022.pptx', note: 'Kết nối Python và SQL, tham khảo cho tầng repository' },
    ],
  },
];

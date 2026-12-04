/* ==========================================================================
   tracks.js — Giai đoạn B (tuần 17–24) và Giai đoạn C (tuần 25–32)

   MVP 1 cung cấp: metadata track, lộ trình từng tuần, và MỘT bài nhập môn
   đầy đủ cho mỗi track. Người học chọn một track chính nhưng vẫn xem được
   bài nhập môn của hai track còn lại (roadmap §1).
   Nội dung đầy đủ 24–32 lesson mỗi track thuộc MVP 2.
   ========================================================================== */

export const TRACKS = [
  {
    id: 'backend',
    name: 'Backend Engineer',
    icon: '⚙️',
    short: 'Backend',
    recommended: true,
    tagline: 'Hướng ưu tiên mặc định — dễ tạo portfolio và phù hợp nhiều internship.',
    stack: 'C#/.NET + SQL + Docker (Python dùng cho scripting)',
    why:
      'Dễ chứng minh năng lực nhất: một API có database, test và Docker là thứ nhà tuyển dụng đọc được ngay. ' +
      'Cũng khớp với kinh nghiệm C# bạn đã có.',
    roles: ['Backend Developer', 'Software Engineer', 'API Developer', 'Platform Engineer'],
  },
  {
    id: 'cyber',
    name: 'Cybersecurity / Security Engineering',
    icon: '🛡️',
    short: 'Cyber',
    tagline: 'Hiểu hệ thống để phòng thủ — Linux, network, web security, phân tích log.',
    stack: 'Linux + network + Python/Bash + secure coding',
    why:
      'Phù hợp nếu bạn thích hiểu hệ thống hoạt động thế nào và nó hỏng ở đâu. ' +
      'Kết hợp tốt với nền public health của bạn ở mảng bảo vệ dữ liệu y tế.',
    roles: ['Security Analyst', 'SOC Analyst', 'Security Engineer', 'AppSec Engineer'],
    ethics:
      'Chỉ dùng lab hợp pháp: máy ảo của bạn, container local, hoặc platform đã cấp quyền (TryHackMe). ' +
      'Không bao giờ thử nghiệm trên hệ thống không thuộc quyền bạn — kể cả để "học".',
  },
  {
    id: 'quant',
    name: 'Quantitative Developer',
    icon: '📈',
    short: 'Quant',
    tagline: 'Nhánh khó nhất — cần nền toán mạnh. Có diagnostic và Math Bridge bắt buộc.',
    stack: 'Python + NumPy/pandas + xác suất, thống kê, đại số tuyến tính',
    why:
      'Chọn nhánh này nếu bạn thật sự thích toán, không chỉ thích mức lương. ' +
      'Nếu diagnostic toán chưa đạt, app tự thêm Math Bridge 2–4 tuần trước khi mở bài nâng cao.',
    warning:
      'Đây là nhánh khó nhất trong ba nhánh và yêu cầu nền toán vững (đại số, xác suất, giải tích). ' +
      'Các vai trò gần Quant dễ tiếp cận hơn: data analyst, risk analyst, fintech backend, ' +
      'data engineer, quantitative software engineer — đều là điểm vào hợp lý.',
    roles: ['Data Analyst', 'Risk Analyst', 'Quantitative Software Engineer', 'Fintech Backend', 'Data Engineer'],
    gate: { skill: 'math', min: 55, bridgeWeeks: [17] },
  },
];

/* ---------- Giai đoạn B: lộ trình tuần 17–24 cho từng track ---------- */
export const TRACK_WEEKS = {
  backend: [
    { week: 17, title: 'C# fundamentals chuyển tiếp từ Python', deliverable: 'Console mini-app bằng C#' },
    { week: 18, title: 'ASP.NET Core, routing, dependency injection', deliverable: 'API có 4 endpoints' },
    { week: 19, title: 'Entity Framework, migrations, relational modelling', deliverable: 'PostgreSQL/SQL Server database' },
    { week: 20, title: 'Validation, error handling, logging', deliverable: 'API trả lỗi nhất quán và có structured logs' },
    { week: 21, title: 'Authentication, authorization, OWASP basics', deliverable: 'Login/JWT và role-based access' },
    { week: 22, title: 'Async, testing và API integration tests', deliverable: 'Test happy path, edge case, unauthorized' },
    { week: 23, title: 'Docker, CI/CD, cloud basics', deliverable: 'Build/test tự động trên GitHub Actions' },
    { week: 24, title: 'Backend capstone', deliverable: 'Job Tracker hoặc Room Measurement API production-style' },
  ],
  cyber: [
    { week: 17, title: 'Linux permissions, users, processes, services', deliverable: 'Hardening checklist cho Linux VM/container' },
    { week: 18, title: 'TCP/IP, DNS, HTTP, TLS', deliverable: 'Phân tích packet/HTTP trace và vẽ request flow' },
    { week: 19, title: 'Python/Bash automation', deliverable: 'Script phân tích log và cảnh báo IP bất thường' },
    { week: 20, title: 'Web security, OWASP Top 10', deliverable: 'Secure coding lab: input validation, injection, XSS' },
    { week: 21, title: 'Authentication, sessions, secrets', deliverable: 'Threat model cho login flow' },
    { week: 22, title: 'Logging, detection, incident response', deliverable: 'Mini SIEM dashboard hoặc detection rules' },
    { week: 23, title: 'Container/cloud security basics', deliverable: 'Scan image, giảm quyền, quản lý secrets' },
    { week: 24, title: 'Cyber capstone', deliverable: 'Secure API + threat model + security report' },
  ],
  quant: [
    { week: 17, title: 'Math Bridge: algebra, functions, percentage, log', deliverable: 'Bài code mô phỏng tăng trưởng và returns', bridge: true },
    { week: 18, title: 'NumPy, pandas, vectorisation', deliverable: 'Notebook phân tích dữ liệu giá' },
    { week: 19, title: 'Probability, random variables, expectation', deliverable: 'Monte Carlo simulation' },
    { week: 20, title: 'Statistics, distributions, confidence intervals', deliverable: 'Báo cáo thống kê và kiểm định đơn giản' },
    { week: 21, title: 'Linear algebra và regression', deliverable: 'Linear regression viết bằng NumPy' },
    { week: 22, title: 'Calculus, gradients, optimisation', deliverable: 'Gradient descent trực quan' },
    { week: 23, title: 'Time series và backtesting có phí', deliverable: 'Risk metrics + backtest có benchmark' },
    { week: 24, title: 'Quant capstone', deliverable: 'Strategy research notebook + report + tests' },
  ],
};

/* ---------- Giai đoạn C: Internship & Portfolio, tuần 25–32 ---------- */
export const PHASE_C = [
  { week: 25, title: 'Chọn một project chính', deliverable: 'Scope một trang, backlog 10–15 tickets' },
  { week: 26, title: 'Kiến trúc và implementation sprint 1', deliverable: 'Core feature chạy được' },
  { week: 27, title: 'Implementation sprint 2', deliverable: 'Database/API/security/data pipeline hoàn chỉnh' },
  { week: 28, title: 'Testing, performance, security review', deliverable: 'Test report và danh sách bug đã sửa' },
  { week: 29, title: 'Deployment và observability', deliverable: 'Demo online hoặc hướng dẫn chạy bằng Docker' },
  { week: 30, title: 'Technical English', deliverable: 'README, architecture note, 2-minute demo script' },
  { week: 31, title: 'CV, GitHub, behavioural interview', deliverable: 'CV bullets theo STAR, repo pinned, 5 câu trả lời' },
  { week: 32, title: 'Mock interview và application sprint', deliverable: '1 mock interview + 5 ứng tuyển phù hợp' },
];

/* ---------- Bài nhập môn: một bài đầy đủ cho mỗi track ---------- */
export const TRACK_INTROS = [
  {
    id: 'backend-w17-intro',
    track: 'backend',
    week: 17,
    icon: '⚙️',
    title: 'Nhập môn Backend: từ Python sang C#',
    duration: 20,
    prerequisites: ['core-w16-l1'],
    skills: ['programming'],
    intro: true,
    outcomes: ['Đọc được code C# cơ bản', 'Biết backend engineer làm gì hằng ngày'],
    theory: [
      {
        h: 'Backend engineer làm gì cả ngày',
        text:
          'Không phải viết thuật toán phức tạp. Phần lớn thời gian là:\n\n' +
          '• Nhận request, kiểm tra dữ liệu, trả response đúng status code\n' +
          '• Đọc/ghi database sao cho đúng và không chậm\n' +
          '• Xử lý trường hợp lỗi: mất mạng, dữ liệu xấu, gọi hai lần\n' +
          '• Viết test để lần sửa sau không làm hỏng cái đang chạy\n' +
          '• Đọc log để tìm ra chuyện gì đã xảy ra lúc 2 giờ sáng\n\n' +
          'Nếu bạn thích cảm giác "hệ thống này đáng tin cậy", đây là nhánh của bạn.',
      },
      {
        h: 'C# so với Python: cùng ý, khác hình',
        text:
          'Khác biệt lớn nhất: C# **khai báo kiểu tường minh** và kiểm tra lúc biên dịch. Bạn phải nói rõ kiểu, nhưng bù lại nhiều lỗi bị bắt trước khi chạy.',
        code:
          '# Python\ndef add(a, b):\n    return a + b\n\n// C#\nint Add(int a, int b)\n{\n    return a + b;\n}',
        codeLabel: 'Cùng một hàm',
        note: {
          kind: 'info',
          text: 'C# dùng `{}` thay cho thụt lề, bắt buộc `;` cuối câu lệnh, và viết `PascalCase` cho tên hàm. TypeError của Python thành lỗi biên dịch của C# — bạn biết sớm hơn.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'compile', meaning: 'biên dịch', example: 'The code does not compile yet.' },
        { term: 'strongly typed', meaning: 'kiểu chặt', example: 'C# is strongly typed.' },
        { term: 'dependency injection', meaning: 'tiêm phụ thuộc', example: 'Register the service for dependency injection.' },
        { term: 'middleware', meaning: 'lớp xử lý trung gian', example: 'Authentication runs as middleware.' },
        { term: 'endpoint', meaning: 'địa chỉ API', example: 'This endpoint returns a list of jobs.' },
      ],
      sentence: {
        en: 'C# is strongly typed, so many mistakes are caught at compile time instead of at runtime.',
        vi: 'C# có kiểu chặt, nên nhiều lỗi bị bắt lúc biên dịch thay vì lúc chạy.',
      },
      workplaceTask: 'Viết 1 câu tiếng Anh nói vì sao bạn chọn (hoặc chưa chọn) track Backend.',
      taskHint: 'Mẫu: "I chose the backend track because I already have some C# experience and an API with tests is easy to show in a portfolio."',
      minWords: 14,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Khác biệt lớn nhất giữa C# và Python?',
        options: [
          'C# khai báo kiểu tường minh và kiểm tra lúc biên dịch',
          'C# không có hàm',
          'Python không có vòng lặp',
          'C# không chạy được trên Linux',
        ],
        answer: 0,
        explain: 'Kiểu tường minh bắt nhiều lỗi trước khi chạy, đổi lại code dài hơn một chút.',
        hint: ['Cái nào bắt lỗi sớm hơn?'],
      },
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Việc nào backend engineer làm nhiều nhất?',
        options: [
          'Nhận request, xử lý dữ liệu, trả response đáng tin cậy',
          'Thiết kế logo',
          'Viết thuật toán mới',
          'Chỉnh màu giao diện',
        ],
        answer: 0,
        explain: 'Phần lớn công việc backend là làm cho dữ liệu đi đúng và hệ thống không hỏng.',
        hint: ['Backend ở phía nào của ứng dụng?'],
      },
      {
        type: 'bug',
        skill: 'programming',
        prompt: 'Code C# này thiếu gì?',
        code: ['int Add(int a, int b)', '{', '    return a + b', '}'],
        answer: 2,
        explain: 'C# bắt buộc dấu `;` cuối mỗi câu lệnh. Dòng 3 thiếu nó.',
        hint: ['Python không cần ký tự này, C# thì cần.'],
      },
      {
        type: 'match',
        skill: 'programming',
        prompt: 'Nối khái niệm Python với tương đương C#.',
        pairs: [
          { a: 'def', b: 'void / kiểu trả về' },
          { a: 'Thụt lề', b: 'Dấu {}' },
          { a: 'snake_case', b: 'PascalCase' },
          { a: 'TypeError lúc chạy', b: 'Lỗi lúc biên dịch' },
        ],
        explain: 'Khái niệm giống nhau, chỉ cách viết và thời điểm bắt lỗi khác.',
        hint: ['C# bắt lỗi kiểu ở thời điểm nào?'],
      },
    ],
    lab: {
      task: 'Cài .NET SDK, chạy `dotnet new console -o hello-cs`, sửa để in tên bạn, rồi `dotnet run`.',
      why: 'Chạy được "Hello" bằng C# là bước đầu của cả track Backend.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán kết quả `dotnet run`',
      checklist: [
        '`dotnet --version` trả ra số phiên bản',
        'Project console tạo được',
        '`dotnet run` in ra tên bạn',
        'Hiểu vai trò của file `.csproj`',
      ],
    },
    resources: [],
  },

  {
    id: 'cyber-w17-intro',
    track: 'cyber',
    week: 17,
    icon: '🛡️',
    title: 'Nhập môn Cyber: tư duy phòng thủ',
    duration: 20,
    prerequisites: ['core-w16-l1'],
    skills: ['linux'],
    intro: true,
    outcomes: ['Hiểu threat model là gì', 'Biết giới hạn pháp lý của lab'],
    theory: [
      {
        h: 'Security là tư duy, không phải bộ công cụ',
        text:
          'Người mới nghĩ security là học dùng tool. Thực tế là học đặt bốn câu hỏi, cho mọi hệ thống:\n\n' +
          '1. **Có gì đáng giá ở đây?** (dữ liệu, tiền, quyền truy cập)\n' +
          '2. **Ai có thể muốn nó?** (người ngoài, người trong, bot tự động)\n' +
          '3. **Họ vào bằng đường nào?** (form nhập, API, file upload, thư viện phụ thuộc)\n' +
          '4. **Nếu họ vào được thì sao?** (giới hạn thiệt hại, phát hiện, phục hồi)\n\n' +
          'Bốn câu này gọi là **threat model**. Làm được nó quan trọng hơn biết 20 công cụ.',
      },
      {
        h: 'Giới hạn pháp lý — đọc kỹ phần này',
        text:
          'Thử nghiệm bảo mật trên hệ thống không thuộc quyền bạn là **phạm pháp** ở Úc và gần như mọi nơi, kể cả khi bạn không gây hại và chỉ muốn học.\n\n' +
          'Lab hợp pháp của bạn:\n' +
          '• Máy ảo và container trên máy của bạn\n' +
          '• TryHackMe, Hack The Box — platform cố ý dựng để tấn công\n' +
          '• Hệ thống bạn có **văn bản** cho phép kiểm thử',
        note: {
          kind: 'bad',
          text: 'Quét port website trường, thử mật khẩu tài khoản người khác, hay "test thử" một API không phải của mình — đều có thể dẫn tới hậu quả pháp lý và kỷ luật. Không có ngoại lệ cho mục đích học tập.',
        },
      },
      {
        h: 'Phòng thủ nhiều lớp',
        text:
          'Không có một lớp bảo vệ nào hoàn hảo, nên hệ thống thật xếp nhiều lớp — nếu một lớp vỡ, lớp sau vẫn giữ.',
        code:
          'Input validation   → chặn dữ liệu xấu ngay cửa\nAuthentication     → bạn là ai?\nAuthorization      → bạn được làm gì?\nLeast privilege    → cho quyền tối thiểu\nLogging            → ghi lại chuyện gì đã xảy ra\nEncryption         → dữ liệu vô dụng nếu bị lấy',
        codeLabel: 'Defence in depth',
      },
    ],
    english: {
      vocabulary: [
        { term: 'threat model', meaning: 'mô hình nguy cơ', example: 'We wrote a threat model for the login flow.' },
        { term: 'attack surface', meaning: 'bề mặt tấn công', example: 'Reduce the attack surface.' },
        { term: 'least privilege', meaning: 'quyền tối thiểu', example: 'Apply the least privilege principle.' },
        { term: 'vulnerability', meaning: 'lỗ hổng', example: 'The library has a known vulnerability.' },
        { term: 'mitigate', meaning: 'giảm thiểu rủi ro', example: 'We mitigated the risk with input validation.' },
      ],
      sentence: {
        en: 'We reduced the attack surface and applied least privilege to the database user.',
        vi: 'Chúng tôi đã giảm bề mặt tấn công và áp dụng quyền tối thiểu cho user database.',
      },
      workplaceTask: 'Viết threat model 4 câu tiếng Anh cho expense tracker của bạn, theo 4 câu hỏi trong bài.',
      taskHint: 'Mẫu: "The valuable asset is the user expense data. The likely attacker is anyone with access to the shared machine. The entry point is the JSON file, which is not encrypted. If it leaks, spending history is exposed, so the file should be permission restricted."',
      minWords: 40,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'linux',
        prompt: 'Threat model trả lời câu hỏi nào?',
        options: [
          'Có gì đáng giá, ai muốn nó, vào bằng đường nào, hậu quả là gì',
          'Dùng công cụ nào để quét',
          'Mật khẩu nên dài bao nhiêu',
          'Firewall nào tốt nhất',
        ],
        answer: 0,
        explain: 'Threat model là bài tập suy nghĩ có cấu trúc, làm trước khi chọn bất kỳ công cụ nào.',
        hint: ['Nó là tư duy hay là công cụ?'],
      },
      {
        type: 'mc',
        skill: 'linux',
        prompt: 'Việc nào là lab HỢP PHÁP?',
        options: [
          'Dựng máy ảo trên máy của bạn và tấn công nó',
          'Quét port website trường',
          'Thử mật khẩu tài khoản bạn bè',
          'Test SQL injection trên một shop online bất kỳ',
        ],
        answer: 0,
        explain: 'Chỉ hệ thống của bạn hoặc platform cấp quyền. Ba lựa chọn còn lại đều có thể là phạm pháp.',
        hint: ['Bạn có quyền trên hệ thống nào?'],
      },
      {
        type: 'mc',
        skill: 'linux',
        prompt: 'Nguyên tắc "least privilege" nghĩa là gì?',
        options: [
          'Cho mỗi thành phần đúng quyền tối thiểu cần để làm việc',
          'Cho mọi user quyền admin để tiện',
          'Chặn hết mọi quyền',
          'Chỉ dùng mật khẩu ngắn',
        ],
        answer: 0,
        explain: 'Quyền càng ít, thiệt hại càng nhỏ khi một thành phần bị chiếm.',
        hint: ['Nếu một tài khoản bị chiếm, bạn muốn nó làm được nhiều hay ít?'],
      },
      {
        type: 'match',
        skill: 'linux',
        prompt: 'Nối lớp phòng thủ với việc nó làm.',
        pairs: [
          { a: 'Input validation', b: 'Chặn dữ liệu xấu ở cửa' },
          { a: 'Authentication', b: 'Xác định bạn là ai' },
          { a: 'Authorization', b: 'Quyết định bạn được làm gì' },
          { a: 'Logging', b: 'Ghi lại chuyện đã xảy ra' },
        ],
        explain: 'Authentication và authorization là hai việc khác nhau — nhớ cặp 401/403 ở tuần 13.',
        hint: ['Cái nào xảy ra trước: biết bạn là ai, hay quyết định bạn làm được gì?'],
      },
    ],
    lab: {
      task: 'Viết threat model một trang cho expense tracker: tài sản, kẻ tấn công, điểm vào, hậu quả, và 3 biện pháp giảm thiểu.',
      why: 'Threat model là deliverable xuất hiện ở mọi tuần của track Cyber.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán threat model của bạn',
      checklist: [
        'Nêu rõ tài sản đáng giá',
        'Liệt kê ít nhất 2 loại kẻ tấn công',
        'Liệt kê ít nhất 3 điểm vào',
        'Có 3 biện pháp giảm thiểu cụ thể',
        'Không nhắc tới việc thử nghiệm trên hệ thống không thuộc quyền bạn',
      ],
    },
    resources: [],
  },

  {
    id: 'quant-w17-intro',
    track: 'quant',
    week: 17,
    icon: '📈',
    title: 'Nhập môn Quant: trung thực về độ khó',
    duration: 20,
    prerequisites: ['core-w16-l1'],
    skills: ['math'],
    intro: true,
    outcomes: ['Biết Quant yêu cầu gì', 'Hiểu các vai trò gần Quant dễ tiếp cận hơn'],
    theory: [
      {
        h: 'Nói thẳng trước khi bạn chọn',
        text:
          'Đây là nhánh khó nhất trong ba nhánh. Không phải vì code khó hơn, mà vì **toán là yêu cầu thật**, không phải thứ trang trí.\n\n' +
          'Bạn sẽ cần dùng được: đại số, xác suất có điều kiện, phân phối, đại số tuyến tính, và đạo hàm. Không phải "biết tên" mà là **dùng để giải bài toán thật**.\n\n' +
          'Vai trò Quant thuần ở các quỹ lớn thường tuyển từ bậc PhD toán/lý. Nhưng đó không phải cánh cửa duy nhất.',
        note: {
          kind: 'warn',
          text: 'Nếu diagnostic toán của bạn dưới 55, app sẽ chèn **Math Bridge 2–4 tuần** trước khi mở các bài nâng cao. Đó không phải hình phạt — bỏ qua nền toán sẽ làm cả track vô nghĩa.',
        },
      },
      {
        h: 'Các vai trò gần Quant — điểm vào thực tế',
        text:
          'Những vai trò này dùng cùng bộ kỹ năng (Python, dữ liệu, thống kê) nhưng yêu cầu toán nhẹ hơn và tuyển nhiều hơn:\n\n' +
          '• **Data Analyst** — SQL, pandas, dashboard. Dễ vào nhất.\n' +
          '• **Risk Analyst** — thống kê áp dụng, báo cáo. Nhiều vị trí ở ngân hàng Úc.\n' +
          '• **Fintech Backend** — API cho sản phẩm tài chính. Dùng chung nền với track Backend.\n' +
          '• **Data Engineer** — pipeline dữ liệu. Nhu cầu cao.\n' +
          '• **Quantitative Software Engineer** — viết code cho quant dùng. Trọng tâm là kỹ thuật, không phải nghiên cứu.\n\n' +
          'Một lộ trình thực tế: vào bằng một trong những vai trò trên, rồi dịch dần sang quant nếu vẫn muốn.',
      },
      {
        h: 'Một phép tính để cảm nhận công việc',
        text:
          'Lãi suất kép là nền của mọi thứ trong tài chính. Nếu bạn thấy đoạn này thú vị thay vì mệt, đó là tín hiệu tốt.',
        code:
          'capital = 1000\nrate = 0.07\n\nfor year in range(1, 4):\n    capital = capital * (1 + rate)\n    print(year, round(capital, 2))\n\n# 1 1070.0 / 2 1144.9 / 3 1225.04',
        codeLabel: 'Tăng trưởng kép 3 năm',
        note: {
          kind: 'info',
          text: 'Công thức: `cuối = đầu × (1 + r)^n`. Lãi kép là lý do số tiền tăng theo đường cong, không theo đường thẳng.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'return', meaning: 'lợi suất', example: 'The annual return was seven percent.' },
        { term: 'volatility', meaning: 'độ biến động', example: 'High volatility means higher risk.' },
        { term: 'backtest', meaning: 'kiểm thử trên dữ liệu quá khứ', example: 'Backtest the strategy with fees.' },
        { term: 'distribution', meaning: 'phân phối', example: 'Assume a normal distribution.' },
        { term: 'benchmark', meaning: 'mốc so sánh', example: 'Compare the result against a benchmark.' },
      ],
      sentence: {
        en: 'The strategy beat the benchmark before fees, but not after fees were included.',
        vi: 'Chiến lược thắng mốc so sánh trước phí, nhưng không thắng sau khi tính phí.',
      },
      workplaceTask: 'Viết 2 câu tiếng Anh: bạn có muốn theo track Quant không, và vì sao (nói thật về nền toán của bạn).',
      taskHint: 'Mẫu: "I am interested in the quant track, but my probability is weak, so I will take the Math Bridge first. A data analyst role may be a more realistic entry point for my first internship."',
      minWords: 22,
    },
    math: {
      intuition:
        'Lãi kép nhân liên tiếp chứ không cộng. Sau n năm với lợi suất r: cuối = đầu × (1 + r)^n. Vì nhân liên tiếp nên tăng trưởng theo đường cong.',
      code: 'start, r, n = 1000, 0.07, 10\nprint(round(start * (1 + r) ** n, 2))   # 1967.15',
      check: '1000 với lợi suất 7%/năm, sau 10 năm xấp xỉ bao nhiêu?',
      checkOptions: ['1967', '1700', '7000', '1070'],
      checkAnswer: 0,
      checkExplain: '1000 × 1.07^10 ≈ 1967. Cộng đơn giản 7% × 10 năm chỉ cho 1700 — lãi kép cho thêm phần chênh.',
    },
    exercises: [
      {
        type: 'mc',
        skill: 'math',
        prompt: 'Vì sao track Quant được đánh dấu là khó nhất?',
        options: [
          'Vì toán là yêu cầu thật, cần dùng được chứ không chỉ biết tên',
          'Vì phải học nhiều ngôn ngữ lập trình',
          'Vì cần máy tính mạnh',
          'Vì nó dài hơn các track khác',
        ],
        answer: 0,
        explain: 'Code trong Quant không khó hơn, nhưng nền toán phải đủ để hiểu mình đang tính gì.',
        hint: ['Điều gì là yêu cầu bắt buộc ở đây mà không bắt buộc ở track khác?'],
      },
      {
        type: 'mc',
        skill: 'math',
        prompt: 'Vai trò nào DỄ tiếp cận nhất cho internship đầu tiên?',
        options: ['Data Analyst', 'Quant Researcher ở hedge fund', 'Portfolio Manager', 'Chief Risk Officer'],
        answer: 0,
        explain: 'Data Analyst dùng SQL và pandas — những thứ bạn đã học ở Common Core — và tuyển nhiều hơn hẳn.',
        hint: ['Cái nào gần với kỹ năng bạn đang có?'],
      },
      {
        type: 'out',
        skill: 'math',
        prompt: '1000 với lợi suất 10%, sau 2 năm là bao nhiêu?',
        code: 'capital = 1000\nfor year in range(2):\n    capital = capital * 1.10\nprint(round(capital, 2))',
        options: ['1210.0', '1200.0', '1100.0', '2000.0'],
        answer: 0,
        explain: '1000 × 1.1 = 1100, rồi 1100 × 1.1 = 1210. Năm thứ hai tính lãi trên cả phần lãi năm đầu.',
        hint: ['Năm thứ hai tính lãi trên bao nhiêu?'],
      },
      {
        type: 'mc',
        skill: 'math',
        prompt: 'Diagnostic toán của bạn đạt 40/100. App sẽ làm gì?',
        options: [
          'Chèn Math Bridge 2–4 tuần trước khi mở bài nâng cao',
          'Chặn hẳn track Quant',
          'Bỏ qua và cho học luôn',
          'Chuyển bạn sang track Backend',
        ],
        answer: 0,
        explain: 'Math Bridge xây nền trước. Bài nâng cao chỉ mở khi nền đã đủ (roadmap §18).',
        hint: ['Bridge nghĩa là cây cầu — nó dẫn tới đâu?'],
      },
    ],
    lab: {
      task:
        'Viết script Python mô phỏng tăng trưởng kép: nhận số tiền đầu, lợi suất, số năm; in bảng từng năm; so sánh với lãi đơn và in phần chênh lệch.',
      why: 'Nếu bạn thấy bài này thú vị, Quant có thể phù hợp. Nếu thấy mệt, các vai trò gần Quant là lựa chọn tốt hơn — và đó cũng là một câu trả lời đúng.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán bảng kết quả 10 năm và phần chênh lệch so với lãi đơn',
      checklist: [
        'Nhận 3 tham số từ input',
        'In bảng từng năm',
        'So sánh được lãi kép và lãi đơn',
        'Làm tròn 2 chữ số thập phân',
        'Đã tự trả lời: bài này thú vị hay mệt?',
      ],
    },
    resources: [
      { title: 'CHUONG_1_NMPTDL.pdf', note: 'Descriptive statistics — dùng ở tuần 20' },
      { title: 'CHUONG_2_NMPTDL phan 3.pdf', note: 'Regression và confidence intervals — tuần 20–21' },
    ],
  },
];

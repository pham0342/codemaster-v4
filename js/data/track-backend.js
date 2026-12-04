/* ==========================================================================
   track-backend.js — Giai đoạn B, track Backend, tuần 17–24 (22 bài)

   Nối tiếp 'backend-w17-intro' ở tracks.js. Chuỗi: C# → ASP.NET Core → EF Core
   → validation/logging → auth/JWT → async/testing → Docker/CI → capstone.
   Shape đúng CLAUDE.md §4. Không đụng engine — chỉ thêm data.
   ========================================================================== */

export const TRACK_BACKEND = [
  /* ================= Tuần 17 — C# fundamentals (tiếp intro) ================= */
  {
    id: 'backend-w17-l2',
    track: 'backend',
    week: 17,
    icon: '⚙️',
    title: 'Kiểu dữ liệu và control flow trong C#',
    duration: 22,
    prerequisites: ['backend-w17-intro'],
    skills: ['programming'],
    outcomes: ['Phân biệt value type và reference type', 'Viết được if/for/foreach bằng C#'],
    theory: [
      {
        h: 'Value type so với reference type',
        text:
          'int, bool, double là **value type**: gán cho biến khác thì C# sao ra một bản riêng. ' +
          'List<T>, string, object (kiểu class) là **reference type**: biến chỉ giữ địa chỉ tới dữ liệu, nên hai biến có thể trỏ cùng một vùng nhớ.\n\n' +
          'Lỗi rất phổ biến ở người mới C#: sửa qua biến này, biến kia "tự động đổi" — vì cả hai đang trỏ cùng một list.',
        code:
          'int a = 5;\nint b = a;\nb = 10;\n// a vẫn là 5\n\nvar list1 = new List<int> { 1, 2 };\nvar list2 = list1;\nlist2.Add(3);\n// list1 cũng có 3 — cùng trỏ một vùng nhớ',
        codeLabel: 'Value type vs reference type',
        note: {
          kind: 'info',
          text: 'Muốn copy thật của một list: dùng `new List<int>(list1)`, không gán trực tiếp.',
        },
      },
      {
        h: 'if / for / foreach',
        text:
          'Cú pháp cần `{}` quanh mỗi block, không dựa vào thụt lề như Python. `foreach` dùng cho lặp qua từng phần tử — gần giống `for x in list` của Python nhất.',
        code:
          'List<int> nums = new List<int> { 1, 2, 3, 4, 5 };\nint sum = 0;\nforeach (int n in nums)\n{\n    if (n % 2 == 0) sum += n;\n}\nConsole.WriteLine(sum); // 6',
        codeLabel: 'foreach + if',
      },
    ],
    english: {
      vocabulary: [
        { term: 'value type', meaning: 'kiểu giá trị', example: 'int is a value type.' },
        { term: 'reference type', meaning: 'kiểu tham chiếu', example: 'A list is a reference type.' },
        { term: 'mutable', meaning: 'có thể thay đổi', example: 'Lists are mutable in C#.' },
        { term: 'iterate', meaning: 'lặp qua', example: 'Use foreach to iterate over the list.' },
        { term: 'increment', meaning: 'tăng dần', example: 'The loop increments the counter each time.' },
      ],
      sentence: {
        en: 'A reference type variable stores a pointer to the object, not the object itself.',
        vi: 'Một biến kiểu tham chiếu giữ địa chỉ tới đối tượng, không giữ đối tượng đó.',
      },
      workplaceTask: 'Viết 1 câu tiếng Anh giải thích vì sao sửa list qua biến này lại ảnh hưởng biến kia.',
      taskHint: 'Mẫu: "Both variables point to the same list in memory, so changing one changes the other."',
      minWords: 14,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Biến nào dưới đây là reference type?',
        options: ['int', 'bool', 'List<int>', 'double'],
        answer: 2,
        explain: 'List<T> là class, nên là reference type. int/bool/double là value type.',
        hint: ['Cái nào là class, cái nào là kiểu số đơn giản?'],
      },
      {
        type: 'out',
        skill: 'programming',
        prompt: 'Đoạn code dưới in ra gì?',
        code: 'var list1 = new List<int> { 1, 2 };\nvar list2 = list1;\nlist2.Add(3);\nConsole.WriteLine(list1.Count);',
        options: ['3', '2', '1', 'Lỗi biên dịch'],
        answer: 0,
        explain: 'list2 trỏ cùng vùng nhớ với list1, nên Add vào list2 cũng làm list1.Count tăng lên 3.',
        hint: ['list1 và list2 có đang trỏ cùng một chỗ không?'],
      },
      {
        type: 'bug',
        skill: 'programming',
        prompt: 'Vòng lặp này không biên dịch được. Dòng nào sai?',
        code: ['int sum = 0', 'foreach (int n in nums)', '{', '    if n % 2 == 0 sum += n;', '}'],
        answer: 3,
        explain: 'C# bắt buộc `()` quanh điều kiện if và `{}` quanh block — viết `if (n % 2 == 0) { sum += n; }`.',
        hint: ['So điều kiện if với cú pháp C# chuẩn — thiếu ký tự gì?'],
      },
      {
        type: 'match',
        skill: 'programming',
        prompt: 'Nối khái niệm với mô tả đúng.',
        pairs: [
          { a: 'value type', b: 'gán là copy ra bản riêng' },
          { a: 'reference type', b: 'gán là trỏ chung vùng nhớ' },
          { a: 'foreach', b: 'lặp qua từng phần tử của list' },
          { a: 'if', b: 'rẽ nhánh theo điều kiện' },
        ],
        explain: 'Nhớ cặp value/reference — đây là nguồn bug phổ biến nhất của người mới C#.',
        hint: ['Cái nào liên quan tới copy, cái nào liên quan tới lặp?'],
      },
    ],
    lab: {
      task:
        'Viết console app C#: khai báo List<int> chứa 6 số tuỳ ý, dùng foreach + if để tính và in tổng các số chẵn.',
      why: 'Đây là building block nhỏ nhất của mọi API sau này: lặp qua dữ liệu và lọc theo điều kiện.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán code và kết quả `dotnet run`',
      checklist: [
        'Dùng List<int> và foreach',
        'Có điều kiện if lọc số chẵn',
        'In ra tổng đúng',
        'Biên dịch không lỗi',
      ],
    },
    resources: [],
  },

  {
    id: 'backend-w17-l3',
    track: 'backend',
    week: 17,
    icon: '⚙️',
    title: 'Class, object và OOP cơ bản trong C#',
    duration: 22,
    prerequisites: ['backend-w17-l2'],
    skills: ['programming'],
    outcomes: ['Viết được một class C# có property, constructor, method', 'Hiểu object là gì trong thực tế'],
    theory: [
      {
        h: 'Class là khuôn, object là thứ tạo ra từ khuôn',
        text:
          'Mọi API bạn viết sau này đều xoay quanh class: `Job`, `User`, `Order`. Class định nghĩa **property** (dữ liệu) và **method** (hành vi). `new` tạo ra một **object** — một bản cụ thể theo khuôn đó.',
        code:
          'public class Job\n{\n    public string Title { get; set; }\n    public bool IsDone { get; set; }\n\n    public void Complete()\n    {\n        IsDone = true;\n    }\n}\n\nvar job = new Job { Title = "Fix bug" };\njob.Complete();\nConsole.WriteLine(job.IsDone); // True',
        codeLabel: 'Class Job',
        note: {
          kind: 'info',
          text: '`{ get; set; }` gọi là auto-property — C# tự sinh getter/setter, bạn không cần viết tay như Java.',
        },
      },
      {
        h: 'Constructor: khởi tạo object đúng từ đầu',
        text:
          'Constructor chạy ngay khi `new` được gọi, dùng để bắt object không được tạo ra ở trạng thái thiếu dữ liệu.',
        code:
          'public class Job\n{\n    public string Title { get; set; }\n\n    public Job(string title)\n    {\n        Title = title;\n    }\n}\n\nvar job = new Job("Fix bug"); // bắt buộc truyền title',
        codeLabel: 'Constructor bắt buộc title',
      },
    ],
    english: {
      vocabulary: [
        { term: 'class', meaning: 'lớp / khuôn mẫu', example: 'Job is a class with two properties.' },
        { term: 'object', meaning: 'đối tượng', example: 'We created a new Job object.' },
        { term: 'property', meaning: 'thuộc tính', example: 'Title is a property of the Job class.' },
        { term: 'constructor', meaning: 'hàm khởi tạo', example: 'The constructor requires a title.' },
        { term: 'instance', meaning: 'thực thể/bản cụ thể', example: 'job is an instance of Job.' },
      ],
      sentence: {
        en: 'The constructor makes sure every Job instance is created with a title, never empty.',
        vi: 'Constructor đảm bảo mọi instance của Job được tạo ra với title, không bao giờ trống.',
      },
      workplaceTask: 'Viết 1 câu tiếng Anh mô tả một class bạn sẽ dùng cho project Room Measurement của bạn.',
      taskHint: 'Mẫu: "A Room class has a Name property and a GetArea method that returns width times length."',
      minWords: 14,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'programming',
        prompt: '`new Job("Fix bug")` làm gì?',
        options: [
          'Tạo một object mới và chạy constructor với tham số "Fix bug"',
          'Xoá class Job',
          'In ra chữ Job',
          'Tạo một file mới tên Job',
        ],
        answer: 0,
        explain: '`new` cấp vùng nhớ cho object và constructor chạy để khởi tạo property.',
        hint: ['`new` liên quan tới việc tạo ra cái gì?'],
      },
      {
        type: 'tf',
        skill: 'programming',
        prompt: 'Một class có thể tạo ra nhiều object khác nhau, mỗi object có dữ liệu riêng.',
        answer: true,
        explain: 'Đúng — class chỉ là khuôn; mỗi `new` tạo ra một object độc lập với property riêng.',
        hint: ['job1 và job2 có chia sẻ Title không?'],
      },
      {
        type: 'fill',
        skill: 'programming',
        prompt: 'Điền từ khoá đúng để tạo property tự sinh getter/setter.',
        template: 'public string Title { ___; set; }',
        blanks: [{ options: ['get', 'return', 'public', 'void'], answer: 0 }],
        explain: '`get; set;` là auto-property — C# tự lo phần lưu giá trị bên trong.',
        hint: ['Cặp đi với `set` thường là gì?'],
      },
      {
        type: 'bug',
        skill: 'programming',
        prompt: 'Class này không gọi `Complete()` được từ ngoài. Dòng nào sai?',
        code: ['public class Job', '{', '    public bool IsDone { get; set; }', '    private void Complete()', '    {', '        IsDone = true;', '    }', '}'],
        answer: 3,
        explain: '`private` chặn truy cập từ ngoài class. Cần đổi thành `public void Complete()`.',
        hint: ['Access modifier nào cho phép gọi từ ngoài class?'],
      },
    ],
    lab: {
      task:
        'Viết class `Room` với property `Name` (string), `Width`, `Length` (double) và method `GetArea()` trả về Width*Length. Tạo 2 object Room khác nhau và in diện tích mỗi cái.',
      why: 'Room là entity thật trong project WIL floor-plan của bạn — class này sẽ quay lại ở tuần 19 khi dùng EF Core.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán code class Room và kết quả in diện tích 2 phòng',
      checklist: [
        'Class Room có 3 property đúng kiểu',
        'Method GetArea() tính đúng',
        'Tạo được 2 object độc lập',
        'In ra 2 kết quả khác nhau',
      ],
    },
    resources: [],
  },

  /* ================= Tuần 18 — ASP.NET Core, routing, DI ================= */
  {
    id: 'backend-w18-l1',
    track: 'backend',
    week: 18,
    icon: '🌐',
    title: 'ASP.NET Core Web API: project và routing',
    duration: 25,
    prerequisites: ['backend-w17-l3'],
    skills: ['programming'],
    outcomes: ['Tạo được Web API project bằng dotnet CLI', 'Hiểu route map tới code như thế nào'],
    theory: [
      {
        h: 'Từ console app sang Web API',
        text:
          '`dotnet new webapi -o MyApi` tạo một project lắng nghe HTTP request thay vì chạy một lần rồi tắt. Mỗi **route** (ví dụ `/jobs`) được map tới một method C# gọi là **endpoint**.',
        code:
          '[ApiController]\n[Route("api/jobs")]\npublic class JobsController : ControllerBase\n{\n    [HttpGet]\n    public IActionResult GetAll()\n    {\n        return Ok(new[] { "Fix bug", "Write tests" });\n    }\n}',
        codeLabel: 'Controller tối giản',
        note: {
          kind: 'info',
          text: '`[HttpGet]` nối với method GET, `Ok(...)` trả HTTP 200 kèm dữ liệu JSON. Đây chính là endpoint bạn đã GET bằng Postman/curl ở tuần 13.',
        },
      },
      {
        h: 'Route parameter: lấy dữ liệu từ URL',
        text: 'Một route có thể nhận tham số trực tiếp từ đường dẫn, ví dụ `/api/jobs/5` để lấy job có id = 5.',
        code:
          '[HttpGet("{id}")]\npublic IActionResult GetById(int id)\n{\n    if (id <= 0) return NotFound();\n    return Ok(new { Id = id, Title = "Fix bug" });\n}',
        codeLabel: 'Route parameter {id}',
      },
    ],
    english: {
      vocabulary: [
        { term: 'route', meaning: 'đường dẫn API', example: 'The route /api/jobs returns all jobs.' },
        { term: 'endpoint', meaning: 'điểm cuối API', example: 'This controller has two endpoints.' },
        { term: 'controller', meaning: 'lớp xử lý request', example: 'JobsController handles job requests.' },
        { term: 'route parameter', meaning: 'tham số trong URL', example: 'id is a route parameter here.' },
        { term: 'payload', meaning: 'dữ liệu trong body request/response', example: 'The response payload is a JSON array.' },
      ],
      sentence: {
        en: 'The controller maps the GET /api/jobs route to a method that returns the job list.',
        vi: 'Controller map route GET /api/jobs tới một method trả về danh sách job.',
      },
      workplaceTask: 'Viết 1 câu tiếng Anh mô tả một route bạn muốn có cho Room Measurement API.',
      taskHint: 'Mẫu: "The route GET /api/rooms/{id} returns one room with its width and length."',
      minWords: 14,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'programming',
        prompt: '`[HttpGet("{id}")]` dùng để làm gì?',
        options: [
          'Map route có tham số id từ URL vào method',
          'Xoá record có id đó',
          'Chỉ chạy lúc khởi động app',
          'Chặn mọi request GET',
        ],
        answer: 0,
        explain: '`{id}` trong route template khớp với tham số `int id` của method.',
        hint: ['Dấu {} trong route template dùng để làm gì?'],
      },
      {
        type: 'out',
        skill: 'programming',
        prompt: 'Gọi GET /api/jobs/0 với controller ở phần theory, kết quả HTTP status là gì?',
        code: '[HttpGet("{id}")]\npublic IActionResult GetById(int id)\n{\n    if (id <= 0) return NotFound();\n    return Ok(new { Id = id });\n}',
        options: ['404', '200', '500', '400'],
        answer: 0,
        explain: 'id = 0 không > 0, nên nhánh `return NotFound()` chạy, trả về HTTP 404.',
        hint: ['Điều kiện if có đúng với id = 0 không?'],
      },
      {
        type: 'match',
        skill: 'programming',
        prompt: 'Nối attribute/method với HTTP status nó trả.',
        pairs: [
          { a: 'Ok(data)', b: '200' },
          { a: 'NotFound()', b: '404' },
          { a: 'BadRequest()', b: '400' },
          { a: 'NoContent()', b: '204' },
        ],
        explain: 'Đây là 4 status code dùng nhiều nhất trong Web API — nhớ cặp này trước khi học validation ở tuần 20.',
        hint: ['Status nào nghĩa là "không tìm thấy", status nào nghĩa là "thành công, không có nội dung trả về"?'],
      },
      {
        type: 'bug',
        skill: 'programming',
        prompt: 'Route này luôn trả 404 dù id hợp lệ. Dòng nào sai?',
        code: ['[Route("api/jobs")]', 'public class JobsController : ControllerBase', '{', '    [HttpGet("id")]', '    public IActionResult GetById(int id)', '    {', '        return Ok(new { Id = id });', '    }', '}'],
        answer: 3,
        explain: 'Route template thiếu `{}` quanh id — phải viết `[HttpGet("{id}")]` để C# hiểu đó là tham số, không phải chữ "id" cố định.',
        hint: ['So route template này với bản ở phần theory — thiếu ký tự gì quanh id?'],
      },
    ],
    lab: {
      task:
        'Chạy `dotnet new webapi -o JobsApi`, thêm JobsController với 2 endpoint: GET /api/jobs (trả list cứng) và GET /api/jobs/{id} (trả NotFound nếu id <= 0).',
      why: 'Đây là API thật đầu tiên bạn tự viết trong track Backend — nền cho mọi tuần sau.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán code controller và kết quả test cả 2 endpoint (dùng curl hoặc Postman)',
      checklist: [
        'Project webapi tạo thành công',
        'Endpoint GET /api/jobs trả 200 kèm list',
        'Endpoint GET /api/jobs/{id} trả NotFound khi id <= 0',
        'Test được cả hai endpoint, dán được kết quả',
      ],
    },
    resources: [],
  },

  {
    id: 'backend-w18-l2',
    track: 'backend',
    week: 18,
    icon: '🌐',
    title: 'Model binding và ActionResult',
    duration: 22,
    prerequisites: ['backend-w18-l1'],
    skills: ['programming'],
    outcomes: ['Nhận dữ liệu từ request body qua model binding', 'Dùng đúng loại ActionResult cho từng tình huống'],
    theory: [
      {
        h: 'Model binding: JSON request tự biến thành object C#',
        text:
          'Khi client POST một JSON body, ASP.NET Core tự **bind** nó vào một class C# bạn định nghĩa — bạn không cần parse JSON tay như fetch ở JavaScript.',
        code:
          'public class CreateJobRequest\n{\n    public string Title { get; set; }\n}\n\n[HttpPost]\npublic IActionResult Create([FromBody] CreateJobRequest req)\n{\n    return Created($"/api/jobs/1", new { Id = 1, Title = req.Title });\n}',
        codeLabel: 'POST với model binding',
        note: {
          kind: 'info',
          text: '`[FromBody]` nói rõ dữ liệu lấy từ JSON body. Tên property trong class phải khớp (không phân biệt hoa/thường) với key JSON.',
        },
      },
      {
        h: 'Chọn đúng ActionResult cho đúng tình huống',
        text:
          'GET thành công → `Ok()`. Tạo mới thành công → `Created()` hoặc `CreatedAtAction()`. Không tìm thấy → `NotFound()`. Dữ liệu vào sai → `BadRequest()`. Trả đúng loại giúp client (frontend, app khác) biết chuyện gì xảy ra mà không cần đọc message.',
      },
    ],
    english: {
      vocabulary: [
        { term: 'model binding', meaning: 'tự gán dữ liệu request vào object', example: 'ASP.NET Core handles model binding automatically.' },
        { term: 'request body', meaning: 'phần nội dung của request', example: 'The title comes from the request body.' },
        { term: 'serialize', meaning: 'chuyển object thành JSON', example: 'The response is serialized to JSON.' },
        { term: 'deserialize', meaning: 'chuyển JSON thành object', example: 'The body is deserialized into CreateJobRequest.' },
        { term: 'created', meaning: 'đã tạo (HTTP 201)', example: 'Return Created when a new job is saved.' },
      ],
      sentence: {
        en: 'Model binding deserializes the JSON request body directly into a CreateJobRequest object.',
        vi: 'Model binding deserialize JSON body thẳng vào object CreateJobRequest.',
      },
      workplaceTask: 'Viết 1 câu tiếng Anh giải thích vì sao bạn chọn Created() thay vì Ok() khi tạo mới một resource.',
      taskHint: 'Mẫu: "We return Created because the client needs to know a new resource was made, with status 201 instead of 200."',
      minWords: 16,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'programming',
        prompt: '`[FromBody]` dùng để làm gì?',
        options: [
          'Nói với ASP.NET Core lấy dữ liệu từ JSON body của request',
          'Lấy dữ liệu từ URL',
          'Lấy dữ liệu từ header',
          'Chặn request không có body',
        ],
        answer: 0,
        explain: 'FromBody chỉ rõ nguồn dữ liệu là request body — khác với FromRoute (URL) hay FromQuery (query string).',
        hint: ['Body khác URL và query string ở điểm nào?'],
      },
      {
        type: 'match',
        skill: 'programming',
        prompt: 'Nối tình huống với ActionResult đúng.',
        pairs: [
          { a: 'Tạo job mới thành công', b: 'Created()' },
          { a: 'Lấy job theo id không có', b: 'NotFound()' },
          { a: 'Title gửi lên bị trống', b: 'BadRequest()' },
          { a: 'Lấy list job thành công', b: 'Ok()' },
        ],
        explain: 'Chọn đúng status giúp client xử lý lỗi/thành công mà không cần đọc message tiếng Anh dài dòng.',
        hint: ['Status nào ứng với "vừa tạo xong"?'],
      },
      {
        type: 'bug',
        skill: 'programming',
        prompt: 'Endpoint này luôn nhận Title là null dù client gửi đúng JSON. Dòng nào sai?',
        code: ['public class CreateJobRequest', '{', '    public string title { get; set; }', '}', '', '[HttpPost]', 'public IActionResult Create(CreateJobRequest req)', '{', '    return Ok(req.title);', '}'],
        answer: 6,
        explain: 'Method thiếu `[FromBody]` — không có nó, ASP.NET Core có thể không bind đúng từ JSON body, đặc biệt khi có nhiều nguồn dữ liệu khả dĩ.',
        hint: ['Method nhận req từ đâu? Có attribute nào chỉ rõ chưa?'],
      },
      {
        type: 'tf',
        skill: 'programming',
        prompt: 'Tên property trong C# class và key trong JSON body phải viết hoa/thường giống hệt nhau.',
        answer: false,
        explain: 'Sai — model binding mặc định không phân biệt hoa thường, "title" và "Title" đều bind được.',
        hint: ['JSON thường viết camelCase, C# property thường viết PascalCase — chúng có khớp được không?'],
      },
    ],
    lab: {
      task:
        'Thêm endpoint POST /api/jobs vào JobsApi từ bài trước: nhận CreateJobRequest { Title }, trả về Created kèm object job giả có Id=1.',
      why: 'POST + model binding là cặp bạn sẽ dùng ở mọi API có tạo dữ liệu, kể cả Room Measurement API.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán code endpoint POST và kết quả test (status code + body trả về)',
      checklist: [
        'Có class CreateJobRequest',
        'Endpoint POST nhận [FromBody]',
        'Trả Created() kèm dữ liệu job',
        'Test bằng curl/Postman và dán được status 201',
      ],
    },
    resources: [],
  },

  {
    id: 'backend-w18-l3',
    track: 'backend',
    week: 18,
    icon: '🌐',
    title: 'Dependency Injection: vì sao và cách dùng',
    duration: 25,
    prerequisites: ['backend-w18-l2'],
    skills: ['programming'],
    outcomes: ['Giải thích được DI giải quyết vấn đề gì', 'Đăng ký và dùng được một service qua constructor injection'],
    theory: [
      {
        h: 'Vấn đề: controller tự tạo ra thứ nó cần',
        text:
          'Nếu controller tự `new EmailService()` bên trong, nó bị **gắn chặt (tight coupling)** với cách EmailService được tạo. Muốn đổi sang service khác, hoặc test giả (fake) service — rất khó, vì code tạo nằm rải rác khắp nơi.',
        code:
          '// Cách không dùng DI — khó test, khó đổi\npublic class JobsController : ControllerBase\n{\n    private readonly EmailService _email = new EmailService();\n}',
        codeLabel: 'Tight coupling',
        note: { kind: 'bad', text: 'Muốn test controller này mà không gửi email thật — không có cách nào, vì EmailService bị tạo cứng bên trong.' },
      },
      {
        h: 'DI: nhận thứ cần qua constructor',
        text:
          '**Dependency Injection** nghĩa là controller không tự tạo dependency — nó **nhận** qua constructor, và ASP.NET Core (gọi là **container**) lo việc tạo và đưa vào.',
        code:
          'public interface IEmailService { void Send(string to, string msg); }\npublic class EmailService : IEmailService { public void Send(string to, string msg) { /* gửi thật */ } }\n\npublic class JobsController : ControllerBase\n{\n    private readonly IEmailService _email;\n    public JobsController(IEmailService email) { _email = email; }\n}\n\n// Program.cs — đăng ký với container\nbuilder.Services.AddScoped<IEmailService, EmailService>();',
        codeLabel: 'Constructor injection',
        note: {
          kind: 'info',
          text: 'Giờ test có thể truyền một `FakeEmailService` giả vào constructor, không gửi email thật mà vẫn test được logic controller.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'dependency', meaning: 'thành phần phụ thuộc', example: 'IEmailService is a dependency of the controller.' },
        { term: 'dependency injection', meaning: 'tiêm phụ thuộc', example: 'ASP.NET Core supports dependency injection natively.' },
        { term: 'interface', meaning: 'giao diện/hợp đồng', example: 'IEmailService is an interface.' },
        { term: 'container', meaning: 'nơi quản lý tạo/đưa dependency', example: 'The DI container creates the service for you.' },
        { term: 'tight coupling', meaning: 'gắn chặt, khó đổi', example: 'Creating services with new causes tight coupling.' },
      ],
      sentence: {
        en: 'Instead of creating EmailService itself, the controller receives it through the constructor.',
        vi: 'Thay vì tự tạo EmailService, controller nhận nó qua constructor.',
      },
      workplaceTask: 'Viết 1 câu tiếng Anh giải thích vì sao DI giúp test dễ hơn.',
      taskHint: 'Mẫu: "Dependency injection lets tests pass in a fake service instead of the real one."',
      minWords: 14,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Vấn đề chính DI giải quyết là gì?',
        options: [
          'Giảm gắn chặt giữa class và cách dependency của nó được tạo ra',
          'Làm code chạy nhanh hơn',
          'Giảm số dòng code',
          'Tự động viết test',
        ],
        answer: 0,
        explain: 'DI tách "dùng gì" khỏi "tạo gì" — class chỉ cần biết interface, không cần biết cách tạo instance.',
        hint: ['Vấn đề của ví dụ `new EmailService()` bên trong class là gì?'],
      },
      {
        type: 'tf',
        skill: 'programming',
        prompt: 'Với DI, controller phải tự gọi `new` để tạo EmailService trước khi dùng.',
        answer: false,
        explain: 'Sai — DI container tự tạo và đưa instance vào qua constructor, controller không gọi `new`.',
        hint: ['Ai chịu trách nhiệm gọi `new` khi dùng DI?'],
      },
      {
        type: 'match',
        skill: 'programming',
        prompt: 'Nối thuật ngữ với vai trò của nó.',
        pairs: [
          { a: 'interface', b: 'hợp đồng, không có logic cụ thể' },
          { a: 'EmailService', b: 'lớp thực hiện logic thật' },
          { a: 'DI container', b: 'nơi quyết định tạo instance nào' },
          { a: 'constructor injection', b: 'nhận dependency qua constructor' },
        ],
        explain: 'Interface là hợp đồng, class implement nó mới có logic — container nối hai bên lại.',
        hint: ['Cái nào chỉ khai báo "có những gì", cái nào thật sự làm việc?'],
      },
      {
        type: 'bug',
        skill: 'programming',
        prompt: 'App báo lỗi "Unable to resolve service for type IEmailService" lúc chạy. Nguyên nhân khả năng cao nhất?',
        code: ['public class JobsController : ControllerBase', '{', '    public JobsController(IEmailService email) { _email = email; }', '}', '', '// Program.cs — quên dòng đăng ký service'],
        answer: 5,
        explain: 'Interface chưa được đăng ký với container (thiếu `builder.Services.AddScoped<IEmailService, EmailService>()`), nên container không biết tạo instance nào khi cần IEmailService.',
        hint: ['Container biết tạo instance nào cho interface nếu không ai nói cho nó biết?'],
      },
    ],
    lab: {
      task:
        'Tạo interface IGreeter với method `string Greet(string name)`, class Greeter implement nó, đăng ký trong Program.cs, rồi inject vào một controller/minimal endpoint và trả kết quả Greet.',
      why: 'DI là nền cho mọi service bạn viết sau này — EF DbContext, logging, auth đều đi qua DI container.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán code interface, class, dòng đăng ký, và kết quả gọi endpoint',
      checklist: [
        'Có interface và class implement nó',
        'Đăng ký đúng trong Program.cs',
        'Controller/endpoint nhận qua constructor, không gọi new',
        'Gọi thử và kết quả đúng',
      ],
    },
    resources: [],
  },

  /* ================= Tuần 19 — Entity Framework Core ================= */
  {
    id: 'backend-w19-l1',
    track: 'backend',
    week: 19,
    icon: '🗄️',
    title: 'Entity Framework Core: DbContext và entity',
    duration: 25,
    prerequisites: ['backend-w18-l3'],
    skills: ['sql', 'programming'],
    outcomes: ['Hiểu DbContext đại diện cho database như thế nào', 'Viết được query cơ bản qua EF Core'],
    theory: [
      {
        h: 'EF Core: viết C#, không viết SQL tay',
        text:
          '**Entity Framework Core** (EF Core) là một **ORM** (Object-Relational Mapper) — bạn làm việc với class C# (gọi là **entity**), EF Core tự sinh SQL phía dưới. Bạn vẫn cần hiểu SQL (đã học tuần 12) để đọc được SQL mà EF sinh ra khi có lỗi hoặc chậm.',
        code:
          'public class Room\n{\n    public int Id { get; set; }\n    public string Name { get; set; }\n    public double Width { get; set; }\n    public double Length { get; set; }\n}\n\npublic class AppDbContext : DbContext\n{\n    public DbSet<Room> Rooms { get; set; }\n    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }\n}',
        codeLabel: 'Entity + DbContext',
        note: {
          kind: 'info',
          text: '`DbSet<Room>` tương ứng với bảng `rooms` trong database. DbContext là "cổng vào" database — đăng ký nó qua DI giống service ở bài trước.',
        },
      },
      {
        h: 'Query cơ bản: LINQ thay cho SQL thủ công',
        text: 'EF Core cho viết query bằng LINQ (cú pháp C#), đọc gần giống câu hỏi tiếng Anh.',
        code:
          'var bigRooms = await _db.Rooms\n    .Where(r => r.Width * r.Length > 20)\n    .OrderByDescending(r => r.Width)\n    .ToListAsync();',
        codeLabel: 'LINQ query',
        note: { kind: 'info', text: '`Where` ~ SQL `WHERE`, `OrderByDescending` ~ `ORDER BY ... DESC`. `ToListAsync()` thật sự chạy query xuống database.' },
      },
    ],
    english: {
      vocabulary: [
        { term: 'ORM', meaning: 'bộ ánh xạ object-database', example: 'EF Core is an ORM for .NET.' },
        { term: 'entity', meaning: 'class đại diện cho một bảng', example: 'Room is an entity mapped to the rooms table.' },
        { term: 'DbContext', meaning: 'lớp đại diện cho kết nối database', example: 'AppDbContext exposes a DbSet of Room.' },
        { term: 'query', meaning: 'câu truy vấn dữ liệu', example: 'This LINQ query filters rooms by area.' },
        { term: 'lazy loading', meaning: 'tải dữ liệu liên quan khi cần', example: 'Be careful with lazy loading and performance.' },
      ],
      sentence: {
        en: 'EF Core translates this LINQ query into SQL and runs it against the database.',
        vi: 'EF Core dịch câu LINQ query này thành SQL và chạy nó trên database.',
      },
      workplaceTask: 'Viết 1 câu tiếng Anh mô tả một LINQ query bạn cần cho Room Measurement API.',
      taskHint: 'Mẫu: "This query returns all rooms where the area is greater than 20 square meters."',
      minWords: 14,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'sql',
        prompt: 'DbSet<Room> trong DbContext tương ứng với gì ở database?',
        options: ['Bảng rooms', 'Một cột', 'Một database riêng', 'Một file config'],
        answer: 0,
        explain: 'Mỗi DbSet<T> trong DbContext tương ứng với một bảng trong database.',
        hint: ['DbSet là tập hợp của entity nào, và entity đó map tới gì?'],
      },
      {
        type: 'match',
        skill: 'sql',
        prompt: 'Nối cú pháp LINQ với SQL tương ứng.',
        pairs: [
          { a: '.Where(...)', b: 'WHERE' },
          { a: '.OrderByDescending(...)', b: 'ORDER BY ... DESC' },
          { a: '.FirstOrDefault()', b: 'LIMIT 1' },
          { a: '.ToListAsync()', b: 'Chạy query thật xuống DB' },
        ],
        explain: 'LINQ chỉ là cách viết khác của cùng ý tưởng SQL mà bạn đã biết từ tuần 12.',
        hint: ['Cái nào lọc dữ liệu, cái nào sắp xếp?'],
      },
      {
        type: 'bug',
        skill: 'sql',
        prompt: 'Query này báo lỗi vì chưa chạy xuống database. Dòng nào thiếu?',
        code: ['var rooms = _db.Rooms', '    .Where(r => r.Width > 3)', '    .OrderBy(r => r.Name);', '', 'return Ok(rooms);'],
        answer: 2,
        explain: 'Thiếu `.ToListAsync()` (hoặc `.ToList()`) — LINQ query là "lazy", chỉ chạy thật khi được materialize bằng ToList/ToListAsync.',
        hint: ['Query LINQ có tự chạy ngay khi viết, hay cần một lệnh để "kích hoạt" nó?'],
      },
      {
        type: 'tf',
        skill: 'sql',
        prompt: 'EF Core giúp bạn không cần hiểu SQL nữa.',
        answer: false,
        explain: 'Sai — EF Core sinh SQL tự động, nhưng đọc được SQL đó (và tối ưu nó) vẫn cần kiến thức SQL đã học.',
        hint: ['Nếu query LINQ chạy chậm, bạn cần hiểu gì để biết lý do?'],
      },
    ],
    lab: {
      task:
        'Tạo entity Room (Id, Name, Width, Length) và AppDbContext với DbSet<Room>. Viết một LINQ query trả về các room có diện tích (Width*Length) lớn hơn 15, sắp xếp giảm dần theo diện tích.',
      why: 'Room entity này chính là database thật cho WIL project floor-plan của bạn — không phải bài tập giả định.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán code entity, DbContext, và LINQ query',
      checklist: [
        'Entity Room đủ 4 property',
        'DbContext có DbSet<Room>',
        'Query lọc đúng theo diện tích',
        'Có .ToListAsync() hoặc .ToList() để chạy query',
      ],
    },
    resources: [{ title: 'Tong_hop_8_chuong_Database.docx', note: 'Ôn lại quan hệ bảng trước khi học EF relationships' }],
  },

  {
    id: 'backend-w19-l2',
    track: 'backend',
    week: 19,
    icon: '🗄️',
    title: 'Migrations: thay đổi schema an toàn',
    duration: 22,
    prerequisites: ['backend-w19-l1'],
    skills: ['sql'],
    outcomes: ['Giải thích migration giải quyết vấn đề gì', 'Tạo và áp dụng được một migration'],
    theory: [
      {
        h: 'Vấn đề: schema thay đổi, database thật thì không tự đổi theo',
        text:
          'Bạn sửa class Room thêm property `Floor`. Class C# đã đổi, nhưng bảng `rooms` trong database thật **vẫn y như cũ** — không có cột Floor. Chạy app sẽ lỗi.',
        note: { kind: 'bad', text: 'Sửa code entity không tự động sửa database. Đây là lý do migration tồn tại.' },
      },
      {
        h: 'Migration: lịch sử thay đổi schema, chạy lại được',
        text:
          '**Migration** là một file C# tự sinh, ghi lại chính xác thay đổi cần làm (thêm cột, đổi kiểu...). Chạy migration áp dụng thay đổi đó lên database thật — và mọi máy khác chạy cùng migration sẽ có schema giống hệt nhau.',
        code:
          '# Tạo migration sau khi sửa entity\ndotnet ef migrations add AddFloorToRoom\n\n# Áp dụng migration vào database thật\ndotnet ef database update',
        codeLabel: 'Hai lệnh cốt lõi',
        note: {
          kind: 'info',
          text: 'Luôn review file migration vừa sinh ra trước khi chạy `database update` — đặc biệt khi xoá cột, vì dữ liệu trong đó sẽ mất.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'migration', meaning: 'tập thay đổi schema', example: 'Run the migration to add the new column.' },
        { term: 'schema', meaning: 'cấu trúc bảng/database', example: 'The schema now includes a Floor column.' },
        { term: 'apply', meaning: 'áp dụng (migration)', example: 'Apply the migration to update the database.' },
        { term: 'rollback', meaning: 'hoàn tác về trạng thái trước', example: 'You can roll back a migration if something breaks.' },
        { term: 'seed data', meaning: 'dữ liệu mẫu nạp sẵn', example: 'Seed data helps testing locally.' },
      ],
      sentence: {
        en: 'After adding the Floor property, we created a migration and applied it to update the database schema.',
        vi: 'Sau khi thêm property Floor, chúng tôi tạo migration và áp dụng nó để cập nhật schema database.',
      },
      workplaceTask: 'Viết 1 câu tiếng Anh giải thích vì sao bạn phải review file migration trước khi apply, nhất là khi xoá cột.',
      taskHint: 'Mẫu: "We review the migration file before applying it because dropping a column deletes existing data permanently."',
      minWords: 16,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'sql',
        prompt: 'Vì sao cần migration khi đã sửa entity class?',
        options: [
          'Vì database thật không tự đổi theo khi class C# thay đổi',
          'Vì migration làm code chạy nhanh hơn',
          'Vì EF Core yêu cầu bắt buộc, không có lý do kỹ thuật',
          'Vì migration thay cho unit test',
        ],
        answer: 0,
        explain: 'Entity class chỉ là mô tả phía C#. Database thật cần một bước riêng để đồng bộ theo — đó là migration.',
        hint: ['Sửa code C# có tự động đổi cấu trúc bảng thật trong database không?'],
      },
      {
        type: 'order',
        skill: 'sql',
        prompt: 'Sắp đúng thứ tự các bước khi thêm property Floor vào entity Room.',
        lines: [
          'Sửa class Room, thêm property Floor',
          'Chạy dotnet ef migrations add AddFloorToRoom',
          'Review file migration vừa sinh ra',
          'Chạy dotnet ef database update',
        ],
        explain: 'Luôn sửa code trước, sinh migration, review kỹ, rồi mới apply vào database thật.',
        hint: ['Cần sửa gì trước khi EF biết là có gì để tạo migration?'],
      },
      {
        type: 'tf',
        skill: 'sql',
        prompt: 'Nếu migration xoá một cột, dữ liệu trong cột đó sẽ mất khi apply.',
        answer: true,
        explain: 'Đúng — xoá cột là thay đổi phá hủy (destructive). Luôn backup hoặc review kỹ trước khi apply migration có DropColumn.',
        hint: ['Cột bị xoá thì dữ liệu trong nó còn ở đâu không?'],
      },
      {
        type: 'bug',
        skill: 'sql',
        prompt: 'Lệnh nào trong chuỗi này KHÔNG áp dụng được thay đổi lên database thật?',
        code: ['dotnet ef migrations add AddFloorToRoom', '// chỉ tạo file migration — database thật chưa đổi gì'],
        answer: 1,
        explain: '`migrations add` chỉ tạo file migration (kế hoạch thay đổi). Phải chạy thêm `dotnet ef database update` để thật sự áp dụng.',
        hint: ['"add" migration và "update" database — hai lệnh này có cùng tác dụng không?'],
      },
    ],
    lab: {
      task:
        'Từ entity Room ở bài trước, thêm property `Floor` (int), tạo migration `AddFloorToRoom`, review file migration sinh ra, rồi chạy `dotnet ef database update`.',
      why: 'Thay đổi schema an toàn là kỹ năng tránh được một trong những sự cố production phổ biến nhất: mất dữ liệu vì migration ẩu.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán nội dung file migration và kết quả chạy database update',
      checklist: [
        'Thêm đúng property Floor vào entity',
        'Migration tạo thành công',
        'Đã đọc và hiểu nội dung file migration',
        'database update chạy không lỗi',
      ],
    },
    resources: [],
  },

  {
    id: 'backend-w19-l3',
    track: 'backend',
    week: 19,
    icon: '🗄️',
    title: 'Quan hệ 1-N và N-N trong EF Core',
    duration: 25,
    prerequisites: ['backend-w19-l2'],
    skills: ['sql'],
    outcomes: ['Mô hình được quan hệ 1-N bằng entity + navigation property', 'Hiểu bảng join dùng cho N-N ở đâu'],
    theory: [
      {
        h: 'Quan hệ 1-N: một Floor có nhiều Room',
        text:
          'Giống foreign key trong SQL thuần (tuần 12), nhưng EF Core thêm **navigation property** — bạn truy cập entity liên quan trực tiếp bằng C#, không cần viết JOIN tay.',
        code:
          'public class Floor\n{\n    public int Id { get; set; }\n    public string Label { get; set; }\n    public List<Room> Rooms { get; set; } = new();\n}\n\npublic class Room\n{\n    public int Id { get; set; }\n    public string Name { get; set; }\n    public int FloorId { get; set; }   // foreign key\n    public Floor Floor { get; set; }   // navigation property\n}',
        codeLabel: '1 Floor — nhiều Room',
        note: {
          kind: 'info',
          text: '`FloorId` là cột FK thật trong database. `Floor` (navigation property) không phải cột — EF Core dùng nó để tự JOIN khi bạn `.Include(r => r.Floor)`.',
        },
      },
      {
        h: 'Quan hệ N-N: cần một bảng join',
        text:
          'Một Job có thể gắn nhiều Tag, một Tag gắn nhiều Job — không thể lưu bằng một FK đơn. Cần bảng trung gian (join table) giữ hai FK.',
        code:
          'public class Job { public int Id { get; set; } public List<Tag> Tags { get; set; } = new(); }\npublic class Tag { public int Id { get; set; } public List<Job> Jobs { get; set; } = new(); }\n// EF Core tự tạo bảng join JobTag(JobId, TagId) phía dưới',
        codeLabel: 'N-N tự động qua EF Core',
      },
    ],
    english: {
      vocabulary: [
        { term: 'foreign key', meaning: 'khoá ngoại', example: 'FloorId is a foreign key in the rooms table.' },
        { term: 'navigation property', meaning: 'thuộc tính dẫn tới entity liên quan', example: 'Room.Floor is a navigation property.' },
        { term: 'one-to-many', meaning: 'quan hệ một-nhiều', example: 'One Floor has many Rooms — a one-to-many relationship.' },
        { term: 'many-to-many', meaning: 'quan hệ nhiều-nhiều', example: 'Jobs and Tags have a many-to-many relationship.' },
        { term: 'include', meaning: 'tải kèm entity liên quan', example: 'Use Include to load the related Floor.' },
      ],
      sentence: {
        en: 'A Room has a navigation property to its Floor, which EF Core loads using Include.',
        vi: 'Room có navigation property tới Floor, EF Core tải nó bằng Include.',
      },
      workplaceTask: 'Viết 1 câu tiếng Anh mô tả một quan hệ 1-N thật trong project floor-plan của bạn.',
      taskHint: 'Mẫu: "One Floor has many Rooms, so Room has a foreign key pointing back to Floor."',
      minWords: 14,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'sql',
        prompt: 'Trong quan hệ 1-N giữa Floor và Room, FK nằm ở bảng nào?',
        options: ['Rooms (bên "nhiều")', 'Floors (bên "một")', 'Cả hai bảng', 'Một bảng thứ ba riêng'],
        answer: 0,
        explain: 'FK luôn nằm ở bên "nhiều" — mỗi Room trỏ về đúng một Floor qua FloorId.',
        hint: ['Mỗi Room thuộc về bao nhiêu Floor? Mỗi Floor có bao nhiêu Room?'],
      },
      {
        type: 'tf',
        skill: 'sql',
        prompt: 'Quan hệ N-N cần một bảng trung gian (join table) để lưu cặp liên kết.',
        answer: true,
        explain: 'Đúng — một FK đơn không thể biểu diễn "nhiều-nhiều", cần bảng join giữ FK của cả hai bên.',
        hint: ['Một cột FK đơn có lưu được nhiều liên kết cùng lúc không?'],
      },
      {
        type: 'match',
        skill: 'sql',
        prompt: 'Nối thuật ngữ với vai trò của nó trong quan hệ 1-N.',
        pairs: [
          { a: 'FloorId', b: 'cột FK thật trong database' },
          { a: 'Floor (trên Room)', b: 'navigation property, không phải cột' },
          { a: '.Include(r => r.Floor)', b: 'yêu cầu EF tải kèm entity liên quan' },
          { a: 'Rooms (trên Floor)', b: 'danh sách các Room thuộc Floor này' },
        ],
        explain: 'FK là cột thật; navigation property là tiện ích C# dùng FK đó để tự JOIN.',
        hint: ['Cái nào tồn tại trong database, cái nào chỉ tồn tại trong code C#?'],
      },
      {
        type: 'bug',
        skill: 'sql',
        prompt: 'Code này luôn trả về Floor = null khi lấy Room, dù dữ liệu FK đúng. Dòng nào thiếu?',
        code: ['var room = await _db.Rooms', '    .Where(r => r.Id == id)', '    .FirstOrDefaultAsync();', '', 'return Ok(room.Floor.Label);'],
        answer: 2,
        explain: 'Thiếu `.Include(r => r.Floor)` trước khi materialize — mặc định EF Core không tự tải navigation property, phải yêu cầu rõ.',
        hint: ['EF Core có tự tải entity liên quan nếu bạn không nói rõ không?'],
      },
    ],
    lab: {
      task:
        'Thêm entity Floor (Id, Label) với quan hệ 1-N tới Room (thêm FloorId + navigation property Floor). Viết query lấy một Room kèm Floor của nó bằng .Include().',
      why: 'Đúng mô hình quan hệ 1-N là nền để Room Measurement API tổ chức dữ liệu theo tầng/khu vực thật.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán entity Floor, Room đã sửa, và query dùng Include()',
      checklist: [
        'Floor và Room có FK + navigation property đúng chiều',
        'Migration cho quan hệ mới đã tạo',
        'Query dùng .Include() tải được Floor',
        'Giải thích được vì sao thiếu Include sẽ trả null',
      ],
    },
    resources: [],
  },

  /* ================= Tuần 20 — Validation, error handling, logging ================= */
  {
    id: 'backend-w20-l1',
    track: 'backend',
    week: 20,
    icon: '🧯',
    title: 'Validation dữ liệu vào: DataAnnotations và ModelState',
    duration: 22,
    prerequisites: ['backend-w19-l3'],
    skills: ['programming'],
    outcomes: ['Dùng DataAnnotations để khai báo rule validation', 'Trả lỗi 400 có cấu trúc rõ ràng khi dữ liệu sai'],
    theory: [
      {
        h: 'Không bao giờ tin dữ liệu từ client',
        text:
          'Client có thể gửi Title trống, Width âm, hoặc thiếu field. **Validation** chặn dữ liệu xấu trước khi nó chạm tới business logic hoặc database.',
        code:
          'public class CreateRoomRequest\n{\n    [Required]\n    [MaxLength(50)]\n    public string Name { get; set; }\n\n    [Range(0.1, 1000)]\n    public double Width { get; set; }\n}',
        codeLabel: 'DataAnnotations trên request model',
        note: { kind: 'info', text: '`[Required]`, `[MaxLength]`, `[Range]` là attribute gắn rule ngay trên property — không cần viết if thủ công cho từng rule.' },
      },
      {
        h: 'ModelState: kiểm tra và trả lỗi nhất quán',
        text:
          'ASP.NET Core tự validate theo DataAnnotations trước khi vào method; `ModelState.IsValid` cho biết có lỗi hay không.',
        code:
          '[HttpPost]\npublic IActionResult Create(CreateRoomRequest req)\n{\n    if (!ModelState.IsValid)\n        return BadRequest(ModelState);\n\n    return Created("/api/rooms/1", req);\n}',
        codeLabel: 'Kiểm tra ModelState',
      },
    ],
    english: {
      vocabulary: [
        { term: 'validation', meaning: 'kiểm tra dữ liệu hợp lệ', example: 'Validation rejects an empty title.' },
        { term: 'DataAnnotations', meaning: 'attribute khai báo rule validation', example: 'Required is a DataAnnotation.' },
        { term: 'ModelState', meaning: 'trạng thái kết quả validation', example: 'Check ModelState.IsValid before saving.' },
        { term: 'malformed', meaning: 'sai định dạng', example: 'A malformed request should return 400.' },
        { term: 'constraint', meaning: 'điều kiện ràng buộc', example: 'Width has a range constraint.' },
      ],
      sentence: {
        en: 'If ModelState is not valid, the API returns 400 Bad Request instead of processing malformed data.',
        vi: 'Nếu ModelState không hợp lệ, API trả 400 Bad Request thay vì xử lý dữ liệu sai định dạng.',
      },
      workplaceTask: 'Viết 1 câu tiếng Anh mô tả một rule validation bạn cần cho Room (ví dụ Width phải dương).',
      taskHint: 'Mẫu: "Width must be a positive number, so we add a Range constraint from 0.1 to 1000."',
      minWords: 14,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Vì sao không nên tin dữ liệu client gửi lên?',
        options: [
          'Vì client có thể gửi dữ liệu thiếu, sai định dạng, hoặc cố ý phá hệ thống',
          'Vì client luôn chậm',
          'Vì JSON không đáng tin bằng XML',
          'Vì HTTP không có cách gửi dữ liệu đúng',
        ],
        answer: 0,
        explain: 'Validation là lớp phòng thủ đầu tiên — không có gì đảm bảo client luôn gửi dữ liệu đúng và lành tính.',
        hint: ['Ai kiểm soát được những gì client gửi lên server?'],
      },
      {
        type: 'fill',
        skill: 'programming',
        prompt: 'Điền attribute đúng để bắt Name không được để trống.',
        template: '[___]\npublic string Name { get; set; }',
        blanks: [{ options: ['Required', 'Range', 'MaxLength', 'Optional'], answer: 0 }],
        explain: '`[Required]` là attribute bắt field không được null/trống.',
        hint: ['Attribute nào có nghĩa là "bắt buộc"?'],
      },
      {
        type: 'bug',
        skill: 'programming',
        prompt: 'Endpoint này lưu cả dữ liệu không hợp lệ vào database. Dòng nào thiếu?',
        code: ['[HttpPost]', 'public IActionResult Create(CreateRoomRequest req)', '{', '    _db.Rooms.Add(new Room { Name = req.Name });', '    _db.SaveChanges();', '    return Created("/api/rooms/1", req);', '}'],
        answer: 2,
        explain: 'Thiếu kiểm tra `if (!ModelState.IsValid) return BadRequest(ModelState);` trước khi lưu — DataAnnotations chỉ có tác dụng nếu bạn kiểm tra ModelState.',
        hint: ['DataAnnotations tự chặn request, hay bạn cần code kiểm tra kết quả của nó?'],
      },
      {
        type: 'tf',
        skill: 'programming',
        prompt: 'Chỉ cần gắn [Required] lên property là đủ, không cần kiểm tra ModelState trong method.',
        answer: false,
        explain: 'Sai — DataAnnotations chỉ khai báo rule. Phải kiểm tra `ModelState.IsValid` (hoặc dùng [ApiController] để tự trả 400) mới thực sự chặn request.',
        hint: ['Rule khai báo bằng attribute có tự chặn code chạy tiếp không, nếu không ai kiểm tra kết quả?'],
      },
    ],
    lab: {
      task:
        'Thêm DataAnnotations cho CreateRoomRequest: Name [Required][MaxLength(50)], Width và Length [Range(0.1, 1000)]. Trong endpoint POST, kiểm tra ModelState và trả BadRequest khi không hợp lệ.',
      why: 'Validation chặt là thứ phân biệt API "chạy demo được" với API đủ tin cậy để dùng thật.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán code request model có DataAnnotations và kết quả test với dữ liệu sai (Width = -5 chẳng hạn)',
      checklist: [
        'DataAnnotations đủ cho cả 3 field',
        'Endpoint kiểm tra ModelState.IsValid',
        'Test với dữ liệu sai trả đúng 400',
        'Test với dữ liệu đúng vẫn chạy được',
      ],
    },
    resources: [],
  },

  {
    id: 'backend-w20-l2',
    track: 'backend',
    week: 20,
    icon: '🧯',
    title: 'Global exception handling middleware',
    duration: 22,
    prerequisites: ['backend-w20-l1'],
    skills: ['programming'],
    outcomes: ['Hiểu middleware là gì và chạy ở đâu trong request pipeline', 'Viết được một exception handler toàn cục trả lỗi nhất quán'],
    theory: [
      {
        h: 'Không try/catch lặp lại ở mọi controller',
        text:
          'Nếu mỗi controller tự try/catch riêng, format lỗi sẽ không nhất quán và dễ quên. **Middleware** chạy cho **mọi** request, nên là chỗ lý tưởng để bắt exception một lần, cho toàn bộ app.',
        note: { kind: 'bad', text: 'try/catch rải khắp 20 controller khác nhau = 20 chỗ dễ quên, dễ format lỗi khác nhau.' },
      },
      {
        h: 'Middleware: lớp chạy trước/sau mọi request',
        text:
          'Request đi qua một chuỗi middleware trước khi tới controller, và lại đi qua khi trả response. Exception từ bất cứ đâu trong chuỗi đều có thể bị bắt ở một middleware đặt sớm.',
        code:
          'app.Use(async (context, next) =>\n{\n    try\n    {\n        await next();\n    }\n    catch (Exception ex)\n    {\n        context.Response.StatusCode = 500;\n        await context.Response.WriteAsJsonAsync(new { error = "Có lỗi xảy ra, đã ghi log." });\n    }\n});',
        codeLabel: 'Middleware bắt exception toàn cục',
        note: {
          kind: 'info',
          text: '`await next()` gọi middleware/controller tiếp theo trong chuỗi. Đặt middleware này **sớm nhất** trong Program.cs để nó bao trùm mọi thứ phía sau.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'middleware', meaning: 'lớp xử lý trung gian', example: 'Exception handling runs as middleware.' },
        { term: 'pipeline', meaning: 'chuỗi xử lý request', example: 'Every request flows through the pipeline.' },
        { term: 'unhandled exception', meaning: 'lỗi không được bắt', example: 'An unhandled exception crashes the request.' },
        { term: 'consistent', meaning: 'nhất quán', example: 'All error responses should be consistent.' },
        { term: 'stack trace', meaning: 'dấu vết gọi hàm khi lỗi', example: 'Never expose the stack trace to the client.' },
      ],
      sentence: {
        en: 'A global exception handler keeps error responses consistent without repeating try/catch in every controller.',
        vi: 'Một exception handler toàn cục giữ response lỗi nhất quán mà không cần lặp try/catch ở mọi controller.',
      },
      workplaceTask: 'Viết 1 câu tiếng Anh giải thích vì sao không nên trả stack trace thật cho client.',
      taskHint: 'Mẫu: "We never return the real stack trace to the client because it can leak internal details an attacker could use."',
      minWords: 16,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Vì sao xử lý exception bằng middleware tốt hơn try/catch ở từng controller?',
        options: [
          'Xử lý một lần, nhất quán cho mọi request, không cần lặp lại ở từng nơi',
          'Middleware chạy nhanh hơn try/catch',
          'Middleware không cần hiểu exception là gì',
          'Vì ASP.NET Core bắt buộc phải dùng middleware',
        ],
        answer: 0,
        explain: 'Một chỗ xử lý tập trung giảm nguy cơ quên, và đảm bảo format response lỗi giống nhau ở mọi endpoint.',
        hint: ['20 chỗ try/catch khác nhau có dễ đồng bộ format lỗi không?'],
      },
      {
        type: 'tf',
        skill: 'programming',
        prompt: 'Client nên nhận được stack trace đầy đủ để dễ debug.',
        answer: false,
        explain: 'Sai — stack trace lộ chi tiết nội bộ (tên file, cấu trúc code) mà kẻ xấu có thể lợi dụng. Chỉ ghi log phía server, trả client một message chung.',
        hint: ['Stack trace có chứa thông tin nội bộ nào có thể bị lợi dụng?'],
      },
      {
        type: 'order',
        skill: 'programming',
        prompt: 'Sắp đúng thứ tự xảy ra khi một exception bị ném trong controller, với middleware đặt sớm trong pipeline.',
        lines: [
          'Request tới, đi vào middleware',
          'Middleware gọi await next(), chuyển cho controller',
          'Controller ném exception',
          'catch trong middleware bắt exception và trả response lỗi',
        ],
        explain: 'Middleware "bọc" quanh phần còn lại của pipeline — vì vậy catch của nó bắt được exception từ bất cứ đâu phía sau.',
        hint: ['await next() nằm trong try — nếu phía sau nó lỗi, điều gì xảy ra?'],
      },
      {
        type: 'bug',
        skill: 'programming',
        prompt: 'Middleware exception handling này không bắt được lỗi từ controller. Dòng nào sai thứ tự?',
        code: ['app.MapControllers();', '', 'app.Use(async (context, next) =>', '{', '    try { await next(); }', '    catch (Exception ex) { /* ... */ }', '});'],
        answer: 0,
        explain: '`app.MapControllers()` được đăng ký TRƯỚC middleware exception handling — middleware phải nằm trước (sớm hơn) trong Program.cs để bọc được phần xử lý controller phía sau.',
        hint: ['Middleware có bắt được exception từ phần pipeline đã chạy TRƯỚC nó không?'],
      },
    ],
    lab: {
      task:
        'Thêm middleware bắt exception toàn cục vào JobsApi: đặt sớm trong Program.cs, trả JSON { error: "..." } với status 500 khi có exception, và thêm một endpoint test ném exception cố ý để kiểm tra.',
      why: 'Một production API không bao giờ để lỗi 500 trả về HTML mặc định hoặc stack trace thô cho client.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán code middleware và kết quả test endpoint ném exception',
      checklist: [
        'Middleware đặt trước MapControllers trong Program.cs',
        'Bắt được exception và trả status 500',
        'Response không chứa stack trace thật',
        'Test với endpoint ném lỗi cố ý, xác nhận hoạt động',
      ],
    },
    resources: [],
  },

  {
    id: 'backend-w20-l3',
    track: 'backend',
    week: 20,
    icon: '🧯',
    title: 'Structured logging với ILogger',
    duration: 20,
    prerequisites: ['backend-w20-l2'],
    skills: ['programming'],
    outcomes: ['Dùng ILogger thay cho Console.WriteLine', 'Viết log structured có thể tìm kiếm được'],
    theory: [
      {
        h: 'Console.WriteLine không phải logging',
        text:
          '`Console.WriteLine` chỉ in ra console đang chạy — mất ngay khi app restart, không phân loại mức độ (lỗi nặng hay chỉ info), không tìm kiếm được khi có hàng nghìn request/ngày.',
      },
      {
        h: 'ILogger: structured logging, có mức độ',
        text:
          '`ILogger<T>` được inject qua DI (giống bài tuần 18), ghi log có **mức độ** (level) và **structured data** — giữ nguyên giá trị biến thay vì nhét hết vào một chuỗi text.',
        code:
          'public class JobsController : ControllerBase\n{\n    private readonly ILogger<JobsController> _logger;\n    public JobsController(ILogger<JobsController> logger) { _logger = logger; }\n\n    [HttpGet("{id}")]\n    public IActionResult GetById(int id)\n    {\n        _logger.LogInformation("Fetching job {JobId}", id);\n        if (id <= 0)\n        {\n            _logger.LogWarning("Invalid job id {JobId} requested", id);\n            return NotFound();\n        }\n        return Ok(new { Id = id });\n    }\n}',
        codeLabel: 'ILogger với structured data',
        note: {
          kind: 'info',
          text: '`{JobId}` không phải nối chuỗi — ILogger giữ `id` như một field riêng, nên bạn search được "mọi log của job 42" dù message tiếng Anh khác nhau.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'logging', meaning: 'ghi log', example: 'ILogger handles structured logging.' },
        { term: 'log level', meaning: 'mức độ log', example: 'LogWarning is higher than LogInformation.' },
        { term: 'structured logging', meaning: 'log giữ dữ liệu dạng field, không chỉ text', example: 'Structured logging lets you search by JobId.' },
        { term: 'trace', meaning: 'theo dõi lại chuỗi sự kiện', example: 'Use logs to trace what happened before the error.' },
        { term: 'audit trail', meaning: 'bản ghi để kiểm tra lại sau', example: 'Logs form an audit trail for debugging.' },
      ],
      sentence: {
        en: 'Structured logging keeps the job id as a separate field, so you can search logs by that value later.',
        vi: 'Structured logging giữ job id như một field riêng, nên bạn tìm lại log theo giá trị đó sau này được.',
      },
      workplaceTask: 'Viết 1 câu tiếng Anh giải thích vì sao Console.WriteLine không đủ cho một API thật.',
      taskHint: 'Mẫu: "Console.WriteLine output disappears when the app restarts and cannot be searched by request or user."',
      minWords: 16,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Vì sao ILogger tốt hơn Console.WriteLine cho một API thật?',
        options: [
          'Có mức độ log, giữ dữ liệu structured, và tích hợp được với hệ thống log tập trung',
          'ILogger chạy nhanh hơn CPU',
          'Console.WriteLine không hợp lệ trong C#',
          'ILogger tự sửa lỗi code',
        ],
        answer: 0,
        explain: 'ILogger hỗ trợ level (Info/Warning/Error), structured data để search, và có thể đẩy log ra file/hệ thống ngoài — Console.WriteLine không làm được những điều này.',
        hint: ['Khi app chạy production với hàng nghìn request, bạn tìm lại một lỗi cụ thể bằng cách nào?'],
      },
      {
        type: 'match',
        skill: 'programming',
        prompt: 'Nối log level với tình huống phù hợp.',
        pairs: [
          { a: 'LogInformation', b: 'Ghi lại một sự kiện bình thường, ví dụ request đến' },
          { a: 'LogWarning', b: 'Có gì bất thường nhưng app vẫn chạy tiếp được' },
          { a: 'LogError', b: 'Có lỗi làm hỏng request này' },
          { a: 'LogCritical', b: 'Lỗi nghiêm trọng, cả hệ thống có thể bị ảnh hưởng' },
        ],
        explain: 'Chọn đúng level giúp lọc log hiệu quả — chỉ xem Error/Critical khi cần phản ứng gấp.',
        hint: ['Level nào nghĩa là "vẫn ổn, chỉ ghi lại", level nào nghĩa là "có chuyện rồi"?'],
      },
      {
        type: 'bug',
        skill: 'programming',
        prompt: 'Log này mất khả năng search theo JobId. Dòng nào sai?',
        code: ['_logger.LogInformation("Fetching job " + id);'],
        answer: 0,
        explain: 'Nối chuỗi bằng `+` biến id thành một phần của text, mất structured data. Nên viết `_logger.LogInformation("Fetching job {JobId}", id);` để id là field riêng.',
        hint: ['id có còn là một giá trị riêng để search, hay đã bị "hoà" vào chuỗi text?'],
      },
      {
        type: 'fill',
        skill: 'programming',
        prompt: 'Điền đúng cách inject ILogger cho JobsController.',
        template: 'public JobsController(___<JobsController> logger) { _logger = logger; }',
        blanks: [{ options: ['ILogger', 'ILog', 'Logger', 'ILoggerFactory'], answer: 0 }],
        explain: '`ILogger<T>` là interface chuẩn của ASP.NET Core, T là class đang dùng nó — giúp log tự gắn tên class nguồn.',
        hint: ['Interface chuẩn của ASP.NET Core cho logging tên là gì?'],
      },
    ],
    lab: {
      task:
        'Thêm ILogger<JobsController> vào controller qua constructor injection. Ghi LogInformation khi fetch thành công, LogWarning khi id không hợp lệ — dùng structured logging (không nối chuỗi).',
      why: 'Log tốt là thứ cứu bạn lúc 2 giờ sáng khi production lỗi mà không ai biết vì sao — đúng như §8 trong CLAUDE.md.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán code controller có ILogger và output log khi chạy thử cả 2 trường hợp (id hợp lệ/không hợp lệ)',
      checklist: [
        'ILogger inject qua constructor, không new trực tiếp',
        'Dùng structured logging ({JobId}, không nối chuỗi)',
        'Có cả LogInformation và LogWarning ở đúng tình huống',
        'Chạy thử và dán được output log thật',
      ],
    },
    resources: [],
  },

  /* ================= Tuần 21 — Authentication, authorization, OWASP ================= */
  {
    id: 'backend-w21-l1',
    track: 'backend',
    week: 21,
    icon: '🔐',
    title: 'Authentication: JWT là gì và hoạt động thế nào',
    duration: 25,
    prerequisites: ['backend-w20-l3'],
    skills: ['programming'],
    outcomes: ['Giải thích được JWT gồm những phần nào', 'Hiểu vì sao server không cần lưu session để xác thực'],
    theory: [
      {
        h: 'Authentication trả lời: bạn là ai?',
        text:
          'Sau khi login đúng username/password, server cần một cách để **nhớ** bạn đã login cho các request sau — không bắt gõ lại password mỗi lần. **JWT** (JSON Web Token) là một cách phổ biến để làm điều đó mà không cần server lưu trạng thái (stateless).',
      },
      {
        h: 'JWT gồm 3 phần, ký bằng secret key',
        text:
          'Header.Payload.Signature — ba phần nối bằng dấu chấm, mỗi phần encode base64. Payload chứa thông tin như user id, hết hạn lúc nào. **Signature** được ký bằng secret key chỉ server biết — đảm bảo không ai sửa payload mà không bị phát hiện.',
        code:
          '// Payload JWT giải mã ra (chỉ để đọc hiểu, không phải cách tạo thật)\n{\n  "sub": "user-42",\n  "role": "admin",\n  "exp": 1735700000   // Unix timestamp hết hạn\n}',
        codeLabel: 'Payload JWT (đã decode)',
        note: {
          kind: 'warn',
          text: 'Payload JWT KHÔNG được mã hoá, chỉ encode — ai cũng đọc được nội dung nếu có token. Không bao giờ đặt password hay dữ liệu nhạy cảm vào payload. Signature chỉ chống sửa đổi, không chống đọc.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'authentication', meaning: 'xác thực danh tính', example: 'Authentication confirms who you are.' },
        { term: 'token', meaning: 'mã thông hành', example: 'The client sends the JWT token in the header.' },
        { term: 'stateless', meaning: 'không giữ trạng thái phía server', example: 'JWT auth is stateless.' },
        { term: 'signature', meaning: 'chữ ký số', example: 'The signature proves the token was not tampered with.' },
        { term: 'expiry', meaning: 'thời điểm hết hạn', example: 'Check the token expiry before trusting it.' },
      ],
      sentence: {
        en: 'The JWT payload is readable by anyone who has the token, but the signature prevents it from being tampered with.',
        vi: 'Payload JWT ai có token cũng đọc được, nhưng signature chống việc nó bị sửa đổi.',
      },
      workplaceTask: 'Viết 1 câu tiếng Anh giải thích vì sao không nên để password vào payload JWT.',
      taskHint: 'Mẫu: "The JWT payload is only encoded, not encrypted, so anyone with the token can read it."',
      minWords: 16,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'JWT "stateless" nghĩa là gì?',
        options: [
          'Server không cần lưu session riêng — mọi thông tin cần thiết nằm trong token',
          'Token không bao giờ hết hạn',
          'Token được mã hoá hoàn toàn, không ai đọc được',
          'JWT chỉ dùng được một lần',
        ],
        answer: 0,
        explain: 'Stateless nghĩa là server không cần nhớ "ai đang login" trong một bộ nhớ session — token tự mang theo đủ thông tin.',
        hint: ['Server có cần tra một bảng session nào để biết token có hợp lệ không?'],
      },
      {
        type: 'tf',
        skill: 'programming',
        prompt: 'Payload trong JWT được mã hoá, nên an toàn để đặt password vào đó.',
        answer: false,
        explain: 'Sai — payload chỉ encode base64 (ai cũng decode được), không mã hoá. Không bao giờ đặt dữ liệu nhạy cảm vào payload.',
        hint: ['Encode và encrypt có phải cùng một việc không?'],
      },
      {
        type: 'match',
        skill: 'programming',
        prompt: 'Nối phần của JWT với vai trò của nó.',
        pairs: [
          { a: 'Header', b: 'Thông tin về thuật toán ký' },
          { a: 'Payload', b: 'Dữ liệu claim như user id, role, exp' },
          { a: 'Signature', b: 'Chứng minh token chưa bị sửa' },
          { a: 'exp claim', b: 'Thời điểm token hết hạn' },
        ],
        explain: 'Ba phần Header.Payload.Signature, nối bằng dấu chấm — đây là cấu trúc chuẩn của mọi JWT.',
        hint: ['Phần nào chống giả mạo, phần nào chứa dữ liệu thật?'],
      },
      {
        type: 'bug',
        skill: 'programming',
        prompt: 'Thiết kế JWT này có lỗ hổng bảo mật. Phần nào sai?',
        code: ['// Payload JWT', '{', '  "sub": "user-42",', '  "password": "MySecret123",', '  "role": "admin"', '}'],
        answer: 2,
        explain: 'Đặt password vào payload JWT là lỗi nghiêm trọng — payload chỉ encode, ai có token đều đọc được password thật.',
        hint: ['Dữ liệu nào trong payload này không nên lộ ra cho ai cầm token?'],
      },
    ],
    lab: {
      task:
        'Đọc tài liệu JWT chính thức của Microsoft Learn về Authentication trong ASP.NET Core. Viết một đoạn giải thích (tiếng Việt, ≥60 từ): JWT gồm mấy phần, phần nào chống giả mạo, và vì sao không đặt password vào payload.',
      why: 'Hiểu đúng cơ chế JWT trước khi code — tránh lỗi phổ biến nhất của auth: nhầm "encode" với "encrypt".',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán đoạn giải thích của bạn',
      checklist: [
        'Nêu đúng 3 phần của JWT',
        'Giải thích đúng vai trò của signature',
        'Giải thích đúng vì sao không đặt dữ liệu nhạy cảm vào payload',
        'Viết bằng lời của bạn, không copy nguyên văn tài liệu',
      ],
    },
    resources: [],
  },

  {
    id: 'backend-w21-l2',
    track: 'backend',
    week: 21,
    icon: '🔐',
    title: 'Authorization: roles và policies',
    duration: 22,
    prerequisites: ['backend-w21-l1'],
    skills: ['programming'],
    outcomes: ['Phân biệt rõ authentication và authorization', 'Dùng [Authorize(Roles = ...)] để giới hạn endpoint'],
    theory: [
      {
        h: 'Authentication khác Authorization',
        text:
          '**Authentication** = bạn là ai (đã login chưa). **Authorization** = bạn được làm gì (có quyền không). Một user đã login (authenticated) vẫn có thể bị từ chối một hành động cụ thể (unauthorized) — ví dụ user thường không được xoá job của người khác.',
        note: { kind: 'info', text: 'Nhớ lại cặp 401/403 từ tuần 13: 401 = chưa authenticate, 403 = đã authenticate nhưng không có quyền (authorization).' },
      },
      {
        h: 'Role-based authorization trong ASP.NET Core',
        text: '`[Authorize]` yêu cầu đã login. `[Authorize(Roles = "Admin")]` yêu cầu login VÀ có role Admin trong JWT claims.',
        code:
          '[Authorize]\n[HttpDelete("{id}")]\npublic IActionResult Delete(int id)\n{\n    // chỉ cần đã login\n}\n\n[Authorize(Roles = "Admin")]\n[HttpDelete("{id}/force")]\npublic IActionResult ForceDelete(int id)\n{\n    // chỉ Admin mới gọi được\n}',
        codeLabel: '[Authorize] vs [Authorize(Roles = ...)]',
      },
    ],
    english: {
      vocabulary: [
        { term: 'authorization', meaning: 'phân quyền, cấp quyền', example: 'Authorization decides what you can do.' },
        { term: 'role', meaning: 'vai trò/quyền của user', example: 'Admin is a role with more permissions.' },
        { term: 'policy', meaning: 'chính sách phân quyền tuỳ chỉnh', example: 'We defined a custom policy for owner-only access.' },
        { term: 'forbidden', meaning: 'bị chặn vì không có quyền (403)', example: 'A non-admin user gets a forbidden response.' },
        { term: 'claim', meaning: 'thông tin đi kèm trong token', example: 'Role is stored as a claim in the JWT.' },
      ],
      sentence: {
        en: 'The user is authenticated, but authorization still denies the request because the role claim is not Admin.',
        vi: 'User đã authenticate, nhưng authorization vẫn từ chối request vì claim role không phải Admin.',
      },
      workplaceTask: 'Viết 1 câu tiếng Anh phân biệt authentication và authorization bằng ví dụ cụ thể.',
      taskHint: 'Mẫu: "Authentication checks who you are, while authorization checks whether you are allowed to delete this specific job."',
      minWords: 16,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Khác biệt chính giữa authentication và authorization?',
        options: [
          'Authentication xác định bạn là ai; authorization xác định bạn được làm gì',
          'Hai cái này là một, chỉ khác tên gọi',
          'Authentication chạy sau authorization',
          'Authorization không cần authentication trước',
        ],
        answer: 0,
        explain: 'Đây là hai bước riêng, thường theo thứ tự: authenticate trước (biết bạn là ai), rồi authorize (quyết định cho làm gì).',
        hint: ['"Là ai" và "được làm gì" — hai câu hỏi này ứng với khái niệm nào?'],
      },
      {
        type: 'out',
        skill: 'programming',
        prompt: 'Một user role "Member" (không phải Admin) gọi endpoint có [Authorize(Roles = "Admin")]. Kết quả HTTP status?',
        code: '[Authorize(Roles = "Admin")]\n[HttpDelete("{id}/force")]\npublic IActionResult ForceDelete(int id) { ... }',
        options: ['403', '200', '404', '401'],
        answer: 0,
        explain: 'User đã login (authenticated) nhưng không có role Admin — bị từ chối vì thiếu quyền, đúng là 403 Forbidden, không phải 401.',
        hint: ['User này đã login chưa? Vậy lỗi là do chưa biết họ là ai, hay do họ không có quyền?'],
      },
      {
        type: 'match',
        skill: 'programming',
        prompt: 'Nối status code với nguyên nhân.',
        pairs: [
          { a: '401 Unauthorized', b: 'Chưa login hoặc token không hợp lệ' },
          { a: '403 Forbidden', b: 'Đã login nhưng không đủ quyền' },
          { a: '[Authorize]', b: 'Yêu cầu đã login, không quan tâm role' },
          { a: '[Authorize(Roles="Admin")]', b: 'Yêu cầu login VÀ đúng role' },
        ],
        explain: 'Đây là cặp dễ nhầm nhất khi mới học auth — 401 là "chưa biết bạn là ai", 403 là "biết rồi nhưng không cho".',
        hint: ['Status nào xảy ra TRƯỚC khi server biết bạn là ai?'],
      },
      {
        type: 'bug',
        skill: 'programming',
        prompt: 'Endpoint này lẽ ra chỉ Admin được xoá cứng, nhưng Member cũng gọi được. Dòng nào thiếu?',
        code: ['[HttpDelete("{id}/force")]', 'public IActionResult ForceDelete(int id)', '{', '    // xoá cứng, bỏ qua soft-delete', '}'],
        answer: 0,
        explain: 'Thiếu attribute `[Authorize(Roles = "Admin")]` — không có nó, endpoint mở cho mọi user đã login, kể cả Member.',
        hint: ['Không có attribute Authorize, ASP.NET Core có tự giới hạn role không?'],
      },
    ],
    lab: {
      task:
        'Thêm [Authorize] vào endpoint DELETE /api/jobs/{id} (chỉ cần login), và tạo endpoint DELETE /api/jobs/{id}/force với [Authorize(Roles = "Admin")] (chỉ Admin). Giải thích ngắn sự khác biệt 401 vs 403 cho 2 trường hợp test.',
      why: 'Phân quyền đúng là thứ ngăn một user thường xoá/sửa dữ liệu của người khác — lỗi bảo mật phổ biến nhất ở backend mới vào nghề.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán code 2 endpoint và kết quả test với user Member vs Admin',
      checklist: [
        'Endpoint DELETE thường chỉ cần [Authorize]',
        'Endpoint force-delete cần đúng [Authorize(Roles = "Admin")]',
        'Test với Member trả 403 ở endpoint force',
        'Giải thích đúng sự khác biệt 401/403',
      ],
    },
    resources: [],
  },

  {
    id: 'backend-w21-l3',
    track: 'backend',
    week: 21,
    icon: '🔐',
    title: 'OWASP API Top 10 cho backend engineer',
    duration: 25,
    prerequisites: ['backend-w21-l2'],
    skills: ['programming'],
    outcomes: ['Nhận diện 4 lỗ hổng OWASP API phổ biến nhất', 'Biết cách phòng tránh cơ bản cho mỗi loại'],
    theory: [
      {
        h: 'Vì sao backend engineer cần biết OWASP',
        text:
          'Nhà tuyển dụng không chờ bạn trở thành chuyên gia security, nhưng chờ bạn **không viết ra lỗ hổng cơ bản**. OWASP API Security Top 10 liệt kê các lỗ hổng phổ biến nhất ở API thật.',
      },
      {
        h: 'Bốn lỗ hổng gặp nhiều nhất ở người mới',
        text:
          '**Broken Object Level Authorization**: user A lấy được data của user B chỉ bằng đổi id trong URL (`/api/jobs/5` → `/api/jobs/6`) vì server không check "job 6 có thuộc về user này không". ' +
          '**Excessive Data Exposure**: trả cả object database (kể cả field nhạy cảm) thay vì chỉ field cần thiết. ' +
          '**Broken Authentication**: JWT secret yếu, hoặc không check expiry. ' +
          '**Mass Assignment**: cho client gửi field `IsAdmin: true` trong request và bind thẳng vào entity, vô tình tự nâng quyền.',
        code:
          '// Mass assignment nguy hiểm — req có thể chứa field client KHÔNG nên set\n[HttpPost]\npublic IActionResult Create(User req)\n{\n    _db.Users.Add(req);  // nếu req.IsAdmin = true từ client → user tự thành admin!\n    _db.SaveChanges();\n}',
        codeLabel: 'Mass assignment — ví dụ lỗi',
        note: {
          kind: 'bad',
          text: 'Luôn dùng DTO/request model riêng (như CreateRoomRequest ở tuần 20), không bind thẳng request vào entity database — đó chính là cách chặn Mass Assignment.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'broken object level authorization', meaning: 'không kiểm tra quyền trên từng object', example: 'BOLA lets a user access another user\'s data.' },
        { term: 'data exposure', meaning: 'lộ dữ liệu thừa', example: 'Excessive data exposure returns fields the client never needed.' },
        { term: 'mass assignment', meaning: 'gán ồ ạt field không kiểm soát', example: 'Mass assignment can let a user set IsAdmin to true.' },
        { term: 'DTO', meaning: 'object truyền dữ liệu, tách biệt entity', example: 'Use a DTO instead of binding directly to the entity.' },
        { term: 'least exposure', meaning: 'chỉ lộ tối thiểu cần thiết', example: 'Apply least exposure by returning only needed fields.' },
      ],
      sentence: {
        en: 'We use a separate DTO for requests so clients can never set fields like IsAdmin through mass assignment.',
        vi: 'Chúng tôi dùng DTO riêng cho request để client không bao giờ set được field như IsAdmin qua mass assignment.',
      },
      workplaceTask: 'Viết 1 câu tiếng Anh giải thích Broken Object Level Authorization bằng ví dụ /api/jobs/{id}.',
      taskHint: 'Mẫu: "BOLA happens when the server returns job 6 to a user without checking whether job 6 actually belongs to them."',
      minWords: 16,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Broken Object Level Authorization (BOLA) xảy ra khi nào?',
        options: [
          'Server không kiểm tra object có thuộc về user đang request hay không',
          'Server kiểm tra JWT quá chặt',
          'Database bị mất kết nối',
          'Client gửi JSON sai cú pháp',
        ],
        answer: 0,
        explain: 'BOLA là lỗ hổng #1 trong OWASP API Top 10 — chỉ check "đã login" mà quên check "object này có phải của họ không".',
        hint: ['Chỉ đổi id trong URL mà lấy được data của người khác — nguyên nhân là thiếu bước check nào?'],
      },
      {
        type: 'match',
        skill: 'programming',
        prompt: 'Nối lỗ hổng với cách phòng tránh.',
        pairs: [
          { a: 'BOLA', b: 'Luôn check object thuộc về user đang request' },
          { a: 'Excessive Data Exposure', b: 'Chỉ trả về field cần thiết, không trả cả entity' },
          { a: 'Mass Assignment', b: 'Dùng DTO riêng, không bind thẳng vào entity' },
          { a: 'Broken Authentication', b: 'Secret key mạnh, luôn check expiry của token' },
        ],
        explain: 'Mỗi lỗ hổng có một nguyên tắc phòng tránh cụ thể, không phải "code kỹ hơn" mơ hồ.',
        hint: ['Cái nào liên quan tới việc check sở hữu, cái nào liên quan tới việc trả dữ liệu?'],
      },
      {
        type: 'bug',
        skill: 'programming',
        prompt: 'Endpoint này có lỗ hổng BOLA. Dòng nào thiếu?',
        code: ['[Authorize]', '[HttpGet("{id}")]', 'public IActionResult GetJob(int id)', '{', '    var job = _db.Jobs.Find(id);', '    return Ok(job);', '}'],
        answer: 4,
        explain: 'Code chỉ check đã login ([Authorize]) nhưng không check `job.OwnerId == currentUserId` — bất kỳ user đã login nào cũng lấy được job của bất kỳ ai, chỉ cần đổi id.',
        hint: ['Code có kiểm tra job này thuộc về ai không, hay chỉ kiểm tra "đã login chưa"?'],
      },
      {
        type: 'tf',
        skill: 'programming',
        prompt: 'Dùng DTO riêng cho request (như CreateRoomRequest) giúp phòng tránh Mass Assignment.',
        answer: true,
        explain: 'Đúng — DTO chỉ có field bạn cho phép client set; client không thể "nhét thêm" field nhạy cảm vì DTO không có property đó để bind vào.',
        hint: ['Nếu DTO không có property IsAdmin, client gửi IsAdmin:true có bind được vào đâu không?'],
      },
    ],
    lab: {
      task:
        'Sửa endpoint GET /api/jobs/{id} để thêm check ownership (giả lập currentUserId cố định), trả 403 nếu job không thuộc về user đó. Viết 1 đoạn giải thích (≥30 từ) vì sao thiếu check này là lỗ hổng BOLA.',
      why: 'BOLA là lỗ hổng #1 của OWASP API Top 10 — một reviewer trong phỏng vấn kỹ thuật rất dễ hỏi về nó.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán code đã sửa và đoạn giải thích',
      checklist: [
        'Endpoint check đúng ownership trước khi trả data',
        'Trả 403 khi job không thuộc user hiện tại',
        'Giải thích đúng khái niệm BOLA bằng lời của bạn',
        'Không dùng lại hoàn toàn câu chữ trong bài',
      ],
    },
    resources: [],
  },

  /* ================= Tuần 22 — Async, testing ================= */
  {
    id: 'backend-w22-l1',
    track: 'backend',
    week: 22,
    icon: '⏱️',
    title: 'async/await trong C#: vì sao và cách dùng đúng',
    duration: 22,
    prerequisites: ['backend-w21-l3'],
    skills: ['programming'],
    outcomes: ['Giải thích vì sao API nên dùng async cho I/O', 'Tránh được lỗi deadlock/blocking phổ biến nhất'],
    theory: [
      {
        h: 'Vấn đề: một request chờ database = một thread bị kẹt',
        text:
          'Gọi database hoặc API ngoài tốn thời gian **chờ** (I/O), không phải tốn CPU tính toán. Nếu code chạy đồng bộ (sync), thread xử lý request đó bị **kẹt chờ** suốt thời gian đó — không phục vụ được request khác. Với hàng trăm request cùng lúc, server hết thread rất nhanh.',
      },
      {
        h: 'async/await: nhường thread trong lúc chờ',
        text:
          '`await` không có nghĩa là "chờ đồng bộ" — nó nhường thread lại cho request khác dùng trong lúc chờ I/O, rồi quay lại tiếp tục khi có kết quả.',
        code:
          'public async Task<IActionResult> GetById(int id)\n{\n    var job = await _db.Jobs.FindAsync(id);   // nhường thread trong lúc chờ DB\n    if (job == null) return NotFound();\n    return Ok(job);\n}',
        codeLabel: 'Pattern async chuẩn',
        note: {
          kind: 'bad',
          text: 'Lỗi phổ biến: gọi `.Result` hoặc `.Wait()` trên một Task để "ép chạy đồng bộ" — dễ gây **deadlock**, nhất là trong code ASP.NET Core. Luôn dùng `await` xuyên suốt, từ controller tới tận query.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'asynchronous', meaning: 'không đồng bộ', example: 'Database calls should be asynchronous.' },
        { term: 'await', meaning: 'chờ không khoá thread', example: 'Use await instead of blocking the thread.' },
        { term: 'blocking', meaning: 'chặn/khoá thread', example: 'Calling .Result blocks the thread.' },
        { term: 'deadlock', meaning: 'khoá chéo, treo mãi', example: 'Mixing sync and async calls can cause a deadlock.' },
        { term: 'throughput', meaning: 'lượng request xử lý được', example: 'Async code improves server throughput.' },
      ],
      sentence: {
        en: 'Using await instead of .Result frees the thread to handle other requests while waiting for the database.',
        vi: 'Dùng await thay vì .Result giải phóng thread để xử lý request khác trong lúc chờ database.',
      },
      workplaceTask: 'Viết 1 câu tiếng Anh giải thích vì sao gọi .Result có thể gây deadlock.',
      taskHint: 'Mẫu: "Calling .Result blocks the current thread while waiting for a Task that may need the same thread to complete, causing a deadlock."',
      minWords: 16,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Vì sao nên dùng async cho các lệnh gọi database?',
        options: [
          'Vì nó nhường thread lại cho request khác trong lúc chờ I/O, tăng khả năng phục vụ nhiều request cùng lúc',
          'Vì async luôn chạy tính toán nhanh hơn sync',
          'Vì EF Core bắt buộc chỉ hỗ trợ async',
          'Vì async không cần await',
        ],
        answer: 0,
        explain: 'Lợi ích chính của async không phải "nhanh hơn" một request, mà là server phục vụ được nhiều request đồng thời hơn.',
        hint: ['Lợi ích của async nằm ở một request, hay ở toàn bộ server cùng lúc?'],
      },
      {
        type: 'tf',
        skill: 'programming',
        prompt: 'Gọi `.Result` trên một Task sẽ luôn an toàn, chỉ là cách viết tắt của await.',
        answer: false,
        explain: 'Sai — `.Result`/`.Wait()` block đồng bộ, dễ gây deadlock trong ASP.NET Core khi context đang chờ cùng một thread. Luôn dùng await.',
        hint: ['`.Result` có nhường thread lại trong lúc chờ như await không?'],
      },
      {
        type: 'bug',
        skill: 'programming',
        prompt: 'Method này có nguy cơ deadlock cao. Dòng nào là nguyên nhân?',
        code: ['public IActionResult GetById(int id)', '{', '    var job = _db.Jobs.FindAsync(id).Result;', '    return Ok(job);', '}'],
        answer: 2,
        explain: 'Gọi `.Result` trên Task async là block đồng bộ — nên viết `async Task<IActionResult>` và dùng `await _db.Jobs.FindAsync(id)`.',
        hint: ['FindAsync trả về gì, và `.Result` làm gì với nó?'],
      },
      {
        type: 'fill',
        skill: 'programming',
        prompt: 'Điền từ khoá đúng để method controller trả async đúng chuẩn.',
        template: 'public ___ Task<IActionResult> GetById(int id)\n{\n    var job = await _db.Jobs.FindAsync(id);\n    return Ok(job);\n}',
        blanks: [{ options: ['async', 'static', 'public', 'void'], answer: 0 }],
        explain: 'Method dùng `await` bên trong phải được khai báo `async`, và kiểu trả về nên là `Task<T>`, không phải `T` trực tiếp.',
        hint: ['Method có dùng await bên trong cần từ khoá gì trước kiểu trả về?'],
      },
    ],
    lab: {
      task:
        'Sửa tất cả endpoint trong JobsApi (GET, POST, DELETE) để dùng async/Task<IActionResult> và await đúng chuẩn, thay cho .Result hoặc gọi đồng bộ.',
      why: 'Một API viết sync toàn bộ sẽ "sập" khi traffic tăng — đây là lỗi hiệu năng phổ biến nhất ở backend engineer mới ra trường.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán code 3 endpoint đã chuyển sang async/await đúng chuẩn',
      checklist: [
        'Cả 3 endpoint dùng async Task<IActionResult>',
        'Mọi lệnh gọi database dùng await + method Async (FindAsync, ToListAsync...)',
        'Không còn .Result hoặc .Wait() nào trong code',
        'App chạy đúng như trước khi sửa',
      ],
    },
    resources: [],
  },

  {
    id: 'backend-w22-l2',
    track: 'backend',
    week: 22,
    icon: '⏱️',
    title: 'Unit testing với xUnit',
    duration: 25,
    prerequisites: ['backend-w22-l1'],
    skills: ['programming'],
    outcomes: ['Viết được test case đầu tiên bằng xUnit', 'Hiểu Arrange-Act-Assert và vì sao mock dependency khi test'],
    theory: [
      {
        h: 'xUnit: framework test cho .NET',
        text:
          'Mỗi test là một method gắn `[Fact]`. Cấu trúc chuẩn: **Arrange** (chuẩn bị dữ liệu) → **Act** (gọi thứ cần test) → **Assert** (kiểm tra kết quả đúng như mong đợi).',
        code:
          'public class RoomTests\n{\n    [Fact]\n    public void GetArea_ReturnsCorrectValue()\n    {\n        // Arrange\n        var room = new Room { Width = 4, Length = 5 };\n\n        // Act\n        var area = room.GetArea();\n\n        // Assert\n        Assert.Equal(20, area);\n    }\n}',
        codeLabel: 'Test đơn giản với xUnit',
        note: { kind: 'info', text: 'Tên test nên tả rõ "làm gì, mong đợi gì" — `GetArea_ReturnsCorrectValue` dễ đọc hơn `Test1`.' },
      },
      {
        h: 'Test logic, không test cả database thật',
        text:
          'Unit test nên test MỘT đơn vị logic (một method, một class), nhờ DI (tuần 18) có thể thay dependency thật bằng **mock/fake** — test nhanh, không phụ thuộc database/network thật.',
        code:
          '// Fake thay cho IEmailService thật, không gửi email thật khi test\npublic class FakeEmailService : IEmailService\n{\n    public bool WasCalled = false;\n    public void Send(string to, string msg) { WasCalled = true; }\n}',
        codeLabel: 'Fake dependency để test',
      },
    ],
    english: {
      vocabulary: [
        { term: 'unit test', meaning: 'test một đơn vị logic nhỏ', example: 'This unit test checks GetArea in isolation.' },
        { term: 'arrange-act-assert', meaning: 'ba bước chuẩn của test', example: 'Follow arrange-act-assert for readable tests.' },
        { term: 'mock', meaning: 'giả lập dependency để test', example: 'We mock IEmailService so no real email is sent.' },
        { term: 'assertion', meaning: 'khẳng định kết quả mong đợi', example: 'Assert.Equal is the most common assertion.' },
        { term: 'test coverage', meaning: 'độ phủ của test', example: 'Test coverage shows which code is tested.' },
      ],
      sentence: {
        en: 'We mock the email service so the unit test checks the logic without sending a real email.',
        vi: 'Chúng tôi mock email service để unit test kiểm tra logic mà không gửi email thật.',
      },
      workplaceTask: 'Viết 1 câu tiếng Anh mô tả một unit test bạn sẽ viết cho method GetArea của Room.',
      taskHint: 'Mẫu: "This test arranges a Room with width 4 and length 5, then asserts that GetArea returns 20."',
      minWords: 16,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Thứ tự đúng của Arrange-Act-Assert là gì?',
        options: [
          'Chuẩn bị dữ liệu → gọi thứ cần test → kiểm tra kết quả',
          'Kiểm tra kết quả → chuẩn bị dữ liệu → gọi thứ cần test',
          'Gọi thứ cần test → kiểm tra kết quả → chuẩn bị dữ liệu',
          'Không có thứ tự cố định',
        ],
        answer: 0,
        explain: 'Arrange chuẩn bị, Act thực thi, Assert kiểm tra — thứ tự này giúp test dễ đọc và dễ debug khi fail.',
        hint: ['Phải có dữ liệu trước khi gọi, phải gọi trước khi kiểm tra kết quả.'],
      },
      {
        type: 'tf',
        skill: 'programming',
        prompt: 'Unit test nên gọi database thật để đảm bảo test chính xác nhất.',
        answer: false,
        explain: 'Sai — unit test nên dùng mock/fake để chạy nhanh và không phụ thuộc trạng thái database thật. Test với database thật là integration test (bài sau).',
        hint: ['Nếu database thật down, unit test có nên fail theo không?'],
      },
      {
        type: 'bug',
        skill: 'programming',
        prompt: 'Test này luôn fail dù logic GetArea đúng. Dòng nào sai?',
        code: ['[Fact]', 'public void GetArea_ReturnsCorrectValue()', '{', '    var room = new Room { Width = 4, Length = 5 };', '    var area = room.GetArea();', '    Assert.Equal(area, 9);', '}'],
        answer: 5,
        explain: 'Width*Length = 4*5 = 20, nhưng assert so sánh với 9 — giá trị mong đợi (expected) sai, không phải logic GetArea sai.',
        hint: ['4 nhân 5 bằng bao nhiêu? Con số trong Assert.Equal có khớp không?'],
      },
      {
        type: 'match',
        skill: 'programming',
        prompt: 'Nối thuật ngữ với đúng ý nghĩa.',
        pairs: [
          { a: '[Fact]', b: 'Đánh dấu method là một test case' },
          { a: 'Assert.Equal(expected, actual)', b: 'Kiểm tra giá trị thực tế khớp giá trị mong đợi' },
          { a: 'Mock/Fake', b: 'Dependency giả, không chạy logic thật' },
          { a: 'Unit test', b: 'Test một đơn vị logic nhỏ, cách ly khỏi hệ thống ngoài' },
        ],
        explain: '[Fact] là attribute cơ bản nhất của xUnit để đánh dấu một test — sẽ gặp thêm [Theory] khi cần test nhiều input.',
        hint: ['Cái nào đánh dấu "đây là một test", cái nào thật sự kiểm tra kết quả?'],
      },
    ],
    lab: {
      task:
        'Tạo test project xUnit, viết 3 test case cho class Room: diện tích đúng với số dương, diện tích = 0 khi Width hoặc Length = 0, và một case input âm (ghi rõ hành vi mong đợi, dù chưa validate ở entity).',
      why: 'Test cho logic entity trước khi test cả API — xây từ đơn vị nhỏ nhất, đúng tinh thần Arrange-Act-Assert.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán code 3 test case và kết quả `dotnet test`',
      checklist: [
        'Có đúng 3 test case theo yêu cầu',
        'Mỗi test theo cấu trúc Arrange-Act-Assert',
        'Tên test mô tả rõ hành vi được test',
        '`dotnet test` chạy pass hết',
      ],
    },
    resources: [],
  },

  {
    id: 'backend-w22-l3',
    track: 'backend',
    week: 22,
    icon: '⏱️',
    title: 'Integration test cho Web API',
    duration: 25,
    prerequisites: ['backend-w22-l2'],
    skills: ['programming'],
    outcomes: ['Phân biệt unit test và integration test', 'Viết test gọi thật một endpoint và kiểm tra response'],
    theory: [
      {
        h: 'Unit test không bắt được mọi lỗi',
        text:
          'Unit test của Room.GetArea() pass, nhưng điều đó không chứng minh route `/api/rooms/5` hoạt động đúng, hay middleware/DI có cấu hình đúng không. **Integration test** chạy cả pipeline thật (hoặc gần thật) để bắt những lỗi đó.',
      },
      {
        h: 'WebApplicationFactory: chạy cả app trong test',
        text:
          'ASP.NET Core cung cấp `WebApplicationFactory<Program>` để khởi động app thật (trong bộ nhớ) cho test gọi request thật tới, không cần chạy `dotnet run` riêng.',
        code:
          'public class JobsApiTests : IClassFixture<WebApplicationFactory<Program>>\n{\n    private readonly HttpClient _client;\n    public JobsApiTests(WebApplicationFactory<Program> factory) { _client = factory.CreateClient(); }\n\n    [Fact]\n    public async Task GetJobs_ReturnsOk()\n    {\n        var response = await _client.GetAsync("/api/jobs");\n        response.EnsureSuccessStatusCode();\n    }\n}',
        codeLabel: 'Integration test với WebApplicationFactory',
        note: { kind: 'info', text: 'Test này gọi route thật, qua đúng middleware, DI, routing — bắt được lỗi cấu hình mà unit test không thấy.' },
      },
    ],
    english: {
      vocabulary: [
        { term: 'integration test', meaning: 'test nhiều thành phần chạy cùng nhau', example: 'Integration tests check the full request pipeline.' },
        { term: 'happy path', meaning: 'trường hợp chạy đúng, không lỗi', example: 'Test the happy path first.' },
        { term: 'edge case', meaning: 'trường hợp biên, ít gặp', example: 'Test edge cases like an empty list.' },
        { term: 'status code assertion', meaning: 'kiểm tra đúng status code', example: 'The test asserts a 404 status code.' },
        { term: 'test fixture', meaning: 'thiết lập dùng chung cho nhiều test', example: 'WebApplicationFactory acts as a test fixture.' },
      ],
      sentence: {
        en: 'The integration test checks the happy path, an edge case, and an unauthorized request.',
        vi: 'Integration test kiểm tra happy path, một edge case, và một request không có quyền.',
      },
      workplaceTask: 'Viết 1 câu tiếng Anh mô tả 3 trường hợp bạn sẽ test cho endpoint GET /api/rooms/{id}.',
      taskHint: 'Mẫu: "I will test the happy path with a valid id, an edge case with id zero, and an unauthorized request without a token."',
      minWords: 16,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Integration test khác unit test ở điểm nào?',
        options: [
          'Integration test chạy qua cả pipeline (routing, middleware, DI), unit test chỉ test một đơn vị logic cách ly',
          'Integration test luôn chạy nhanh hơn unit test',
          'Unit test không cần Assert',
          'Hai loại test này giống nhau hoàn toàn',
        ],
        answer: 0,
        explain: 'Integration test bắt được lỗi cấu hình (routing sai, DI thiếu đăng ký) mà unit test cách ly không thấy được.',
        hint: ['Unit test có chạy qua middleware và routing thật không?'],
      },
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'CLAUDE.md §3 nói bộ test Playwright kiểm tra cả logic và điều gì khác?',
        options: ['Nguyên tắc sư phạm (ví dụ: tài khoản mới chỉ thấy 1 trợ lý)', 'Tốc độ mạng', 'Giá server', 'Số dòng code'],
        answer: 0,
        explain: 'Test không chỉ bắt bug kỹ thuật — nó còn khẳng định các nguyên tắc thiết kế (§5) không bị phá, giống cách integration test backend nên làm với business rule.',
        hint: ['Phần §3 của CLAUDE.md nhắc test kiểm tra "logic lẫn" cái gì?'],
      },
      {
        type: 'order',
        skill: 'programming',
        prompt: 'Sắp đúng 3 trường hợp nên test cho một endpoint, theo mức độ nên làm trước.',
        lines: ['Happy path: request hợp lệ, trả đúng dữ liệu', 'Edge case: dữ liệu biên (id không tồn tại, list trống)', 'Unauthorized: request không có quyền/token'],
        explain: 'Luôn đảm bảo happy path chạy đúng trước, rồi mới test các trường hợp biên và quyền truy cập — tương tự roadmap test ở §3.',
        hint: ['Trường hợp nào là "cơ bản nhất phải đúng" trước khi lo các trường hợp hiếm?'],
      },
      {
        type: 'bug',
        skill: 'programming',
        prompt: 'Test này không thật sự kiểm tra gì cả. Dòng nào thiếu?',
        code: ['[Fact]', 'public async Task GetJobs_ReturnsOk()', '{', '    var response = await _client.GetAsync("/api/jobs");', '}'],
        answer: 3,
        explain: 'Thiếu dòng Assert (ví dụ `response.EnsureSuccessStatusCode();` hoặc `Assert.Equal(HttpStatusCode.OK, response.StatusCode);`) — gọi request mà không kiểm tra kết quả thì test luôn "pass" vô nghĩa.',
        hint: ['Test có bước nào thật sự kiểm tra response đúng hay sai không?'],
      },
    ],
    lab: {
      task:
        'Viết 3 integration test cho JobsApi dùng WebApplicationFactory: (1) GET /api/jobs trả 200, (2) GET /api/jobs/0 trả 404, (3) DELETE /api/jobs/1 không có token trả 401.',
      why: 'Đây đúng là 3 loại test CLAUDE.md §3 nhắc tới: happy path, edge case, unauthorized — bộ test thật của app bạn cũng theo đúng mẫu này.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán code 3 test case và kết quả dotnet test',
      checklist: [
        'Dùng WebApplicationFactory<Program> đúng cách',
        'Có đủ 3 case: happy path, edge case, unauthorized',
        'Mỗi test có Assert kiểm tra status code đúng',
        'dotnet test chạy pass hết 3 case',
      ],
    },
    resources: [],
  },

  /* ================= Tuần 23 — Docker, CI/CD, cloud basics ================= */
  {
    id: 'backend-w23-l1',
    track: 'backend',
    week: 23,
    icon: '🐳',
    title: 'Docker cho ứng dụng .NET: Dockerfile',
    duration: 25,
    prerequisites: ['backend-w22-l3'],
    skills: ['linux'],
    outcomes: ['Giải thích vì sao đóng gói app bằng container', 'Viết được Dockerfile cơ bản cho Web API .NET'],
    theory: [
      {
        h: '"Chạy được trên máy tôi" không đủ',
        text:
          'App chạy đúng trên máy bạn nhưng lỗi trên máy khác — vì khác version .NET, khác biến môi trường, thiếu dependency. **Container** đóng gói app + đúng môi trường nó cần, chạy giống nhau ở mọi nơi. Bạn đã học Docker cơ bản ở tuần 15 — giờ áp dụng cho chính API bạn vừa viết.',
      },
      {
        h: 'Dockerfile multi-stage cho .NET: build nhẹ, image gọn',
        text:
          'Build .NET cần SDK (nặng), nhưng chạy app chỉ cần runtime (nhẹ hơn nhiều). **Multi-stage build** dùng SDK để build, rồi chỉ copy kết quả vào image runtime — image cuối nhỏ hơn, bảo mật hơn (không có công cụ build thừa).',
        code:
          'FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build\nWORKDIR /src\nCOPY . .\nRUN dotnet publish -c Release -o /app\n\nFROM mcr.microsoft.com/dotnet/aspnet:8.0\nWORKDIR /app\nCOPY --from=build /app .\nENTRYPOINT ["dotnet", "JobsApi.dll"]',
        codeLabel: 'Dockerfile multi-stage',
        note: { kind: 'info', text: 'Stage đầu (`sdk`) chỉ dùng để build, không có mặt trong image cuối. `COPY --from=build` lấy đúng kết quả publish từ stage đó.' },
      },
    ],
    english: {
      vocabulary: [
        { term: 'container', meaning: 'môi trường đóng gói, cách ly', example: 'The API runs inside a container.' },
        { term: 'image', meaning: 'bản đóng gói sẵn sàng chạy', example: 'Build the image before running it.' },
        { term: 'multi-stage build', meaning: 'build qua nhiều giai đoạn, giữ image gọn', example: 'Multi-stage build keeps the final image small.' },
        { term: 'runtime', meaning: 'môi trường chạy (không có công cụ build)', example: 'The aspnet image is a runtime image.' },
        { term: 'entrypoint', meaning: 'lệnh chạy khi container khởi động', example: 'The entrypoint runs the compiled dll.' },
      ],
      sentence: {
        en: 'The multi-stage Dockerfile builds with the SDK image but ships only the smaller runtime image.',
        vi: 'Dockerfile multi-stage build bằng SDK image nhưng chỉ đóng gói runtime image nhỏ hơn để chạy.',
      },
      workplaceTask: 'Viết 1 câu tiếng Anh giải thích vì sao multi-stage build cho image nhỏ hơn và an toàn hơn.',
      taskHint: 'Mẫu: "Multi-stage build keeps build tools out of the final image, making it smaller and reducing the attack surface."',
      minWords: 16,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'linux',
        prompt: 'Vì sao dùng multi-stage build cho .NET thay vì chỉ một FROM sdk duy nhất?',
        options: [
          'Image cuối không chứa SDK nặng, chỉ chứa runtime cần để chạy — nhỏ hơn và ít bề mặt tấn công hơn',
          'Multi-stage build chạy nhanh hơn ở local',
          'Chỉ multi-stage mới nén được file dll',
          'SDK image không build được project .NET',
        ],
        answer: 0,
        explain: 'SDK cần cho build, runtime cần cho chạy — tách hai stage giữ image cuối gọn, giảm bề mặt tấn công (ít công cụ thừa).',
        hint: ['SDK có cần thiết để CHẠY app đã build xong không, hay chỉ cần để build?'],
      },
      {
        type: 'match',
        skill: 'linux',
        prompt: 'Nối chỉ thị Dockerfile với vai trò.',
        pairs: [
          { a: 'FROM', b: 'Chọn base image làm điểm bắt đầu' },
          { a: 'WORKDIR', b: 'Đặt thư mục làm việc trong container' },
          { a: 'COPY --from=build', b: 'Lấy file từ một stage build trước' },
          { a: 'ENTRYPOINT', b: 'Lệnh chạy khi container start' },
        ],
        explain: 'Mỗi chỉ thị Dockerfile có một vai trò rõ ràng — nhớ đúng vai trò giúp đọc Dockerfile lạ dễ hơn nhiều.',
        hint: ['Cái nào chọn "môi trường gốc", cái nào quyết định "chạy lệnh gì khi start"?'],
      },
      {
        type: 'bug',
        skill: 'linux',
        prompt: 'Image build từ Dockerfile này không chạy được app, báo thiếu file JobsApi.dll. Dòng nào sai?',
        code: ['FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS build', 'WORKDIR /src', 'COPY . .', 'RUN dotnet publish -c Release -o /app', '', 'WORKDIR /app', 'ENTRYPOINT ["dotnet", "JobsApi.dll"]'],
        answer: 0,
        explain: 'Stage build dùng image `aspnet` (runtime only) thay vì `sdk` — image runtime không có công cụ để build/publish project .NET.',
        hint: ['Stage dùng để BUILD project cần SDK hay chỉ cần runtime?'],
      },
      {
        type: 'tf',
        skill: 'linux',
        prompt: 'Container giúp app chạy giống nhau trên máy dev và trên server production.',
        answer: true,
        explain: 'Đúng — đó chính là mục tiêu của container: đóng gói đúng môi trường cần thiết, giảm vấn đề "chạy được trên máy tôi mà không chạy ở nơi khác".',
        hint: ['Container có mang theo môi trường chạy riêng, không phụ thuộc máy host, không?'],
      },
    ],
    lab: {
      task:
        'Viết Dockerfile multi-stage cho JobsApi, build image bằng `docker build -t jobsapi .`, rồi chạy `docker run -p 8080:80 jobsapi` và gọi thử GET /api/jobs từ container.',
      why: 'Đóng gói được API của chính bạn bằng Docker là deliverable của tuần 23 trong TRACK_WEEKS, và cũng là thứ demo được trong portfolio.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán Dockerfile và kết quả gọi API chạy trong container',
      checklist: [
        'Dockerfile dùng đúng multi-stage (sdk để build, aspnet để chạy)',
        'docker build thành công',
        'docker run chạy được container',
        'Gọi API trong container trả đúng kết quả',
      ],
    },
    resources: [{ title: 'Module7-Lecture-Slides__Containerisation-1.pdf', note: 'Ôn lại khái niệm container từ tuần 15' }],
  },

  {
    id: 'backend-w23-l2',
    track: 'backend',
    week: 23,
    icon: '🐳',
    title: 'docker-compose: API và database cùng chạy',
    duration: 22,
    prerequisites: ['backend-w23-l1'],
    skills: ['linux'],
    outcomes: ['Viết được docker-compose.yml chạy API + database cùng lúc', 'Hiểu container network giữa 2 service'],
    theory: [
      {
        h: 'Một API thật không chạy đơn độc',
        text:
          'API cần database để hoạt động. Chạy tay 2 lệnh `docker run` riêng và tự nối network là việc lặp đi lặp lại, dễ sai. **docker-compose** định nghĩa nhiều service trong một file, chạy cùng lúc bằng một lệnh.',
      },
      {
        h: 'compose.yml: service, network, biến môi trường',
        text:
          'Mỗi service trong compose có thể gọi tới service khác bằng **tên service** như một hostname — Docker tự lo DNS nội bộ.',
        code:
          'services:\n  api:\n    build: .\n    ports:\n      - "8080:80"\n    environment:\n      - ConnectionStrings__Default=Server=db;Database=jobsdb;User=sa;Password=Your_password123\n    depends_on:\n      - db\n  db:\n    image: mcr.microsoft.com/mssql/server:2022-latest\n    environment:\n      - ACCEPT_EULA=Y\n      - SA_PASSWORD=Your_password123',
        codeLabel: 'docker-compose.yml tối giản',
        note: {
          kind: 'info',
          text: 'Trong connection string, `Server=db` dùng đúng tên service `db` — KHÔNG phải `localhost`, vì từ trong container api, `db` là hostname của container database.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'service', meaning: 'một thành phần trong compose', example: 'The api and db are two services.' },
        { term: 'depends_on', meaning: 'khai báo thứ tự khởi động', example: 'api depends_on db.' },
        { term: 'environment variable', meaning: 'biến môi trường', example: 'The connection string is set as an environment variable.' },
        { term: 'internal network', meaning: 'mạng nội bộ giữa container', example: 'Services talk to each other over the internal network.' },
        { term: 'orchestration', meaning: 'điều phối nhiều container', example: 'docker-compose handles simple orchestration.' },
      ],
      sentence: {
        en: 'Inside the internal network, the api service reaches the database using the service name db, not localhost.',
        vi: 'Trong mạng nội bộ, service api gọi tới database bằng tên service db, không phải localhost.',
      },
      workplaceTask: 'Viết 1 câu tiếng Anh giải thích vì sao connection string dùng "db" thay vì "localhost".',
      taskHint: 'Mẫu: "We use db instead of localhost because Docker Compose resolves service names as hostnames on its internal network."',
      minWords: 16,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'linux',
        prompt: 'Trong compose.yml, service api kết nối tới database bằng hostname nào?',
        options: ['db (tên service)', 'localhost', '127.0.0.1', 'IP thật của máy host'],
        answer: 0,
        explain: 'Docker Compose tự tạo DNS nội bộ — mỗi service gọi service khác bằng đúng tên của nó trong file compose.',
        hint: ['localhost trong container api có trỏ tới container db không?'],
      },
      {
        type: 'tf',
        skill: 'linux',
        prompt: '`depends_on` đảm bảo database đã sẵn sàng nhận connection trước khi api khởi động.',
        answer: false,
        explain: 'Sai — `depends_on` chỉ đảm bảo THỨ TỰ khởi động container, không đảm bảo database đã sẵn sàng nhận connection (database có thể vẫn đang init). Cần retry logic hoặc healthcheck riêng.',
        hint: ['Container db "đã start" và database "đã sẵn sàng nhận kết nối" có phải luôn cùng một thời điểm không?'],
      },
      {
        type: 'bug',
        skill: 'linux',
        prompt: 'Service api không kết nối được database khi chạy trong compose. Nguyên nhân khả năng cao nhất?',
        code: ['environment:', '  - ConnectionStrings__Default=Server=localhost;Database=jobsdb;...'],
        answer: 1,
        explain: 'Dùng `Server=localhost` trong container api sẽ trỏ về chính container api đó, không phải container db — phải dùng tên service `db`.',
        hint: ['"localhost" trong container api trỏ tới container nào?'],
      },
      {
        type: 'fill',
        skill: 'linux',
        prompt: 'Điền đúng lệnh để chạy toàn bộ compose.yml.',
        template: 'docker-___ up',
        blanks: [{ options: ['compose', 'run', 'build', 'start'], answer: 0 }],
        explain: '`docker-compose up` (hoặc `docker compose up` ở bản mới) đọc file compose.yml và chạy toàn bộ service được định nghĩa.',
        hint: ['Tên công cụ đang được học trong bài này là gì?'],
      },
    ],
    lab: {
      task:
        'Viết docker-compose.yml chạy JobsApi cùng một database (SQL Server hoặc PostgreSQL). Chạy `docker-compose up`, xác nhận API kết nối được database qua tên service.',
      why: 'Đây đúng là deliverable tuần 23 trong TRACK_WEEKS: build/test tự động — bước đầu là chạy đúng môi trường multi-service.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán docker-compose.yml và log xác nhận api kết nối được db',
      checklist: [
        'compose.yml có đủ 2 service: api và db',
        'Connection string dùng đúng tên service, không dùng localhost',
        'docker-compose up chạy được cả 2 container',
        'API gọi được database qua network nội bộ',
      ],
    },
    resources: [],
  },

  {
    id: 'backend-w23-l3',
    track: 'backend',
    week: 23,
    icon: '🐳',
    title: 'CI với GitHub Actions: build, test tự động',
    duration: 22,
    prerequisites: ['backend-w23-l2'],
    skills: ['linux'],
    outcomes: ['Giải thích CI giải quyết vấn đề gì', 'Viết được workflow GitHub Actions build + test .NET'],
    theory: [
      {
        h: '"Chạy test trên máy tôi" không đủ cho team',
        text:
          '§3 CLAUDE.md đã nói: luôn chạy test trước khi commit. Nhưng con người quên — **Continuous Integration (CI)** tự chạy build + test mỗi khi có push/PR, không phụ thuộc ai có nhớ chạy tay hay không.',
      },
      {
        h: 'GitHub Actions workflow cho .NET',
        text:
          'File YAML trong `.github/workflows/` định nghĩa các bước chạy trên máy ảo của GitHub mỗi khi có event (push, pull_request).',
        code:
          'name: CI\non: [push, pull_request]\njobs:\n  build-and-test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-dotnet@v4\n        with:\n          dotnet-version: "8.0.x"\n      - run: dotnet build\n      - run: dotnet test',
        codeLabel: '.github/workflows/ci.yml',
        note: {
          kind: 'info',
          text: 'Nếu `dotnet test` fail, workflow báo đỏ (❌) trên GitHub — PR không nên merge khi CI đỏ. Đây chính là cách team ngăn code lỗi vào nhánh chính.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'continuous integration', meaning: 'tích hợp liên tục, tự động build/test', example: 'CI runs tests on every pull request.' },
        { term: 'workflow', meaning: 'chuỗi bước tự động', example: 'The CI workflow has three steps.' },
        { term: 'pipeline failure', meaning: 'pipeline chạy lỗi', example: 'A pipeline failure blocks merging.' },
        { term: 'trigger', meaning: 'sự kiện kích hoạt workflow', example: 'push and pull_request are common triggers.' },
        { term: 'artifact', meaning: 'kết quả build được lưu lại', example: 'The build artifact can be published later.' },
      ],
      sentence: {
        en: 'The CI workflow builds and tests the project automatically on every push, so a broken build is caught immediately.',
        vi: 'Workflow CI tự build và test project mỗi lần push, nên một build lỗi bị phát hiện ngay lập tức.',
      },
      workplaceTask: 'Viết 1 câu tiếng Anh giải thích vì sao không nên merge một PR khi CI đang đỏ.',
      taskHint: 'Mẫu: "We never merge a PR with a failing CI check because it likely means the build or tests are broken for everyone."',
      minWords: 16,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'linux',
        prompt: 'Vấn đề chính CI giải quyết là gì?',
        options: [
          'Đảm bảo build/test luôn chạy tự động, không phụ thuộc con người có nhớ chạy tay hay không',
          'Làm code chạy nhanh hơn ở production',
          'Thay thế hoàn toàn việc viết test',
          'Tự động sửa bug trong code',
        ],
        answer: 0,
        explain: 'CI không viết test hộ bạn, nhưng đảm bảo test đã viết luôn được chạy, mỗi lần, không ai quên.',
        hint: ['Trước khi có CI, ai chịu trách nhiệm nhớ chạy test trước khi push?'],
      },
      {
        type: 'match',
        skill: 'linux',
        prompt: 'Nối phần của workflow YAML với vai trò.',
        pairs: [
          { a: 'on: [push, pull_request]', b: 'Sự kiện kích hoạt workflow chạy' },
          { a: 'runs-on: ubuntu-latest', b: 'Máy ảo nào chạy job này' },
          { a: 'actions/setup-dotnet@v4', b: 'Cài sẵn môi trường .NET cho máy ảo' },
          { a: 'run: dotnet test', b: 'Lệnh thật được thực thi' },
        ],
        explain: 'Workflow YAML là chuỗi cấu hình: khi nào chạy, chạy ở đâu, chạy gì — hiểu đúng 4 phần này đọc được hầu hết workflow CI đơn giản.',
        hint: ['Cái nào quyết định "khi nào", cái nào quyết định "làm gì"?'],
      },
      {
        type: 'bug',
        skill: 'linux',
        prompt: 'Workflow này luôn báo thành công dù test fail. Dòng nào thiếu?',
        code: ['steps:', '  - uses: actions/checkout@v4', '  - uses: actions/setup-dotnet@v4', '    with:', '      dotnet-version: "8.0.x"', '  - run: dotnet build'],
        answer: 5,
        explain: 'Workflow chỉ build, thiếu bước `run: dotnet test` — nên dù code có bug mà test sẽ bắt được, workflow vẫn báo xanh vì chưa từng chạy test.',
        hint: ['Workflow có bước nào thật sự chạy test không, hay chỉ build?'],
      },
      {
        type: 'tf',
        skill: 'linux',
        prompt: 'Nếu CI báo đỏ (fail) trên một PR, nên tìm hiểu nguyên nhân và sửa trước khi merge.',
        answer: true,
        explain: 'Đúng — CI đỏ thường có nghĩa build lỗi hoặc test thật sự fail. Bỏ qua và merge có thể mang bug vào nhánh chính, ảnh hưởng mọi người.',
        hint: ['CI đỏ có nghĩa là mọi thứ vẫn ổn, hay có khả năng cao là có vấn đề thật?'],
      },
    ],
    lab: {
      task:
        'Tạo file `.github/workflows/ci.yml` cho JobsApi: trigger trên push/pull_request, setup .NET, chạy dotnet build và dotnet test. Push lên GitHub và xác nhận workflow chạy.',
      why: 'Đây đúng là deliverable tuần 23: "Build/test tự động trên GitHub Actions" — và là thứ nhà tuyển dụng rất thích thấy trong portfolio repo.',
      runner: 'local',
      evidenceType: 'url',
      evidencePrompt: 'Dán link GitHub Actions run (tab Actions trên repo) cho thấy workflow chạy pass',
      checklist: [
        'File workflow đặt đúng .github/workflows/',
        'Trigger đúng trên push và pull_request',
        'Có bước setup-dotnet đúng version',
        'dotnet build và dotnet test đều chạy, workflow báo xanh',
      ],
    },
    resources: [],
  },

  /* ================= Tuần 24 — Backend capstone ================= */
  {
    id: 'backend-w24-l1',
    track: 'backend',
    week: 24,
    icon: '🏁',
    title: 'Capstone Backend: lên kế hoạch và scaffold',
    duration: 25,
    prerequisites: ['backend-w23-l3'],
    skills: ['programming'],
    outcomes: ['Scope được một capstone API production-style', 'Scaffold project với đủ layer đã học qua 7 tuần'],
    theory: [
      {
        h: 'Capstone không phải bài tập mới — là ráp lại 7 tuần đã học',
        text:
          'Bạn đã học: C# cơ bản (17) → routing/DI (18) → EF Core (19) → validation/logging (20) → auth (21) → async/testing (22) → Docker/CI (23). Capstone là lúc **ráp tất cả vào một API thật**, không học thêm concept mới.',
      },
      {
        h: 'Chọn scope vừa đủ: Job Tracker hoặc Room Measurement API',
        text:
          'Room Measurement API khớp trực tiếp với WIL project của bạn (§9 CLAUDE.md) — ưu tiên chọn nó nếu muốn một công đôi việc. Scope tối thiểu production-style: 1 entity chính có quan hệ 1-N, CRUD đầy đủ, validation, auth cho ít nhất 1 action, logging, test, Docker.',
        note: {
          kind: 'warn',
          text: 'Đừng cố nhồi thêm feature mới (ví dụ real-time, upload file). Deliverable của tuần 24 là **hoàn thiện và đáng tin**, không phải "nhiều tính năng".',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'scope', meaning: 'phạm vi của project', example: 'Keep the capstone scope realistic for one week.' },
        { term: 'scaffold', meaning: 'dựng khung project ban đầu', example: 'Scaffold the project structure before writing features.' },
        { term: 'production-style', meaning: 'theo chuẩn gần với thật', example: 'A production-style API has validation and logging.' },
        { term: 'minimum viable', meaning: 'tối thiểu nhưng dùng được', example: 'This is the minimum viable version of the API.' },
        { term: 'deliverable', meaning: 'thứ phải giao/hoàn thành', example: 'The deliverable is a working API with tests.' },
      ],
      sentence: {
        en: 'I am choosing the Room Measurement API because it matches my WIL project, so the work doubles as real progress.',
        vi: 'Tôi chọn Room Measurement API vì nó khớp với project WIL của tôi, nên công sức này tính luôn vào tiến độ thật.',
      },
      workplaceTask: 'Viết 2 câu tiếng Anh: bạn chọn Job Tracker hay Room Measurement API, và scope tối thiểu bạn đặt ra là gì.',
      taskHint: 'Mẫu: "I chose the Room Measurement API. My minimum scope is CRUD for Room and Floor, JWT auth for delete, logging, and one Docker container."',
      minWords: 24,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Mục tiêu chính của capstone tuần 24 là gì?',
        options: [
          'Ráp lại các kỹ năng đã học 7 tuần thành một API hoàn thiện, không học concept mới',
          'Học thêm một framework hoàn toàn mới',
          'Viết API có nhiều feature nhất có thể',
          'Chỉ cần chạy được, không cần test hay validation',
        ],
        answer: 0,
        explain: 'Capstone là bài kiểm tra tổng hợp — giá trị nằm ở việc ráp đúng những gì đã học, không phải học thêm thứ mới.',
        hint: ['7 tuần trước đã dạy concept mới liên tục — tuần capstone có nên tiếp tục như vậy không?'],
      },
      {
        type: 'tf',
        skill: 'programming',
        prompt: 'Thêm nhiều feature mới (real-time, upload file...) sẽ làm capstone tốt hơn.',
        answer: false,
        explain: 'Sai theo chủ đích của bài — deliverable là "hoàn thiện và đáng tin" với đúng scope đã học, không phải nhồi thêm feature ngoài phạm vi 8 tuần.',
        hint: ['"Production-style" nghĩa là nhiều feature, hay nghĩa là làm tốt những gì cần làm?'],
      },
      {
        type: 'match',
        skill: 'programming',
        prompt: 'Nối tuần học với phần nó đóng góp vào capstone.',
        pairs: [
          { a: 'Tuần 19 (EF Core)', b: 'Entity và quan hệ 1-N trong database' },
          { a: 'Tuần 20 (validation/logging)', b: 'Request validate đúng, log có structured data' },
          { a: 'Tuần 21 (auth)', b: 'Ít nhất một action yêu cầu quyền' },
          { a: 'Tuần 23 (Docker/CI)', b: 'Chạy được trong container, test tự động trên CI' },
        ],
        explain: 'Capstone không phải việc mới — mỗi phần của nó map trực tiếp tới một tuần bạn vừa học.',
        hint: ['Thử nối từng tuần với đúng việc nó dạy, rồi xem phần nào của capstone dùng tới nó.'],
      },
      {
        type: 'fill',
        skill: 'programming',
        prompt: 'Điền đúng từ: capstone nên ưu tiên sự ___ hơn là số lượng feature.',
        template: 'Deliverable tuần 24 ưu tiên sự ___ , không phải số lượng feature.',
        blanks: [{ options: ['hoàn thiện và đáng tin', 'phức tạp', 'mới lạ', 'to lớn'], answer: 0 }],
        explain: 'Đúng như theory: scope nhỏ nhưng làm chắc (có test, validation, auth, log, Docker) tốt hơn nhiều feature mà không có cái nào chắc.',
        hint: ['Từ nào xuất hiện nguyên văn trong phần cảnh báo của theory?'],
      },
    ],
    lab: {
      task:
        'Chọn Job Tracker hoặc Room Measurement API. Viết scope 1 trang: entity chính + quan hệ, danh sách endpoint CRUD, endpoint nào cần auth, và scaffold project (dotnet new webapi + entity + DbContext cơ bản đã chạy được).',
      why: 'Scope rõ từ đầu tránh việc lan man giữa tuần — đúng kỷ luật mà mọi sprint thật đều cần.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán scope 1 trang và xác nhận project scaffold chạy được (dotnet run thành công)',
      checklist: [
        'Chọn rõ 1 trong 2 project, không phân vân giữa chừng',
        'Scope liệt kê đủ entity, endpoint, và endpoint cần auth',
        'Project scaffold chạy được, không lỗi',
        'Scope thực tế trong phạm vi 1 tuần, không quá tải',
      ],
    },
    resources: [],
  },

  {
    id: 'backend-w24-l2',
    track: 'backend',
    week: 24,
    icon: '🏁',
    title: 'Capstone Backend: ship và review',
    duration: 25,
    prerequisites: ['backend-w24-l1'],
    skills: ['programming'],
    outcomes: ['Hoàn thiện capstone đủ các lớp đã học', 'Tự review capstone bằng checklist production-style'],
    theory: [
      {
        h: 'Ship nghĩa là gì ở bài này',
        text:
          '"Ship" không nhất thiết là deploy lên cloud (đó là tuần 29). Ở đây, ship nghĩa là: code đã đẩy lên GitHub, CI chạy xanh, README giải thích cách chạy, và bạn **tự giải thích được** từng quyết định thiết kế — đúng tinh thần "Cổng Understand" ở §5.3 CLAUDE.md.',
      },
      {
        h: 'Checklist review production-style',
        text:
          'Trước khi gọi là "xong", tự hỏi: Entity có validation chưa? Có endpoint nào quên check auth? Log có structured data hay chỉ print string? Test có cả 3 loại (happy path/edge case/unauthorized) chưa? Docker build có chạy được không? CI có xanh không?',
        note: {
          kind: 'info',
          text: 'Checklist này chính là tóm tắt lại 7 tuần 17–23. Nếu thiếu một mục, quay lại đúng bài của tuần đó để ôn, đừng đoán.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'ship', meaning: 'hoàn thành và đưa ra sử dụng được', example: 'We shipped the API with tests and a README.' },
        { term: 'README', meaning: 'file hướng dẫn chạy project', example: 'The README explains how to run the API locally.' },
        { term: 'self-review', meaning: 'tự xem lại công việc của mình', example: 'Self-review catches many issues before anyone else sees them.' },
        { term: 'checklist', meaning: 'danh sách kiểm tra', example: 'Go through the checklist before calling it done.' },
        { term: 'portfolio piece', meaning: 'tác phẩm trong portfolio', example: 'This capstone becomes a portfolio piece.' },
      ],
      sentence: {
        en: 'Before calling it done, I went through the checklist and found one endpoint missing an authorization check.',
        vi: 'Trước khi gọi là xong, tôi rà lại checklist và phát hiện một endpoint thiếu kiểm tra authorization.',
      },
      workplaceTask: 'Viết 2 câu tiếng Anh: rà checklist, bạn tìm thấy thiếu gì, và bạn đã sửa thế nào.',
      taskHint: 'Mẫu: "I found that the delete endpoint had no authorization check. I fixed it by adding [Authorize(Roles = \\"Admin\\")] and wrote a test for it."',
      minWords: 24,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'programming',
        prompt: '"Ship" ở capstone tuần 24 nghĩa là gì?',
        options: [
          'Code lên GitHub, CI xanh, README rõ ràng, và tự giải thích được quyết định thiết kế',
          'Deploy lên cloud production thật',
          'Có nhiều người dùng thử',
          'Code dài hơn 1000 dòng',
        ],
        answer: 0,
        explain: 'Deploy thật là tuần 29 (Giai đoạn C). Ship ở đây là hoàn thiện, giải thích được, và chứng minh bằng CI/test — đúng Cổng Understand.',
        hint: ['Deploy production đã được lên lịch ở tuần nào trong roadmap?'],
      },
      {
        type: 'tf',
        skill: 'programming',
        prompt: 'Pass hết test đã đủ để gọi capstone là "xong" theo CLAUDE.md §5.3.',
        answer: false,
        explain: 'Sai — §5.3 nói rõ "pass test chưa phải là xong", cần giải thích được (Cổng Understand) mới tính mastered. Nguyên tắc này áp dụng cho cả capstone, không chỉ Code Lab.',
        hint: ['CLAUDE.md §5 mục 3 nói gì về việc pass test?'],
      },
      {
        type: 'order',
        skill: 'programming',
        prompt: 'Sắp đúng thứ tự review trước khi gọi capstone là xong.',
        lines: [
          'Chạy lại toàn bộ test, xác nhận pass hết',
          'Rà checklist: validation, auth, logging, Docker, CI',
          'Viết/đã có README giải thích cách chạy',
          'Tự giải thích bằng lời mỗi quyết định thiết kế chính',
        ],
        explain: 'Test pass là điều kiện cần nhưng chưa đủ — checklist, README, và tự giải thích mới hoàn tất "Cổng Understand".',
        hint: ['Pass test có phải bước cuối cùng, hay còn vài bước sau nó?'],
      },
      {
        type: 'bug',
        skill: 'programming',
        prompt: 'README này không đủ để người khác chạy được project. Thiếu gì?',
        code: ['# Job Tracker API', '', 'Một API quản lý job bằng ASP.NET Core và EF Core.'],
        answer: 2,
        explain: 'README chỉ mô tả project, thiếu hướng dẫn cách chạy thật (ví dụ: cần .NET version nào, lệnh `dotnet run`, cách setup database hoặc docker-compose up).',
        hint: ['Người khác clone repo này về, họ biết phải làm gì để chạy được không?'],
      },
    ],
    lab: {
      task:
        'Hoàn thiện capstone: đủ CRUD + validation + auth cho ít nhất 1 action + structured logging + tối thiểu 3 test (happy/edge/unauthorized) + Dockerfile chạy được + CI xanh trên GitHub Actions. Viết README hướng dẫn chạy. Rà checklist và tự giải thích 3 quyết định thiết kế chính bằng lời của bạn.',
      why: 'Đây là deliverable cuối của track Backend — portfolio piece đầu tiên bạn có thể đưa thẳng vào CV khi ứng tuyển internship.',
      runner: 'local',
      evidenceType: 'url',
      evidencePrompt: 'Dán link GitHub repo (CI đang xanh) và tóm tắt 3 quyết định thiết kế bạn tự giải thích được',
      checklist: [
        'CRUD đầy đủ cho entity chính, có validation',
        'Ít nhất 1 action yêu cầu đúng auth/role',
        'Logging dùng ILogger structured, không Console.WriteLine',
        'Tối thiểu 3 test: happy path, edge case, unauthorized — đều pass',
        'Dockerfile build/run được, CI trên GitHub Actions chạy xanh',
        'README đủ để người khác tự chạy được project',
        'Tự giải thích được 3 quyết định thiết kế chính, không chỉ copy lý thuyết',
      ],
    },
    resources: [],
  },
];

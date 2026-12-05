/* ==========================================================================
   foundation-a.js — Giai đoạn 0, tuần 1–4 (Absolute Beginner Foundation)

   Quy tắc biên soạn cho giai đoạn này (roadmap §3):
   - Giả định người học CHƯA biết gì. Giải thích từ đầu: file là gì, terminal
     là gì, biến là gì, hàm dùng để làm gì.
   - Mỗi theory page tối đa ~180 từ, một khái niệm.
   - Code example tối đa 8 dòng trong tuần 1–2.
   - Không dùng Big-O, framework, architecture hay jargon chưa giải thích.
   - Bài tập theo chuỗi: chọn đáp án → sắp xếp code → điền một dòng →
     sửa bug → tự viết function.
   ========================================================================== */

export const FOUNDATION_A = [
  /* =====================================================================
     TUẦN 1 — Máy tính, file/folder, editor, chạy chương trình
     Kết quả bắt buộc: tạo file và chạy `Hello, Phat!`
     ===================================================================== */
  {
    id: 'f-w1-l1',
    week: 1,
    icon: '🤖',
    title: 'Máy tính làm gì khi "chạy code"?',
    duration: 20,
    prerequisites: [],
    skills: ['programming'],
    outcomes: [
      'Nói được chương trình là một danh sách lệnh chạy theo thứ tự',
      'Phân biệt được "viết code" và "chạy code"',
    ],
    theory: [
      {
        h: 'Chương trình chỉ là một danh sách việc cần làm',
        text:
          'Hãy tưởng tượng bạn viết giấy nhắn cho em trai:\n' +
          '• Lấy gạo ra\n' +
          '• Vo gạo\n' +
          '• Bấm nút nấu\n\n' +
          'Em trai làm **đúng thứ tự, đúng từng chữ**, không tự suy diễn. Nếu bạn viết "bấm nút nấu" trước "vo gạo", em vẫn làm y như thế — và cơm sẽ sai.\n\n' +
          'Máy tính cũng vậy. Một **chương trình** (program) là danh sách lệnh, chạy từ trên xuống dưới, từng dòng một. Máy không đoán ý bạn. Nó không biết bạn "định" nói gì. Nó chỉ làm đúng những gì có trên giấy.\n\n' +
          'Đây là tin tốt: khi chương trình sai, không phải máy "bị lỗi ngẫu nhiên". Gần như luôn là vì danh sách lệnh của mình chưa đúng. Nghĩa là mình sửa được.',
        terms: ['program = chương trình', 'instruction = lệnh'],
      },
      {
        h: 'Viết code và chạy code là hai việc khác nhau',
        text:
          'Có hai hành động rất khác nhau mà người mới thường gộp lại:\n\n' +
          '**Viết code** — bạn gõ chữ vào một file. Lúc này không có gì xảy ra cả. Giống như viết giấy nhắn: tờ giấy nằm đó, chưa ai làm gì.\n\n' +
          '**Chạy code** (run) — bạn yêu cầu máy đọc file đó và làm theo. Lúc này mới có kết quả.\n\n' +
          'Vậy nên lần đầu gõ code mà "không thấy gì xảy ra" là chuyện bình thường: bạn mới viết, chưa chạy.',
        code: 'print("Xin chào")',
        codeLabel: 'Một chương trình Python 1 dòng',
        note: {
          kind: 'info',
          text: 'Dòng trên **ra lệnh**: in chữ "Xin chào" ra màn hình. `print` nghĩa là "in ra". Chữ trong ngoặc kép là nội dung cần in.',
        },
      },
      {
        h: 'Vì sao chúng ta dùng Python trước',
        text:
          'Python là ngôn ngữ đọc gần giống tiếng Anh thường, nên bạn dành sức cho **cách suy nghĩ** thay vì cho dấu chấm phẩy.\n\n' +
          'So sánh cùng một việc "in ra một dòng chữ":',
        code:
          '# Python\nprint("Hello")\n\n// JavaScript\nconsole.log("Hello");',
        codeLabel: 'Cùng một ý, hai ngôn ngữ',
        note: {
          kind: 'tip',
          text: 'Sau này bạn sẽ học thêm JavaScript, SQL và C#. Khái niệm giống nhau; chỉ cách viết khác. Học chắc một ngôn ngữ trước là nhanh nhất.',
        },
      },
    ],
    english: {
      intro: 'Toàn bộ nghề này dùng tiếng Anh. Mỗi bài bạn lấy 5 từ dùng thật, không học từ vựng rời rạc.',
      vocabulary: [
        { term: 'run', meaning: 'chạy (chương trình)', example: 'Run the program and check the output.' },
        { term: 'program', meaning: 'chương trình', example: 'This program prints one line.' },
        { term: 'output', meaning: 'kết quả in ra', example: 'The output is "Hello".' },
        { term: 'line', meaning: 'dòng (code)', example: 'The error is on line 3.' },
        { term: 'print', meaning: 'in ra màn hình', example: 'Use print to show a message.' },
      ],
      sentence: {
        en: 'I wrote the program, then I ran it and checked the output.',
        vi: 'Tôi đã viết chương trình, rồi chạy nó và kiểm tra kết quả in ra.',
      },
      workplaceTask:
        'Viết 1 câu tiếng Anh nói bạn vừa làm gì trong bài này. Dùng ít nhất 2 từ trong danh sách trên.',
      taskHint: 'Mẫu: "Today I learned that a program is a list of instructions. I ran my first line of code."',
      minWords: 8,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Một "chương trình" là gì?',
        options: [
          'Một danh sách lệnh mà máy làm theo đúng thứ tự',
          'Một chiếc máy tính đời mới',
          'Một trang web',
          'Một loại file ảnh',
        ],
        answer: 0,
        explain: 'Chương trình là danh sách lệnh. Máy đọc từ trên xuống và làm đúng từng dòng, không tự đoán ý bạn.',
        hint: ['Nghĩ tới ví dụ tờ giấy nhắn nấu cơm.', 'Nó là một *danh sách* của cái gì?'],
      },
      {
        type: 'tf',
        skill: 'programming',
        prompt: 'Gõ code vào file xong là chương trình đã chạy rồi.',
        answer: false,
        explain: 'Viết code chỉ là lưu chữ vào file. Phải **chạy** (run) thì máy mới thực sự làm theo.',
        hint: ['Tờ giấy nhắn tự nấu cơm được không?'],
      },
      {
        type: 'out',
        skill: 'programming',
        prompt: 'Chương trình này in ra gì?',
        code: 'print("Ken")',
        options: ['Ken', '"Ken"', 'print("Ken")', 'Không in gì'],
        answer: 0,
        explain: 'Dấu ngoặc kép chỉ để đánh dấu "đây là chữ". Khi in ra, dấu ngoặc kép không xuất hiện.',
        hint: ['Ngoặc kép là bao bì, không phải nội dung.'],
      },
      {
        type: 'order',
        skill: 'programming',
        prompt: 'Sắp xếp để chương trình in ra "1" rồi "2" rồi "3".',
        lines: ['print("1")', 'print("2")', 'print("3")'],
        answer: [0, 1, 2],
        explain: 'Code chạy từ trên xuống dưới. Thứ tự dòng chính là thứ tự kết quả.',
        hint: ['Máy đọc từ dòng đầu tiên trở xuống.'],
      },
      {
        type: 'mc',
        skill: 'english',
        prompt: 'Trong câu "Check the output", từ *output* nghĩa là gì?',
        options: ['Kết quả chương trình in ra', 'Bàn phím', 'Tên file', 'Lỗi'],
        answer: 0,
        explain: 'Output = kết quả đi ra từ chương trình. Ngược lại là input (dữ liệu đưa vào).',
        hint: ['"out" = ra ngoài.'],
      },
    ],
    lab: {
      task: 'Viết ra giấy (hoặc notes) 5 bước bạn làm mỗi sáng, theo đúng thứ tự.',
      why: 'Trước khi ra lệnh cho máy, bạn cần quen với việc chia một việc thành các bước rõ ràng, đúng thứ tự.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán 5 bước của bạn vào đây',
      checklist: [
        'Có đúng 5 bước, mỗi bước một dòng',
        'Các bước đúng thứ tự thực tế',
        'Mỗi bước là một hành động cụ thể (không phải "chuẩn bị đi học")',
      ],
    },
    resources: [],
  },

  {
    id: 'f-w1-l2',
    week: 1,
    icon: '📁',
    title: 'File và folder — code của bạn sống ở đâu',
    duration: 20,
    prerequisites: ['f-w1-l1'],
    skills: ['programming', 'linux'],
    outcomes: [
      'Giải thích file, folder và đường dẫn (path)',
      'Biết phần mở rộng .py nghĩa là gì',
    ],
    theory: [
      {
        h: 'File là một tờ giấy, folder là một cái cặp',
        text:
          '**File** là một mẩu dữ liệu có tên, nằm trên ổ đĩa. Ảnh là file. Bài tập Word là file. Code của bạn cũng là file — chỉ là file chứa chữ.\n\n' +
          '**Folder** (thư mục) là cái cặp đựng file. Folder đựng được folder khác, nên bạn có nhiều lớp lồng nhau.\n\n' +
          '**Path** (đường dẫn) là địa chỉ chỉ đúng một file, giống địa chỉ nhà:',
        code:
          '/Users/ken/projects/hello/main.py\n│       │   │        │     └── tên file\n│       │   │        └── folder dự án\n│       │   └── folder chứa các dự án\n│       └── folder của bạn\n└── gốc ổ đĩa',
        codeLabel: 'Đọc một path từ phải sang trái',
        note: {
          kind: 'tip',
          text: 'Trên Windows path dùng dấu `\\` và bắt đầu bằng `C:\\`. Ý nghĩa giống nhau.',
        },
      },
      {
        h: 'Phần mở rộng cho biết file chứa gì',
        text:
          'Phần sau dấu chấm cuối cùng gọi là **extension** (phần mở rộng). Nó là lời nhắn cho máy và cho người: "nội dung bên trong thuộc loại này".\n\n' +
          '• `.py` → code Python\n' +
          '• `.js` → code JavaScript\n' +
          '• `.sql` → câu lệnh SQL\n' +
          '• `.md` → văn bản Markdown (README thường là `.md`)\n' +
          '• `.txt` → chữ thuần\n\n' +
          'Đổi tên `baitap.txt` thành `baitap.py` **không** biến nó thành chương trình chạy được — nội dung bên trong vẫn phải là code Python đúng. Extension chỉ là cái nhãn dán.',
        note: {
          kind: 'warn',
          text: 'Windows mặc định **ẩn** phần mở rộng. Hãy bật "File name extensions" trong View, nếu không bạn sẽ vô tình tạo `main.py.txt` và không hiểu vì sao chạy không được.',
        },
      },
      {
        h: 'Một dự án nhỏ nên trông thế nào',
        text:
          'Từ hôm nay, mỗi bài tập là một **folder riêng**, không phải một file nằm lẫn trong Downloads. Nhờ vậy sau này bạn thêm Git và README vào đúng chỗ.',
        code:
          'hello/\n├── main.py        # code chính\n└── README.md      # ghi chú: dự án này làm gì',
        codeLabel: 'Cấu trúc tối giản',
        note: {
          kind: 'info',
          text: 'Tên folder nên không dấu, không khoảng trắng: dùng `expense-tracker` thay vì `Quản lý chi tiêu`. Terminal và Git sẽ đỡ rắc rối.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'file', meaning: 'tệp tin', example: 'Open the file main.py.' },
        { term: 'folder / directory', meaning: 'thư mục', example: 'Create a new folder for this project.' },
        { term: 'path', meaning: 'đường dẫn', example: 'What is the full path to your file?' },
        { term: 'extension', meaning: 'phần mở rộng', example: 'The .py extension means Python.' },
        { term: 'save', meaning: 'lưu', example: 'Save the file before you run it.' },
      ],
      sentence: {
        en: 'I created a new folder and saved the file as main.py.',
        vi: 'Tôi đã tạo một thư mục mới và lưu file với tên main.py.',
      },
      workplaceTask: 'Viết 1 câu tiếng Anh mô tả bạn vừa tạo folder và file gì, dùng từ *folder* và *file*.',
      taskHint: 'Mẫu: "I created a folder called hello and saved a file named main.py inside it."',
      minWords: 8,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Trong path `/Users/ken/hello/main.py`, phần nào là tên file?',
        options: ['main.py', 'hello', 'ken', '/Users'],
        answer: 0,
        explain: 'Phần cuối cùng, sau dấu `/` cuối, là tên file. Tất cả phần trước là chuỗi folder lồng nhau.',
        hint: ['Đọc từ phải sang trái.'],
      },
      {
        type: 'match',
        skill: 'programming',
        prompt: 'Nối phần mở rộng với loại nội dung.',
        pairs: [
          { a: '.py', b: 'Python' },
          { a: '.js', b: 'JavaScript' },
          { a: '.sql', b: 'Câu lệnh SQL' },
          { a: '.md', b: 'Markdown / README' },
        ],
        explain: 'Extension là nhãn cho biết bên trong là loại nội dung gì.',
        hint: ['`.md` thường dùng cho file README.'],
      },
      {
        type: 'tf',
        skill: 'programming',
        prompt: 'Đổi tên `ghichu.txt` thành `ghichu.py` sẽ làm nó trở thành chương trình Python chạy được.',
        answer: false,
        explain: 'Extension chỉ là nhãn. Nội dung bên trong vẫn phải là code Python hợp lệ mới chạy được.',
        hint: ['Dán nhãn "thuốc" lên lọ nước có biến nước thành thuốc không?'],
      },
      {
        type: 'mc',
        skill: 'linux',
        prompt: 'Tên folder nào an toàn nhất cho một dự án code?',
        options: ['expense-tracker', 'Quản lý chi tiêu', 'My Project (new)', 'bài tập #1'],
        answer: 0,
        explain: 'Không dấu, không khoảng trắng, không ký tự đặc biệt. Terminal và Git xử lý tên như vậy dễ nhất.',
        hint: ['Khoảng trắng và dấu tiếng Việt gây rắc rối trong terminal.'],
      },
      {
        type: 'fill',
        skill: 'programming',
        prompt: 'Điền phần mở rộng đúng cho file code Python.',
        template: 'main___',
        blanks: [{ options: ['.py', '.python', '.pt', '.pyth'], answer: 0 }],
        explain: 'Python dùng `.py`. Không phải `.python`.',
        hint: ['Chỉ 2 chữ cái sau dấu chấm.'],
      },
    ],
    lab: {
      task: 'Trên máy của bạn: tạo folder `hello`, bên trong tạo file rỗng tên `main.py`.',
      why: 'Mọi bài sau này đều bắt đầu bằng việc này. Làm cho đến khi thành phản xạ.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán đường dẫn đầy đủ (full path) tới file main.py của bạn',
      verify: [
        { path: 'hello', type: 'dir' },
        { path: 'hello/main.py', type: 'file' },
      ],
      checklist: [
        'Đã tạo folder tên `hello`',
        'Bên trong có file `main.py`',
        'Thấy rõ phần mở rộng `.py` (Windows: đã bật hiện extension)',
        'Folder không nằm trong Downloads',
      ],
    },
    resources: [],
  },

  {
    id: 'f-w1-l3',
    week: 1,
    icon: '⌨️',
    title: 'Editor và terminal — hai cửa sổ bạn dùng mỗi ngày',
    duration: 20,
    prerequisites: ['f-w1-l2'],
    skills: ['programming', 'linux'],
    outcomes: [
      'Phân biệt editor và terminal',
      'Dùng được pwd, ls/dir, cd để di chuyển',
    ],
    theory: [
      {
        h: 'Editor để viết. Terminal để ra lệnh.',
        text:
          'Người mới hay nghĩ "lập trình" là một ứng dụng duy nhất. Thực tế bạn luôn mở **hai** cửa sổ:\n\n' +
          '**Editor** — nơi bạn gõ code. Giống Word nhưng dành cho code: tô màu từ khoá, đánh số dòng, báo lỗi chính tả code. Ta dùng **VS Code** vì miễn phí và phổ biến nhất trong công việc thật.\n\n' +
          '**Terminal** — một cửa sổ bạn **gõ lệnh bằng chữ** thay vì bấm chuột. Bạn dùng nó để chạy chương trình, cài thư viện, và sau này dùng Git.\n\n' +
          'Terminal nhìn đáng sợ vì nó không có nút bấm. Nhưng nó chỉ là một ô nhập: bạn gõ một lệnh, bấm Enter, nó trả lời. Hết.',
        note: {
          kind: 'info',
          text: 'Terminal còn được gọi là **command line**, **shell**, hoặc trên Windows là **PowerShell** / **Command Prompt**. Cùng ý tưởng.',
        },
      },
      {
        h: 'Ba lệnh đầu tiên: tôi đang ở đâu, có gì, đi đâu',
        text:
          'Terminal luôn "đứng" trong một folder. Mọi lệnh bạn gõ áp dụng cho folder đó. Nên câu hỏi đầu tiên luôn là: *tôi đang đứng ở đâu?*',
        code:
          'pwd          # macOS/Linux: tôi đang ở folder nào?\ncd            # Windows: tôi đang ở folder nào?\n\nls            # macOS/Linux: liệt kê file ở đây\ndir           # Windows: liệt kê file ở đây\n\ncd hello      # đi VÀO folder hello\ncd ..         # đi RA folder cha',
        codeLabel: 'Ba lệnh dùng cả đời',
        note: {
          kind: 'tip',
          text: '`cd` viết tắt của *change directory*. `pwd` là *print working directory*. `ls` là *list*. Biết từ gốc thì dễ nhớ hơn học thuộc.',
        },
      },
      {
        h: 'Một thói quen tiết kiệm rất nhiều thời gian',
        text:
          'Trong VS Code, mở folder dự án bằng **File → Open Folder**, rồi mở terminal tích hợp bằng **Ctrl + `** (dấu huyền, cạnh số 1). Terminal đó tự động đứng sẵn trong folder dự án.\n\n' +
          'Nhờ vậy bạn không phải `cd` lòng vòng, và lỗi "không tìm thấy file" giảm đi rất nhiều — vì lỗi đó thường chỉ là: bạn đang đứng sai folder.',
        note: {
          kind: 'warn',
          text: 'Khi terminal báo `No such file or directory`, đừng sửa code. Hãy gõ `pwd` và `ls` trước: 9/10 lần là bạn đứng sai chỗ.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'terminal / command line', meaning: 'cửa sổ dòng lệnh', example: 'Open the terminal in VS Code.' },
        { term: 'command', meaning: 'lệnh', example: 'Run this command in the terminal.' },
        { term: 'directory', meaning: 'thư mục', example: 'Change directory with cd.' },
        { term: 'install', meaning: 'cài đặt', example: 'Install Python from the official website.' },
        { term: 'current', meaning: 'hiện tại', example: 'What is your current directory?' },
      ],
      sentence: {
        en: 'I opened the terminal and ran pwd to check my current directory.',
        vi: 'Tôi đã mở terminal và chạy pwd để kiểm tra thư mục hiện tại.',
      },
      workplaceTask: 'Viết 1 câu tiếng Anh nói bạn đã chạy lệnh gì trong terminal và thấy kết quả gì.',
      taskHint: 'Mẫu: "I ran ls in the terminal and I could see main.py in the current directory."',
      minWords: 9,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'linux',
        prompt: 'Bạn muốn biết terminal đang đứng ở folder nào (macOS/Linux). Lệnh nào?',
        options: ['pwd', 'ls', 'cd ..', 'print'],
        answer: 0,
        explain: '`pwd` = print working directory → in ra folder hiện tại.',
        hint: ['Chữ đầu của "print working directory".'],
      },
      {
        type: 'mc',
        skill: 'linux',
        prompt: 'Bạn đang ở `/Users/ken/projects`. Gõ `cd ..` thì đi đến đâu?',
        options: ['/Users/ken', '/Users/ken/projects/..', '/Users', 'Không đi đâu'],
        answer: 0,
        explain: '`..` nghĩa là folder cha. Từ `projects` lùi một bậc là `/Users/ken`.',
        hint: ['Hai dấu chấm = lùi một bậc.'],
      },
      {
        type: 'match',
        skill: 'linux',
        prompt: 'Nối lệnh với việc nó làm.',
        pairs: [
          { a: 'pwd', b: 'In folder hiện tại' },
          { a: 'ls', b: 'Liệt kê file' },
          { a: 'cd hello', b: 'Vào folder hello' },
          { a: 'cd ..', b: 'Ra folder cha' },
        ],
        explain: 'Bốn lệnh này chiếm phần lớn việc di chuyển hằng ngày trong terminal.',
        hint: ['`cd` luôn là "đi tới".'],
      },
      {
        type: 'mc',
        skill: 'linux',
        prompt: 'Terminal báo `No such file or directory` khi bạn chạy `python main.py`. Việc nên làm ĐẦU TIÊN?',
        options: [
          'Gõ `ls` để xem main.py có thật ở đây không',
          'Viết lại toàn bộ code',
          'Cài lại Python',
          'Đổi tên file thành main.txt',
        ],
        answer: 0,
        explain: 'Lỗi này nói về **vị trí**, không phải về code. Kiểm tra bạn có đang đứng đúng folder không.',
        hint: ['Máy đang nói "tôi không thấy file đó ở đây".'],
      },
      {
        type: 'tf',
        skill: 'programming',
        prompt: 'Editor và terminal là hai cửa sổ khác nhau, thường dùng cùng lúc.',
        answer: true,
        explain: 'Editor để viết code, terminal để chạy nó. VS Code cho bạn mở cả hai trong một cửa sổ.',
        hint: null,
      },
    ],
    lab: {
      task: 'Cài VS Code và Python. Mở folder `hello` bằng VS Code, mở terminal tích hợp, chạy `pwd` (hoặc `cd` trên Windows) và `ls` (hoặc `dir`).',
      why: 'Đây là môi trường bạn sẽ dùng suốt 32 tuần. Cài một lần, dùng mãi.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán kết quả của lệnh pwd/cd và ls/dir',
      checklist: [
        'VS Code đã cài và mở được folder `hello`',
        'Python đã cài (`python --version` hoặc `python3 --version` trả ra số phiên bản)',
        'Mở được terminal tích hợp trong VS Code',
        '`ls`/`dir` nhìn thấy file `main.py`',
      ],
      /* Kiểm tra tự động folder/file có thật không — bắt buộc phải qua mới ship
         được (mission.js: lab.verify && !M.verifyOk thì chặn nút "Đã ship").
         App không với tới được máy thật của người học, nên verify chạy trên
         workspace giả lập (mọi máy) hoặc folder thật (Chrome/Edge desktop). */
      verify: [
        { path: 'hello', type: 'dir', hint: 'Gõ `mkdir hello` (hoặc tạo folder "hello" bằng VS Code)' },
        { path: 'hello/main.py', type: 'file', hint: 'Gõ `touch hello/main.py` (hoặc tạo file main.py bên trong folder hello)' },
      ],
    },
    resources: [],
  },

  {
    id: 'f-w1-l4',
    week: 1,
    icon: '🎉',
    title: 'Chạy chương trình đầu tiên: Hello, Phat!',
    duration: 20,
    prerequisites: ['f-w1-l3'],
    skills: ['programming', 'english'],
    outcomes: [
      'Chạy được một file Python từ terminal',
      'Đọc được lỗi SyntaxError đơn giản',
    ],
    theory: [
      {
        h: 'Ba bước: viết → lưu → chạy',
        text:
          'Mở `main.py` trong VS Code, gõ đúng một dòng, **lưu lại** (Ctrl+S / Cmd+S), rồi quay sang terminal và chạy.',
        code: 'print("Hello, Phat!")',
        codeLabel: 'main.py',
        note: {
          kind: 'warn',
          text: 'Chưa lưu thì terminal vẫn chạy bản cũ. "Tôi sửa rồi mà không thấy thay đổi" hầu như luôn là chưa bấm lưu.',
        },
      },
      {
        h: 'Lệnh để chạy',
        text:
          'Trong terminal, đứng trong folder `hello`:',
        code:
          'python main.py       # Windows\npython3 main.py      # macOS / Linux\n\n# Kết quả mong đợi:\nHello, Phat!',
        codeLabel: 'Chạy file',
        note: {
          kind: 'tip',
          text: 'Nếu `python` báo không tìm thấy, thử `python3`. Hai tên này tồn tại vì lý do lịch sử; máy bạn có thể chỉ có một.',
        },
      },
      {
        h: 'Lỗi đầu tiên không phải thất bại',
        text:
          'Thiếu một dấu ngoặc thì Python dừng và báo:',
        code:
          'print("Hello, Phat!"\n\n# SyntaxError: unexpected EOF while parsing',
        codeLabel: 'Thiếu ngoặc đóng',
        note: {
          kind: 'info',
          text: '**SyntaxError** = lỗi *cú pháp*: câu chưa đúng ngữ pháp của Python, nên nó chưa chạy dòng nào cả. Thường là thiếu `)`, thiếu `"`, hoặc thiếu `:`. Hãy đọc số dòng mà lỗi chỉ ra, rồi soi đúng dòng đó.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'error', meaning: 'lỗi', example: 'I got an error on line 1.' },
        { term: 'syntax', meaning: 'cú pháp', example: 'A SyntaxError means the syntax is wrong.' },
        { term: 'missing', meaning: 'bị thiếu', example: 'A closing bracket is missing.' },
        { term: 'expected', meaning: 'mong đợi / kết quả dự kiến', example: 'The expected output is "Hello".' },
        { term: 'fix', meaning: 'sửa', example: 'I fixed the error and ran it again.' },
      ],
      sentence: {
        en: 'I got a SyntaxError because a closing bracket was missing, then I fixed it.',
        vi: 'Tôi bị lỗi cú pháp vì thiếu dấu ngoặc đóng, sau đó tôi đã sửa.',
      },
      workplaceTask:
        'Viết 2 câu tiếng Anh theo mẫu bug report ngắn: câu 1 nói lỗi gì, câu 2 nói bạn sửa thế nào.',
      taskHint: 'Mẫu: "I got a SyntaxError on line 1. A closing bracket was missing, so I added it and the program ran."',
      minWords: 12,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Lệnh nào chạy file `main.py`?',
        options: ['python main.py', 'run main.py', 'main.py start', 'open main.py'],
        answer: 0,
        explain: 'Bạn gọi Python và đưa cho nó tên file: `python main.py` (hoặc `python3` trên macOS/Linux).',
        hint: ['Gọi tên ngôn ngữ trước, rồi tên file.'],
      },
      {
        type: 'bug',
        skill: 'programming',
        prompt: 'Chương trình này báo SyntaxError. Dòng nào sai?',
        code: ['print("Hello")', 'print("World"', 'print("!")'],
        answer: 1,
        explain: 'Dòng 2 thiếu dấu `)` đóng. Python đọc đến cuối file mà vẫn chưa thấy ngoặc đóng nên báo lỗi.',
        hint: ['Đếm số ngoặc mở và ngoặc đóng trên từng dòng.'],
      },
      {
        type: 'fill',
        skill: 'programming',
        prompt: 'Hoàn thành dòng code để in ra: Hello, Phat!',
        template: 'print(___)',
        blanks: [{ options: ['"Hello, Phat!"', 'Hello, Phat!', "Hello, Phat!'", '(Hello, Phat!)'], answer: 0 }],
        explain: 'Chữ cần in phải nằm trong một cặp dấu ngoặc kép (hoặc cặp nháy đơn) khớp nhau.',
        hint: ['Chữ phải được bọc trong cặp dấu giống nhau ở hai đầu.'],
      },
      {
        type: 'out',
        skill: 'programming',
        prompt: 'Chương trình in ra gì?',
        code: 'print("Hello")\nprint("Phat")',
        options: ['Hello\nPhat', 'HelloPhat', 'Hello Phat', 'Phat\nHello'],
        answer: 0,
        explain: 'Mỗi lệnh `print` in một dòng riêng, theo đúng thứ tự từ trên xuống.',
        hint: ['Mỗi print xuống dòng một lần.'],
      },
      {
        type: 'mc',
        skill: 'english',
        prompt: '"A closing bracket is missing" nghĩa là gì?',
        options: ['Thiếu một dấu ngoặc đóng', 'Có thêm một dấu ngoặc', 'Dấu ngoặc viết sai màu', 'File bị mất'],
        answer: 0,
        explain: 'missing = bị thiếu; closing bracket = dấu ngoặc đóng.',
        hint: ['missing = thiếu.'],
      },
    ],
    lab: {
      task: 'Chạy được `Hello, Phat!` từ terminal. Sau đó cố tình xoá một dấu `)`, chạy lại để xem lỗi, rồi sửa lại cho chạy đúng.',
      why: 'Kết quả bắt buộc của tuần 1. Chủ động tạo lỗi một lần giúp bạn không sợ lỗi về sau.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán kết quả terminal: cả dòng lỗi lúc sai và dòng Hello, Phat! lúc đúng',
      checklist: [
        'Terminal in ra đúng `Hello, Phat!`',
        'Đã thấy và đọc được một SyntaxError thật',
        'Đã tự sửa lỗi đó và chạy lại thành công',
        'Hiểu rằng phải lưu file trước khi chạy',
      ],
    },
    resources: [],
  },

  /* =====================================================================
     TUẦN 2 — Biến, kiểu dữ liệu, input/output
     Kết quả bắt buộc: chương trình tính tuổi và đổi đơn vị
     ===================================================================== */
  {
    id: 'f-w2-l1',
    week: 2,
    icon: '📦',
    title: 'Biến — cái hộp có tên',
    duration: 20,
    prerequisites: ['f-w1-l4'],
    skills: ['programming'],
    outcomes: ['Tạo và gán lại giá trị cho biến', 'Đặt tên biến đúng quy tắc'],
    theory: [
      {
        h: 'Vì sao cần biến',
        text:
          'Không có biến, bạn phải viết lại cùng một giá trị ở mọi nơi:',
        code:
          'print("Chào Ken")\nprint("Ken, bạn 20 tuổi")\nprint("Tạm biệt Ken")',
        codeLabel: 'Lặp lại "Ken" ba lần',
        note: {
          kind: 'bad',
          text: 'Nếu tên đổi thành "Phat", bạn phải sửa 3 chỗ. Sửa 2 chỗ, quên 1 chỗ — đó chính là cách bug sinh ra.',
        },
      },
      {
        h: 'Biến là cái hộp có tên',
        text:
          '**Biến** (variable) là một cái tên bạn đặt cho một giá trị. Dấu `=` nghĩa là **"gán vào"** — không phải "bằng nhau" như trong toán.\n\n' +
          'Đọc dòng `name = "Ken"` là: *"đặt giá trị "Ken" vào cái hộp tên là name"*.',
        code:
          'name = "Ken"\nage = 20\n\nprint(name)      # Ken\nprint(age)       # 20',
        codeLabel: 'Tạo và dùng biến',
        note: {
          kind: 'tip',
          text: 'Trong `print(name)` không có ngoặc kép, nên Python hiểu `name` là **tên hộp** và in giá trị bên trong. Nếu viết `print("name")` thì nó in đúng chữ "name".',
        },
      },
      {
        h: 'Gán lại: hộp chỉ giữ giá trị mới nhất',
        text:
          'Một biến chỉ chứa **một** giá trị tại một thời điểm. Gán lại thì giá trị cũ bị thay thế.',
        code:
          'x = 10\nprint(x)    # 10\n\nx = 20\nprint(x)    # 20  (10 mất rồi)',
        codeLabel: 'Gán lại',
        note: {
          kind: 'warn',
          text: 'Quy tắc đặt tên: bắt đầu bằng chữ cái hoặc `_`, **không** bắt đầu bằng số, không khoảng trắng, phân biệt hoa–thường (`name` khác `Name`). Dùng `snake_case`: `first_name`, `total_price`.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'variable', meaning: 'biến', example: 'Store the name in a variable.' },
        { term: 'value', meaning: 'giá trị', example: 'The value of age is 20.' },
        { term: 'assign', meaning: 'gán', example: 'Assign 20 to the variable age.' },
        { term: 'store', meaning: 'lưu trữ', example: 'This variable stores the user name.' },
        { term: 'name', meaning: 'tên (biến)', example: 'Use a clear variable name.' },
      ],
      sentence: {
        en: 'I assigned the value 20 to a variable called age.',
        vi: 'Tôi đã gán giá trị 20 cho một biến tên là age.',
      },
      workplaceTask: 'Viết 1 câu tiếng Anh nói bạn tạo biến gì và nó lưu cái gì.',
      taskHint: 'Mẫu: "I created a variable named total_price to store the final amount."',
      minWords: 8,
    },
    math: null,
    exercises: [
      {
        type: 'out',
        skill: 'programming',
        prompt: 'Chương trình in ra gì?',
        code: 'x = 5\nx = 9\nprint(x)',
        options: ['9', '5', '5 9', '14'],
        answer: 0,
        explain: 'Dòng 2 ghi đè giá trị cũ. Biến chỉ giữ giá trị gán gần nhất.',
        hint: ['Hộp chỉ chứa được một thứ cùng lúc.'],
      },
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Tên biến nào KHÔNG hợp lệ trong Python?',
        options: ['2name', '_name', 'name2', 'first_name'],
        answer: 0,
        explain: 'Tên biến không được bắt đầu bằng số. `name2` thì được vì số nằm ở sau.',
        hint: ['Xem ký tự đầu tiên của mỗi tên.'],
      },
      {
        type: 'out',
        skill: 'programming',
        prompt: 'Chương trình in ra gì?',
        code: 'name = "Ken"\nprint("name")',
        options: ['name', 'Ken', '"name"', 'Lỗi'],
        answer: 0,
        explain: 'Có ngoặc kép nên Python in đúng chữ `name`. Muốn in giá trị thì bỏ ngoặc kép: `print(name)`.',
        hint: ['Ngoặc kép biến mọi thứ bên trong thành chữ thường.'],
      },
      {
        type: 'order',
        skill: 'programming',
        prompt: 'Sắp xếp để chương trình in ra `Ken`.',
        lines: ['name = "Ken"', 'print(name)'],
        answer: [0, 1],
        explain: 'Phải gán giá trị trước khi dùng. Dùng biến chưa tạo sẽ gây NameError.',
        hint: ['Phải có hộp trước, mới lấy đồ trong hộp ra được.'],
      },
      {
        type: 'bug',
        skill: 'programming',
        prompt: 'Chương trình báo `NameError: name is not defined`. Dòng nào gây lỗi?',
        code: ['print(city)', 'city = "Adelaide"'],
        answer: 0,
        explain: 'Dòng 1 dùng `city` trước khi nó được tạo ở dòng 2. Code chạy từ trên xuống, nên phải gán trước, dùng sau.',
        hint: ['Code chạy theo thứ tự nào?'],
      },
    ],
    lab: {
      task: 'Sửa `main.py`: tạo biến `name` và `age`, rồi in ra 2 dòng dùng các biến đó. Sau đó đổi giá trị biến `name` và chạy lại — chỉ sửa đúng 1 chỗ.',
      why: 'Đây là lý do biến tồn tại: đổi một chỗ, cả chương trình đổi theo.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán code main.py của bạn',
      checklist: [
        'Có ít nhất 2 biến',
        'Dùng biến trong print (không viết lại giá trị bằng tay)',
        'Đổi tên chỉ cần sửa 1 dòng',
        'Tên biến dùng snake_case và không bắt đầu bằng số',
      ],
    },
    resources: [],
  },

  {
    id: 'f-w2-l2',
    week: 2,
    icon: '🔤',
    title: 'Kiểu dữ liệu — số, chữ và đúng/sai',
    duration: 20,
    prerequisites: ['f-w2-l1'],
    skills: ['programming'],
    outcomes: ['Phân biệt int, float, str, bool', 'Hiểu vì sao "20" khác 20'],
    theory: [
      {
        h: 'Bốn loại giá trị cơ bản',
        text:
          'Mọi giá trị đều có một **kiểu** (type). Kiểu quyết định bạn làm được gì với nó.',
        code:
          'age = 20          # int   — số nguyên\nheight = 1.75     # float — số thập phân\nname = "Ken"      # str   — chuỗi chữ\nis_student = True # bool  — True hoặc False',
        codeLabel: 'Bốn kiểu bạn gặp mỗi ngày',
        note: {
          kind: 'info',
          text: '`str` viết tắt của *string* — "sợi chữ". `bool` lấy từ tên nhà toán học Boole, chỉ có đúng 2 giá trị: `True` và `False` (viết hoa chữ đầu).',
        },
      },
      {
        h: '"20" và 20 không giống nhau',
        text:
          'Đây là nguồn gây bug phổ biến nhất của người mới. Dấu ngoặc kép biến số thành **chữ**, và chữ thì không cộng được như số.',
        code:
          'print(20 + 5)        # 25   (số + số)\nprint("20" + "5")    # 205  (nối chữ!)\nprint("20" + 5)      # TypeError',
        codeLabel: 'Cùng nhìn giống nhau, hành xử khác nhau',
        note: {
          kind: 'warn',
          text: '**TypeError** = lỗi *kiểu*: bạn yêu cầu một việc mà kiểu đó không làm được. Python từ chối đoán ý bạn, và như thế là tốt.',
        },
      },
      {
        h: 'Kiểm tra và đổi kiểu',
        text:
          'Khi không chắc, hỏi Python bằng `type()`. Khi cần đổi, dùng `int()`, `float()`, `str()`.',
        code:
          'print(type(20))      # <class \'int\'>\n\nprint(int("20") + 5) # 25\nprint("Tuổi: " + str(20))  # Tuổi: 20',
        codeLabel: 'type() và ép kiểu',
        note: {
          kind: 'tip',
          text: '`int("abc")` sẽ lỗi ValueError, vì "abc" không phải số. **ValueError** = kiểu đúng nhưng *giá trị* không dùng được.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'type', meaning: 'kiểu dữ liệu', example: 'What is the type of this value?' },
        { term: 'string', meaning: 'chuỗi chữ', example: 'The name is a string.' },
        { term: 'integer', meaning: 'số nguyên', example: 'Age must be an integer.' },
        { term: 'convert', meaning: 'chuyển đổi', example: 'Convert the string to an integer.' },
        { term: 'invalid', meaning: 'không hợp lệ', example: 'That is an invalid value.' },
      ],
      sentence: {
        en: 'I converted the string to an integer before adding it.',
        vi: 'Tôi đã chuyển chuỗi thành số nguyên trước khi cộng.',
      },
      workplaceTask: 'Viết 1 câu tiếng Anh giải thích vì sao `"20" + 5` bị lỗi.',
      taskHint: 'Mẫu: "This fails because "20" is a string and 5 is an integer, so Python cannot add them."',
      minWords: 10,
    },
    math: {
      intuition:
        'int và float khác nhau ở chỗ float có phần thập phân. Khi chia bằng `/`, Python luôn cho float — kể cả khi chia hết.',
      code: 'print(10 / 2)    # 5.0   (float)\nprint(10 // 2)   # 5     (int, chia lấy nguyên)\nprint(10 % 3)    # 1     (phần dư)',
      check: '`7 // 2` cho kết quả gì?',
      checkOptions: ['3', '3.5', '4', '1'],
      checkAnswer: 0,
      checkExplain: '`//` bỏ phần thập phân, giữ lại phần nguyên: 7 chia 2 được 3 (dư 1).',
    },
    exercises: [
      {
        type: 'out',
        skill: 'programming',
        prompt: 'Chương trình in ra gì?',
        code: 'print("3" + "4")',
        options: ['34', '7', '"34"', 'TypeError'],
        answer: 0,
        explain: 'Cả hai đều là string, nên `+` nối chúng lại thành "34" thay vì cộng số.',
        hint: ['Có ngoặc kép → đây là chữ, không phải số.'],
      },
      {
        type: 'match',
        skill: 'programming',
        prompt: 'Nối giá trị với kiểu của nó.',
        pairs: [
          { a: '42', b: 'int' },
          { a: '3.14', b: 'float' },
          { a: '"hello"', b: 'str' },
          { a: 'True', b: 'bool' },
        ],
        explain: 'Ngoặc kép → str. Có dấu chấm thập phân → float. True/False → bool.',
        hint: ['Tìm dấu hiệu nhận biết: ngoặc kép, dấu chấm, chữ True.'],
      },
      {
        type: 'mc',
        skill: 'programming',
        prompt: '`int("5") + 5` cho kết quả gì?',
        options: ['10', '55', 'TypeError', '"55"'],
        answer: 0,
        explain: '`int("5")` đổi chuỗi "5" thành số 5, nên 5 + 5 = 10.',
        hint: ['int() làm gì với chuỗi "5"?'],
      },
      {
        type: 'fill',
        skill: 'programming',
        prompt: 'Sửa để in ra `Tuổi: 20` mà không bị lỗi.',
        template: 'print("Tuổi: " + ___(20))',
        blanks: [{ options: ['str', 'int', 'float', 'bool'], answer: 0 }],
        explain: 'Muốn nối với chuỗi thì phải đổi số thành chuỗi bằng `str()`.',
        hint: ['Bên trái dấu + là chữ, nên bên phải cũng phải là chữ.'],
      },
      {
        type: 'bug',
        skill: 'programming',
        prompt: 'Code báo `TypeError`. Dòng nào gây lỗi?',
        code: ['age = "20"', 'next_year = age + 1', 'print(next_year)'],
        answer: 1,
        explain: '`age` là string "20" (do có ngoặc kép ở dòng 1), nên cộng với số 1 bị lỗi. Sửa: `int(age) + 1`.',
        hint: ['Kiểm tra kiểu của `age` ở dòng 1.'],
      },
    ],
    lab: {
      task: 'Viết chương trình tạo 4 biến, mỗi biến một kiểu (int, float, str, bool), rồi in ra cả giá trị và `type()` của từng biến.',
      why: 'Thấy tận mắt 4 kiểu giúp bạn đọc lỗi TypeError nhanh hơn rất nhiều về sau.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán kết quả terminal (8 dòng: 4 giá trị + 4 kiểu)',
      checklist: [
        'Có đúng 4 biến với 4 kiểu khác nhau',
        'In ra cả giá trị và type() của từng biến',
        'Chương trình chạy không lỗi',
      ],
    },
    resources: [],
  },

  {
    id: 'f-w2-l3',
    week: 2,
    icon: '💬',
    title: 'input() — nói chuyện với người dùng',
    duration: 20,
    prerequisites: ['f-w2-l2'],
    skills: ['programming'],
    outcomes: ['Nhận dữ liệu từ người dùng bằng input()', 'Biết input() luôn trả về string'],
    theory: [
      {
        h: 'input() dừng chương trình và chờ bạn gõ',
        text:
          'Tới giờ chương trình của bạn chỉ nói. Giờ nó biết **nghe**.\n\n' +
          '`input()` làm ba việc: in ra câu hỏi, **dừng lại chờ** người dùng gõ và bấm Enter, rồi trả về những gì đã gõ.',
        code:
          'name = input("Tên bạn là gì? ")\nprint("Chào " + name)',
        codeLabel: 'Hỏi và trả lời',
        note: {
          kind: 'info',
          text: 'Chú ý khoảng trắng cuối câu hỏi: `"Tên bạn là gì? "`. Nhờ nó, con trỏ không dán sát vào dấu `?`.',
        },
      },
      {
        h: 'Cái bẫy lớn nhất: input() LUÔN trả về string',
        text:
          'Dù người dùng gõ `20`, bạn nhận được chuỗi `"20"`, không phải số 20.',
        code:
          'age = input("Tuổi? ")   # gõ 20 → age là "20"\nprint(age + 1)          # TypeError!',
        codeLabel: 'Lỗi kinh điển',
        note: {
          kind: 'warn',
          text: 'Luôn bọc `int()` quanh input khi bạn cần số: `age = int(input("Tuổi? "))`. Đọc từ trong ra ngoài: input lấy chữ → int đổi thành số.',
        },
      },
      {
        h: 'Viết lại cho đúng',
        text:
          'Khi đã đổi kiểu, phép tính hoạt động bình thường:',
        code:
          'age = int(input("Tuổi? "))\nnext_year = age + 1\n\nprint("Sang năm bạn " + str(next_year))',
        codeLabel: 'Có đổi kiểu ở cả hai đầu',
        note: {
          kind: 'tip',
          text: 'Nếu người dùng gõ "hai mươi" thì `int()` sẽ lỗi ValueError. Tuần 7 bạn sẽ học cách xử lý tình huống đó. Giờ cứ giả định người dùng gõ đúng.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'input', meaning: 'dữ liệu đưa vào', example: 'Read the user input.' },
        { term: 'user', meaning: 'người dùng', example: 'Ask the user for a number.' },
        { term: 'prompt', meaning: 'câu nhắc nhập', example: 'The prompt asks for a name.' },
        { term: 'enter', meaning: 'nhập vào', example: 'Enter your age and press Enter.' },
        { term: 'always', meaning: 'luôn luôn', example: 'input() always returns a string.' },
      ],
      sentence: {
        en: 'input() always returns a string, so I convert it to an integer first.',
        vi: 'input() luôn trả về chuỗi, nên tôi chuyển nó thành số nguyên trước.',
      },
      workplaceTask: 'Viết 1 câu tiếng Anh nhắc một bạn mới về cái bẫy của input().',
      taskHint: 'Mẫu: "Remember that input() always returns a string, so wrap it in int() when you need a number."',
      minWords: 10,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Người dùng gõ `7`. Giá trị của `x = input("Số? ")` là gì?',
        options: ['"7" (string)', '7 (int)', '7.0 (float)', 'None'],
        answer: 0,
        explain: '`input()` luôn trả về string, dù người dùng gõ chữ số.',
        hint: ['Chữ "always" trong bài có ý nghĩa gì?'],
      },
      {
        type: 'bug',
        skill: 'programming',
        prompt: 'Code báo TypeError khi người dùng gõ 10. Dòng nào cần sửa?',
        code: ['n = input("Số? ")', 'print(n * 2)', ''],
        answer: 0,
        explain: '`n` là string nên `n * 2` cho "1010" chứ không phải 20. Sửa dòng 1 thành `n = int(input("Số? "))`.',
        hint: ['Lỗi nằm ở chỗ *tạo ra* giá trị, không phải chỗ dùng nó.'],
      },
      {
        type: 'fill',
        skill: 'programming',
        prompt: 'Hoàn thành để nhận một số nguyên từ người dùng.',
        template: 'age = ___(input("Tuổi? "))',
        blanks: [{ options: ['int', 'str', 'print', 'float'], answer: 0 }],
        explain: '`int()` bọc ngoài `input()` để đổi chuỗi nhận được thành số nguyên.',
        hint: ['Bạn cần số nguyên — integer.'],
      },
      {
        type: 'order',
        skill: 'programming',
        prompt: 'Sắp xếp chương trình hỏi tuổi và in ra tuổi sang năm.',
        lines: [
          'age = int(input("Tuổi? "))',
          'next_year = age + 1',
          'print("Sang năm: " + str(next_year))',
        ],
        answer: [0, 1, 2],
        explain: 'Nhận dữ liệu → tính toán → in kết quả. Đây là khuôn mẫu của gần như mọi chương trình nhỏ.',
        hint: ['Không tính được trước khi có dữ liệu.'],
      },
      {
        type: 'out',
        skill: 'programming',
        prompt: 'Người dùng gõ `5`. Chương trình in ra gì?',
        code: 'n = input("Số? ")\nprint(n + n)',
        options: ['55', '10', '5', 'TypeError'],
        answer: 0,
        explain: '`n` là chuỗi "5", nên `+` nối hai chuỗi thành "55".',
        hint: ['Cộng hai chuỗi là nối, không phải tính tổng.'],
      },
    ],
    lab: {
      task: 'Viết chương trình hỏi tên và năm sinh, rồi in ra: `Chào <tên>, bạn <tuổi> tuổi.` (dùng 2026 làm năm hiện tại).',
      why: 'Đây là nửa đầu của kết quả bắt buộc tuần 2.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán code và kết quả khi bạn chạy thử',
      checklist: [
        'Dùng input() hai lần (tên và năm sinh)',
        'Có int() quanh input năm sinh',
        'Tính tuổi bằng phép trừ, không viết sẵn kết quả',
        'Chạy thử với số của chính bạn và ra kết quả đúng',
      ],
    },
    resources: [],
  },

  {
    id: 'f-w2-l4',
    week: 2,
    icon: '🛠️',
    title: 'Mini project: máy tính tuổi và đổi đơn vị',
    duration: 25,
    prerequisites: ['f-w2-l3'],
    skills: ['programming', 'math'],
    outcomes: [
      'Ghép biến, kiểu dữ liệu và input thành một chương trình hoàn chỉnh',
      'Dùng f-string để in kết quả gọn hơn',
    ],
    theory: [
      {
        h: 'f-string: cách in gọn hơn nhiều',
        text:
          'Nối chuỗi bằng `+` và `str()` rất mỏi. Python có cách ngắn hơn: thêm chữ `f` trước dấu ngoặc kép, rồi đặt biến trong `{}`.',
        code:
          'name = "Ken"\nage = 20\n\n# Cách cũ\nprint("Chào " + name + ", " + str(age) + " tuổi")\n\n# f-string\nprint(f"Chào {name}, {age} tuổi")',
        codeLabel: 'Hai cách, cùng kết quả',
        note: {
          kind: 'tip',
          text: 'Trong `{}` bạn đặt được cả phép tính: `f"Sang năm {age + 1}"`. Không cần `str()` nữa — f-string tự lo.',
        },
      },
      {
        h: 'Đổi đơn vị chỉ là một phép nhân',
        text:
          'Phần thứ hai của project: đổi đơn vị. Bản chất là nhân với một hệ số.',
        code:
          'km = float(input("Số km? "))\nmiles = km * 0.621371\n\nprint(f"{km} km = {miles} miles")',
        codeLabel: 'km sang miles',
        note: {
          kind: 'info',
          text: 'Dùng `float()` thay `int()` vì người dùng có thể gõ `5.5`. `float` nhận cả số nguyên lẫn số thập phân.',
        },
      },
      {
        h: 'Làm tròn cho dễ đọc',
        text:
          '`5.5 km = 3.4175405 miles` đọc rất khó. `round(số, số_chữ_số)` giải quyết việc này.',
        code:
          'miles = 3.4175405\n\nprint(round(miles, 2))        # 3.42\nprint(f"{miles:.2f} miles")   # 3.42 miles',
        codeLabel: 'Hai cách làm tròn',
        note: {
          kind: 'tip',
          text: '`:.2f` bên trong f-string nghĩa là "hiện 2 chữ số thập phân". Rất hay dùng khi in tiền và số đo.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'convert', meaning: 'quy đổi', example: 'Convert kilometres to miles.' },
        { term: 'round', meaning: 'làm tròn', example: 'Round the result to 2 decimals.' },
        { term: 'decimal', meaning: 'thập phân', example: 'Show two decimal places.' },
        { term: 'result', meaning: 'kết quả', example: 'Print the final result.' },
        { term: 'unit', meaning: 'đơn vị', example: 'Always show the unit after the number.' },
      ],
      sentence: {
        en: 'The program converts kilometres to miles and rounds the result to two decimals.',
        vi: 'Chương trình quy đổi kilômét sang dặm và làm tròn kết quả tới hai chữ số thập phân.',
      },
      workplaceTask:
        'Viết 2–3 câu tiếng Anh mô tả chương trình bạn vừa làm — kiểu như phần mô tả trong README.',
      taskHint: 'Mẫu: "This small program asks the user for a birth year and a distance in kilometres. It prints the user age and the distance in miles, rounded to two decimals."',
      minWords: 18,
    },
    math: {
      intuition:
        'Đổi đơn vị = nhân với hệ số. 1 km ≈ 0.621371 miles, nên n km = n × 0.621371 miles. Đổi ngược lại thì chia — hoặc nhân với nghịch đảo.',
      code: 'km = 10\nmiles = km * 0.621371      # 6.21371\nback = miles / 0.621371    # 10.0',
      check: '20 km xấp xỉ bao nhiêu miles?',
      checkOptions: ['12.4', '32.2', '20.6', '6.2'],
      checkAnswer: 0,
      checkExplain: '20 × 0.621371 ≈ 12.43. Hệ số nhỏ hơn 1 nên số miles luôn nhỏ hơn số km.',
    },
    exercises: [
      {
        type: 'out',
        skill: 'programming',
        prompt: 'Chương trình in ra gì?',
        code: 'n = 7\nprint(f"Số {n} và {n * 2}")',
        options: ['Số 7 và 14', 'Số {n} và {n * 2}', 'Số 7 và 7 * 2', 'Lỗi'],
        answer: 0,
        explain: 'f-string thay `{n}` bằng 7 và tính luôn `{n * 2}` thành 14.',
        hint: ['Chữ f trước ngoặc kép bật chế độ thay thế trong {}.'],
      },
      {
        type: 'fill',
        skill: 'programming',
        prompt: 'Hoàn thành f-string để in ra `3.14`.',
        template: 'pi = 3.14159\nprint(f"{pi___}")',
        blanks: [{ options: [':.2f', ':2', '.2', ':.2'], answer: 0 }],
        explain: '`:.2f` = hiển thị dạng số thực với 2 chữ số thập phân.',
        hint: ['Cần dấu hai chấm, dấu chấm, số chữ số, rồi chữ f.'],
      },
      {
        type: 'bug',
        skill: 'programming',
        prompt: 'Chương trình in ra `{km} km` thay vì giá trị. Dòng nào sai?',
        code: ['km = 5', 'print("{km} km")', ''],
        answer: 1,
        explain: 'Thiếu chữ `f` trước dấu ngoặc kép. Phải là `print(f"{km} km")`.',
        hint: ['So sánh với ví dụ f-string trong bài.'],
      },
      {
        type: 'order',
        skill: 'programming',
        prompt: 'Sắp xếp chương trình đổi km sang miles và làm tròn.',
        lines: [
          'km = float(input("Số km? "))',
          'miles = km * 0.621371',
          'print(f"{km} km = {miles:.2f} miles")',
        ],
        answer: [0, 1, 2],
        explain: 'Nhận dữ liệu → tính → in. Khuôn mẫu input-process-output.',
        hint: ['Phải có km trước khi nhân.'],
      },
      {
        type: 'mc',
        skill: 'math',
        prompt: 'Vì sao dùng `float(input(...))` thay vì `int(input(...))` cho số km?',
        options: [
          'Vì người dùng có thể gõ số thập phân như 5.5',
          'Vì float chạy nhanh hơn',
          'Vì int không nhận input',
          'Vì km luôn là số lẻ',
        ],
        answer: 0,
        explain: '`int()` sẽ lỗi với "5.5". `float()` nhận cả số nguyên và số thập phân nên an toàn hơn cho số đo.',
        hint: ['Khoảng cách có bắt buộc là số nguyên không?'],
      },
    ],
    lab: {
      task:
        'Ghép thành một chương trình: hỏi tên, năm sinh và số km. In ra lời chào kèm tuổi, và số km đã đổi sang miles (2 chữ số thập phân). Dùng f-string.',
      why: 'Đây là **kết quả bắt buộc của tuần 2**: chương trình tính tuổi và đổi đơn vị.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán code main.py và kết quả một lần chạy thử',
      checklist: [
        'Dùng 3 input (tên, năm sinh, km)',
        'Đổi kiểu đúng: int cho năm sinh, float cho km',
        'Dùng f-string để in, không nối bằng dấu +',
        'Số miles làm tròn 2 chữ số thập phân',
        'Chạy lại lần 2 với số khác và vẫn đúng',
      ],
    },
    resources: [],
  },

  /* =====================================================================
     TUẦN 3 — Điều kiện và Boolean
     Kết quả bắt buộc: mini app kiểm tra giá/điều kiện
     ===================================================================== */
  {
    id: 'f-w3-l1',
    week: 3,
    icon: '⚖️',
    title: 'True và False — máy tính quyết định thế nào',
    duration: 20,
    prerequisites: ['f-w2-l4'],
    skills: ['programming'],
    outcomes: ['Dùng toán tử so sánh', 'Phân biệt = và =='],
    theory: [
      {
        h: 'Mọi quyết định đều quy về True hoặc False',
        text:
          'Máy tính không "cân nhắc". Nó chỉ kiểm tra một câu hỏi và nhận lại đúng một trong hai giá trị: `True` hoặc `False`.\n\n' +
          'Thử gõ các phép so sánh này và xem Python trả lời:',
        code:
          'print(10 > 5)     # True\nprint(10 < 5)     # False\nprint(10 == 10)   # True\nprint(10 != 10)   # False',
        codeLabel: 'So sánh trả về bool',
        note: {
          kind: 'info',
          text: 'Kết quả của phép so sánh là một giá trị `bool` thật sự — bạn gán được vào biến: `is_adult = age >= 18`.',
        },
      },
      {
        h: '= gán, == so sánh',
        text:
          'Đây là lỗi gõ phổ biến nhất của người mới, và nó gây ra bug rất khó thấy.\n\n' +
          '• `=` → **gán**: "đặt giá trị này vào hộp kia"\n' +
          '• `==` → **so sánh**: "hai bên có bằng nhau không?"',
        code:
          'age = 20        # gán: age giờ là 20\nprint(age == 20)  # so sánh: True\nprint(age == 21)  # so sánh: False',
        codeLabel: 'Một dấu bằng và hai dấu bằng',
        note: {
          kind: 'warn',
          text: 'Trong Python, viết `if age = 20:` sẽ báo SyntaxError ngay — may mắn cho bạn. Ở một số ngôn ngữ khác nó lặng lẽ chạy sai.',
        },
      },
      {
        h: 'Sáu toán tử so sánh',
        text:
          'Nhớ sáu cái này là đủ cho phần lớn công việc:',
        code:
          'a == b    # bằng\na != b    # khác\na > b     # lớn hơn\na < b     # nhỏ hơn\na >= b    # lớn hơn hoặc bằng\na <= b    # nhỏ hơn hoặc bằng',
        codeLabel: 'Bộ sáu',
        note: {
          kind: 'tip',
          text: 'So sánh được cả chuỗi: `"abc" == "abc"` là True. Chuỗi so sánh theo thứ tự chữ cái, và phân biệt hoa–thường: `"Ken" == "ken"` là False.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'condition', meaning: 'điều kiện', example: 'The condition is true.' },
        { term: 'compare', meaning: 'so sánh', example: 'Compare the two values.' },
        { term: 'equal', meaning: 'bằng nhau', example: 'Check if the values are equal.' },
        { term: 'greater than', meaning: 'lớn hơn', example: 'If age is greater than 18…' },
        { term: 'boolean', meaning: 'giá trị đúng/sai', example: 'This returns a boolean.' },
      ],
      sentence: {
        en: 'The condition checks whether the age is greater than or equal to 18.',
        vi: 'Điều kiện kiểm tra xem tuổi có lớn hơn hoặc bằng 18 hay không.',
      },
      workplaceTask: 'Viết 1 câu tiếng Anh giải thích khác biệt giữa `=` và `==`.',
      taskHint: 'Mẫu: "A single equals sign assigns a value, while a double equals sign compares two values."',
      minWords: 12,
    },
    math: {
      intuition:
        'Toán tử so sánh là một hàm nhận 2 số và trả về đúng/sai. Trong toán học ta viết 10 > 5 như một khẳng định; trong code nó là một **phép tính** cho ra True.',
      code: 'x = 7\nprint(x > 5)        # True\nprint(x % 2 == 1)   # True  (x là số lẻ)',
      check: '`8 % 2 == 0` cho kết quả gì?',
      checkOptions: ['True', 'False', '0', '4'],
      checkAnswer: 0,
      checkExplain: '8 chia 2 dư 0, và 0 == 0 là True. Đây là cách kiểm tra số chẵn.',
    },
    exercises: [
      {
        type: 'out',
        skill: 'programming',
        prompt: 'In ra gì?',
        code: 'print(5 != 5)',
        options: ['False', 'True', '0', 'Lỗi'],
        answer: 0,
        explain: '`!=` là "khác nhau". 5 và 5 giống nhau, nên kết quả là False.',
        hint: ['Dấu ! thường mang nghĩa phủ định.'],
      },
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Toán tử nào dùng để SO SÁNH hai giá trị?',
        options: ['==', '=', '=>', '::'],
        answer: 0,
        explain: '`==` so sánh. `=` là gán giá trị.',
        hint: ['Hai dấu bằng.'],
      },
      {
        type: 'match',
        skill: 'programming',
        prompt: 'Nối phép so sánh với kết quả.',
        pairs: [
          { a: '3 > 1', b: 'True' },
          { a: '3 < 1', b: 'False' },
          { a: '"a" == "a"', b: 'True' },
          { a: '"Ken" == "ken"', b: 'False' },
        ],
        explain: 'Chuỗi phân biệt chữ hoa và chữ thường, nên "Ken" khác "ken".',
        hint: ['Để ý chữ hoa ở cặp cuối.'],
      },
      {
        type: 'fill',
        skill: 'programming',
        prompt: 'Điền toán tử kiểm tra tuổi từ 18 trở lên.',
        template: 'is_adult = age ___ 18',
        blanks: [{ options: ['>=', '>', '==', '=<'], answer: 0 }],
        explain: '"Từ 18 trở lên" bao gồm cả 18, nên dùng `>=`. Dùng `>` sẽ loại người 18 tuổi.',
        hint: ['Người đúng 18 tuổi có được tính không?'],
      },
      {
        type: 'bug',
        skill: 'programming',
        prompt: 'Dòng nào sẽ gây SyntaxError?',
        code: ['age = 20', 'print(age == 20)', 'print(age = 20)'],
        answer: 2,
        explain: 'Dòng 3 dùng `=` (gán) ở chỗ cần `==` (so sánh). Python từ chối ngay.',
        hint: ['Đếm số dấu bằng trên mỗi dòng.'],
      },
    ],
    lab: {
      task: 'Viết chương trình hỏi 2 số, rồi in ra kết quả của cả 6 phép so sánh giữa chúng.',
      why: 'Thấy đủ 6 toán tử hoạt động trên số của chính mình giúp nhớ lâu hơn học thuộc bảng.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán kết quả 6 dòng so sánh',
      checklist: [
        'Nhận 2 số từ input và đổi kiểu đúng',
        'In đủ 6 phép so sánh',
        'Mỗi dòng ghi rõ đang so sánh gì (vd: `5 > 3 = True`)',
      ],
    },
    resources: [],
  },

  {
    id: 'f-w3-l2',
    week: 3,
    icon: '🔀',
    title: 'if và else — rẽ nhánh',
    duration: 20,
    prerequisites: ['f-w3-l1'],
    skills: ['programming'],
    outcomes: ['Viết if/else đúng cú pháp', 'Hiểu vai trò của thụt lề trong Python'],
    theory: [
      {
        h: 'if = nếu điều kiện đúng thì làm việc này',
        text:
          'Tới giờ chương trình của bạn chạy thẳng một đường. `if` cho nó khả năng **chọn đường**.',
        code:
          'age = 20\n\nif age >= 18:\n    print("Bạn là người lớn")\n\nprint("Xong")',
        codeLabel: 'if đơn giản',
        note: {
          kind: 'info',
          text: 'Nếu điều kiện là False, Python **bỏ qua** phần thụt lề bên trong và chạy tiếp dòng sau. Dòng "Xong" luôn chạy vì nó không thụt lề.',
        },
      },
      {
        h: 'Hai thứ không được quên: dấu : và thụt lề',
        text:
          'Python dùng **khoảng trắng đầu dòng** để biết dòng nào thuộc về `if`. Các ngôn ngữ khác dùng `{}`; Python dùng thụt lề — nên thụt lề không phải chuyện thẩm mỹ, nó là cú pháp.',
        code:
          'if age >= 18:          # dấu : bắt buộc\n    print("trong if")  # 4 dấu cách → thuộc if\nprint("ngoài if")      # không thụt → luôn chạy',
        codeLabel: 'Thụt lề quyết định phạm vi',
        note: {
          kind: 'warn',
          text: 'Thiếu `:` → SyntaxError. Thụt lề lộn xộn → **IndentationError**. Dùng 4 dấu cách, và để VS Code tự lo bằng cách bấm Tab.',
        },
      },
      {
        h: 'else = ngược lại thì làm việc kia',
        text:
          '`else` chạy khi điều kiện của `if` là False. Đúng một trong hai nhánh sẽ chạy, không bao giờ cả hai.',
        code:
          'age = 15\n\nif age >= 18:\n    print("Được vào")\nelse:\n    print("Chưa đủ tuổi")',
        codeLabel: 'if/else',
        note: {
          kind: 'tip',
          text: '`else` không có điều kiện riêng, nên không có gì sau nó ngoài dấu `:`. Viết `else age < 18:` là sai.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'if / else', meaning: 'nếu / ngược lại', example: 'If the value is empty, else use the default.' },
        { term: 'branch', meaning: 'nhánh rẽ', example: 'This branch runs only for admins.' },
        { term: 'indentation', meaning: 'thụt lề', example: 'Python uses indentation to group code.' },
        { term: 'otherwise', meaning: 'nếu không thì', example: 'Otherwise, show an error message.' },
        { term: 'check', meaning: 'kiểm tra', example: 'Check whether the user is logged in.' },
      ],
      sentence: {
        en: 'If the age is 18 or over, the program allows access; otherwise it shows a message.',
        vi: 'Nếu tuổi từ 18 trở lên, chương trình cho phép truy cập; nếu không thì hiện một thông báo.',
      },
      workplaceTask: 'Viết 1 câu tiếng Anh mô tả một điều kiện trong chương trình của bạn, dùng *if* và *otherwise*.',
      taskHint: 'Mẫu: "If the price is above 100, the program applies a discount; otherwise it keeps the original price."',
      minWords: 12,
    },
    math: null,
    exercises: [
      {
        type: 'out',
        skill: 'programming',
        prompt: 'In ra gì?',
        code: 'x = 3\nif x > 5:\n    print("to")\nelse:\n    print("nho")',
        options: ['nho', 'to', 'to\nnho', 'Không in gì'],
        answer: 0,
        explain: '3 > 5 là False, nên nhánh `else` chạy.',
        hint: ['Kiểm tra điều kiện trước: 3 có lớn hơn 5 không?'],
      },
      {
        type: 'bug',
        skill: 'programming',
        prompt: 'Code báo SyntaxError. Dòng nào sai?',
        code: ['x = 10', 'if x > 5', '    print("ok")'],
        answer: 1,
        explain: 'Dòng 2 thiếu dấu `:` ở cuối. Mọi `if`, `else`, `for`, `while`, `def` đều cần dấu `:`.',
        hint: ['So sánh với ví dụ trong bài — thiếu một ký tự.'],
      },
      {
        type: 'out',
        skill: 'programming',
        prompt: 'In ra gì?',
        code: 'x = 1\nif x > 5:\n    print("A")\nprint("B")',
        options: ['B', 'A', 'A\nB', 'Không in gì'],
        answer: 0,
        explain: 'Điều kiện False nên "A" bị bỏ qua. "B" không thụt lề nên không thuộc `if` và vẫn chạy.',
        hint: ['Dòng nào thụt lề, dòng nào không?'],
      },
      {
        type: 'order',
        skill: 'programming',
        prompt: 'Sắp xếp để in "Đạt" khi điểm >= 50, ngược lại in "Chưa đạt".',
        lines: ['if score >= 50:', '    print("Đạt")', 'else:', '    print("Chưa đạt")'],
        answer: [0, 1, 2, 3],
        explain: '`if` + điều kiện, phần thân thụt lề, rồi `else:` ngang hàng với `if`, rồi phần thân của else.',
        hint: ['`else` phải thẳng hàng với `if`, không thụt vào.'],
      },
      {
        type: 'fill',
        skill: 'programming',
        prompt: 'Điền từ khoá cho nhánh còn lại.',
        template: 'if ok:\n    print("yes")\n___:\n    print("no")',
        blanks: [{ options: ['else', 'elif', 'otherwise', 'end'], answer: 0 }],
        explain: '`else` là nhánh chạy khi điều kiện `if` False. Python không có từ khoá `otherwise`.',
        hint: ['Từ khoá Python, không phải từ tiếng Anh thường.'],
      },
    ],
    lab: {
      task: 'Viết chương trình hỏi điểm (0–100) và in ra "Đạt" nếu >= 50, ngược lại in "Chưa đạt" kèm số điểm còn thiếu.',
      why: 'Lần đầu chương trình của bạn phản ứng khác nhau với dữ liệu khác nhau.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán code và kết quả 2 lần chạy (một lần đạt, một lần chưa đạt)',
      checklist: [
        'Có if và else',
        'Dấu `:` và thụt lề đúng',
        'Nhánh chưa đạt tính được số điểm còn thiếu',
        'Đã chạy thử cả hai nhánh',
      ],
    },
    resources: [],
  },

  {
    id: 'f-w3-l3',
    week: 3,
    icon: '🪜',
    title: 'elif — nhiều hơn hai lựa chọn',
    duration: 20,
    prerequisites: ['f-w3-l2'],
    skills: ['programming'],
    outcomes: ['Dùng elif cho nhiều nhánh', 'Hiểu thứ tự kiểm tra điều kiện'],
    theory: [
      {
        h: 'elif = "nếu không thì nếu"',
        text:
          'Khi có ba lựa chọn trở lên, bạn cần `elif` (viết tắt của *else if*).',
        code:
          'score = 85\n\nif score >= 90:\n    print("A")\nelif score >= 80:\n    print("B")\nelse:\n    print("C")',
        codeLabel: 'Ba nhánh',
        note: {
          kind: 'info',
          text: 'Chuỗi này chạy từ trên xuống và **dừng ngay** ở điều kiện đúng đầu tiên. 85 không >= 90, nhưng >= 80 → in "B" rồi bỏ qua phần còn lại.',
        },
      },
      {
        h: 'Thứ tự rất quan trọng',
        text:
          'Vì chỉ nhánh đúng đầu tiên chạy, đặt sai thứ tự sẽ cho kết quả sai dù mọi điều kiện đều "hợp lý".',
        code:
          'score = 95\n\nif score >= 50:      # 95 >= 50 → True!\n    print("Đạt")      # in ở đây rồi dừng\nelif score >= 90:    # không bao giờ tới\n    print("Xuất sắc")',
        codeLabel: 'Thứ tự sai làm nhánh sau vô dụng',
        note: {
          kind: 'warn',
          text: 'Quy tắc: xếp điều kiện **chặt nhất lên trên**, lỏng nhất xuống dưới. Với điểm số thì đi từ cao xuống thấp.',
        },
      },
      {
        h: 'Bao nhiêu elif cũng được',
        text:
          '`else` là tuỳ chọn, nhưng nên có để bắt mọi trường hợp còn lại — nếu không, có dữ liệu sẽ không khớp nhánh nào và chương trình im lặng.',
        code:
          'if grade == "A":\n    print("Tuyệt")\nelif grade == "B":\n    print("Tốt")\nelif grade == "C":\n    print("Ổn")\nelse:\n    print("Không rõ hạng")',
        codeLabel: 'Chuỗi elif có else bắt mọi trường hợp',
      },
    ],
    english: {
      vocabulary: [
        { term: 'first match', meaning: 'khớp đầu tiên', example: 'Only the first match runs.' },
        { term: 'order', meaning: 'thứ tự', example: 'The order of conditions matters.' },
        { term: 'range', meaning: 'khoảng giá trị', example: 'This covers the range 80 to 89.' },
        { term: 'case', meaning: 'trường hợp', example: 'Handle the default case too.' },
        { term: 'unreachable', meaning: 'không bao giờ chạy tới', example: 'That branch is unreachable.' },
      ],
      sentence: {
        en: 'Only the first matching branch runs, so the order of the conditions matters.',
        vi: 'Chỉ nhánh khớp đầu tiên được chạy, nên thứ tự các điều kiện rất quan trọng.',
      },
      workplaceTask: 'Viết 1 câu tiếng Anh cảnh báo đồng nghiệp rằng một nhánh elif của họ không bao giờ chạy tới.',
      taskHint: 'Mẫu: "The second branch is unreachable because the first condition already covers that range."',
      minWords: 12,
    },
    math: null,
    exercises: [
      {
        type: 'out',
        skill: 'programming',
        prompt: 'In ra gì?',
        code: 'n = 85\nif n >= 90:\n    print("A")\nelif n >= 80:\n    print("B")\nelse:\n    print("C")',
        options: ['B', 'A', 'C', 'B\nC'],
        answer: 0,
        explain: '85 không >= 90, nhưng >= 80 → in "B" và dừng chuỗi.',
        hint: ['Kiểm tra từng điều kiện từ trên xuống.'],
      },
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Trong chuỗi if/elif/else, bao nhiêu nhánh được chạy?',
        options: ['Đúng 1 nhánh', 'Tất cả nhánh đúng', 'Luôn 2 nhánh', 'Tuỳ số elif'],
        answer: 0,
        explain: 'Chuỗi dừng ở điều kiện đúng đầu tiên. Đúng một nhánh chạy (hoặc không nhánh nào nếu không có else và không điều kiện nào đúng).',
        hint: ['"Khớp đầu tiên" nghĩa là gì?'],
      },
      {
        type: 'bug',
        skill: 'programming',
        prompt: 'Với `n = 95`, code in ra "Đạt" thay vì "Xuất sắc". Dòng nào sai thứ tự?',
        code: ['if n >= 50:', '    print("Đạt")', 'elif n >= 90:', '    print("Xuất sắc")'],
        answer: 0,
        explain: 'Điều kiện lỏng `n >= 50` đứng trước nên luôn khớp. Phải đưa `n >= 90` lên trên.',
        hint: ['Điều kiện nào dễ đúng hơn?'],
      },
      {
        type: 'order',
        skill: 'programming',
        prompt: 'Sắp xếp đúng thứ tự để phân loại điểm A / B / C.',
        lines: ['if n >= 90:', '    print("A")', 'elif n >= 80:', '    print("B")', 'else:', '    print("C")'],
        answer: [0, 1, 2, 3, 4, 5],
        explain: 'Chặt nhất (>= 90) lên trên, rồi lỏng dần, cuối cùng là `else` bắt phần còn lại.',
        hint: ['Số lớn nhất kiểm tra trước.'],
      },
      {
        type: 'fill',
        skill: 'programming',
        prompt: 'Điền từ khoá cho nhánh giữa.',
        template: 'if x > 10:\n    print("to")\n___ x > 5:\n    print("vua")\nelse:\n    print("nho")',
        blanks: [{ options: ['elif', 'else if', 'elseif', 'else'], answer: 0 }],
        explain: 'Python viết `elif`, không phải `else if` hay `elseif`.',
        hint: ['Một từ, 4 chữ cái.'],
      },
    ],
    lab: {
      task: 'Viết chương trình hỏi điểm và in hạng theo thang: >=90 A, >=80 B, >=70 C, >=50 D, còn lại F.',
      why: 'Luyện xếp thứ tự điều kiện đúng — lỗi thứ tự là bug rất hay gặp trong công việc thật.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán code và kết quả khi thử các điểm 95, 85, 75, 55, 30',
      checklist: [
        'Có đủ 5 nhánh (if + 3 elif + else)',
        'Thứ tự từ điểm cao xuống thấp',
        'Đã thử cả 5 mức điểm và đều đúng',
        'Không có nhánh nào không bao giờ chạy tới',
      ],
    },
    resources: [],
  },

  {
    id: 'f-w3-l4',
    week: 3,
    icon: '🔗',
    title: 'and, or, not — ghép nhiều điều kiện',
    duration: 25,
    prerequisites: ['f-w3-l3'],
    skills: ['programming', 'math'],
    outcomes: ['Ghép điều kiện bằng and/or/not', 'Ship mini app kiểm tra điều kiện'],
    theory: [
      {
        h: 'Ba từ nối cho điều kiện',
        text:
          'Thực tế ít khi chỉ có một điều kiện. "Đủ 18 tuổi **và** có giấy tờ". "Dưới 13 **hoặc** trên 65".',
        code:
          'age = 20\nhas_id = True\n\nif age >= 18 and has_id:\n    print("Được vào")\n\nif age < 13 or age > 65:\n    print("Giảm giá")\n\nif not has_id:\n    print("Cần giấy tờ")',
        codeLabel: 'and, or, not',
        note: {
          kind: 'info',
          text: '`and` cần **cả hai** đúng. `or` cần **ít nhất một** đúng. `not` đảo ngược: `not True` là False.',
        },
      },
      {
        h: 'Bảng chân lý — học một lần, dùng mãi',
        text:
          'Bạn không cần học thuộc. Chỉ cần nhớ: `and` khó tính, `or` dễ tính.',
        code:
          'True  and True   # True\nTrue  and False  # False\nFalse and False  # False\n\nTrue  or  False  # True\nFalse or  False  # False\n\nnot True         # False',
        codeLabel: 'Bảng chân lý tối giản',
        note: {
          kind: 'tip',
          text: '`and` chỉ True khi mọi thứ True. `or` chỉ False khi mọi thứ False. Dùng ngoặc `()` khi trộn and với or để ý mình được rõ ràng.',
        },
      },
      {
        h: 'Một cách viết rất Python',
        text:
          'Khi kiểm tra một giá trị nằm trong khoảng, Python cho phép viết liền như trong toán:',
        code:
          'age = 25\n\n# Cách thường\nif age >= 18 and age <= 65:\n    print("Tuổi lao động")\n\n# Cách Python\nif 18 <= age <= 65:\n    print("Tuổi lao động")',
        codeLabel: 'So sánh chuỗi',
        note: {
          kind: 'tip',
          text: 'Cách thứ hai đọc gần như tiếng Việt: "18 nhỏ hơn bằng age nhỏ hơn bằng 65". Hầu hết ngôn ngữ khác không cho viết thế.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'both', meaning: 'cả hai', example: 'Both conditions must be true.' },
        { term: 'either', meaning: 'một trong hai', example: 'Either condition is enough.' },
        { term: 'valid', meaning: 'hợp lệ', example: 'The input is valid.' },
        { term: 'eligible', meaning: 'đủ điều kiện', example: 'The user is eligible for a discount.' },
        { term: 'require', meaning: 'yêu cầu / cần', example: 'This requires an ID.' },
      ],
      sentence: {
        en: 'The user is eligible only if both conditions are true.',
        vi: 'Người dùng chỉ đủ điều kiện nếu cả hai điều kiện đều đúng.',
      },
      workplaceTask: 'Viết 2 câu tiếng Anh mô tả quy tắc giảm giá của mini app bạn vừa làm.',
      taskHint: 'Mẫu: "Customers get a 10% discount if they spend more than 100 dollars and they are members. Students under 25 get the same discount without a minimum spend."',
      minWords: 16,
    },
    math: {
      intuition:
        'and/or/not chính là logic Boole trong toán — nền tảng của mọi mạch điện tử và mọi câu WHERE trong SQL sau này. `and` giống phép nhân (1×0=0), `or` giống phép cộng có chặn trên.',
      code: 'print(True and False)  # False  ~ 1 * 0 = 0\nprint(True or False)   # True   ~ 1 + 0 = 1\nprint(not True)        # False  ~ 1 - 1 = 0',
      check: '`(True or False) and not False` cho kết quả gì?',
      checkOptions: ['True', 'False', 'None', 'Lỗi'],
      checkAnswer: 0,
      checkExplain: '`True or False` → True. `not False` → True. `True and True` → True.',
    },
    exercises: [
      {
        type: 'out',
        skill: 'programming',
        prompt: 'In ra gì?',
        code: 'print(True and False)',
        options: ['False', 'True', 'None', 'Lỗi'],
        answer: 0,
        explain: '`and` cần cả hai đúng. Có một False nên kết quả là False.',
        hint: ['`and` khó tính.'],
      },
      {
        type: 'out',
        skill: 'programming',
        prompt: 'In ra gì?',
        code: 'age = 70\nif age < 13 or age > 65:\n    print("giam gia")\nelse:\n    print("gia thuong")',
        options: ['giam gia', 'gia thuong', 'Không in gì', 'Lỗi'],
        answer: 0,
        explain: '70 > 65 là True. `or` chỉ cần một bên đúng, nên điều kiện đúng.',
        hint: ['`or` dễ tính — một bên đúng là đủ.'],
      },
      {
        type: 'match',
        skill: 'math',
        prompt: 'Nối biểu thức với kết quả.',
        pairs: [
          { a: 'True and True', b: 'True' },
          { a: 'True and False', b: 'False' },
          { a: 'False or True', b: 'True' },
          { a: 'not True', b: 'False' },
        ],
        explain: '`and` cần mọi thứ True. `or` cần ít nhất một True. `not` đảo ngược.',
        hint: ['Bắt đầu từ `not` — dễ nhất.'],
      },
      {
        type: 'fill',
        skill: 'programming',
        prompt: 'Điền toán tử: chỉ cho vào khi đủ tuổi VÀ có vé.',
        template: 'if age >= 18 ___ has_ticket:\n    print("Vào được")',
        blanks: [{ options: ['and', 'or', 'not', '+'], answer: 0 }],
        explain: '"VÀ" nghĩa là cả hai phải đúng → dùng `and`.',
        hint: ['Cả hai điều kiện đều bắt buộc.'],
      },
      {
        type: 'bug',
        skill: 'programming',
        prompt: 'App cho cả người 10 tuổi không vé vào. Dòng nào sai?',
        code: ['if age >= 18 or has_ticket:', '    print("Vào được")', 'else:', '    print("Từ chối")'],
        answer: 0,
        explain: 'Dùng `or` nên chỉ cần một điều kiện đúng. Phải dùng `and` để bắt buộc cả hai.',
        hint: ['Toán tử nào đang quá dễ tính?'],
      },
    ],
    lab: {
      task:
        'Mini app kiểm tra giá: hỏi tổng tiền và tuổi khách. Giảm 10% nếu tổng > 100 và khách là thành viên; giảm 10% nếu khách dưới 25 (không cần mức tối thiểu); ngược lại không giảm. In giá cuối.',
      why: '**Kết quả bắt buộc của tuần 3.** Đây là kiểu logic bạn sẽ viết hằng ngày trong backend.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán code và kết quả 3 lần chạy khác nhau',
      checklist: [
        'Dùng cả `and` và `or` ít nhất một lần',
        'Có nhánh không giảm giá',
        'Đã thử 3 trường hợp: được giảm vì chi nhiều, được giảm vì tuổi, không được giảm',
        'Giá cuối in ra làm tròn 2 chữ số thập phân',
      ],
    },
    resources: [],
  },

  /* =====================================================================
     TUẦN 4 — Vòng lặp
     Kết quả bắt buộc: counter, menu và trò chơi đoán số
     ===================================================================== */
  {
    id: 'f-w4-l1',
    week: 4,
    icon: '🔁',
    title: 'for và range — làm lặp lại nhiều lần',
    duration: 20,
    prerequisites: ['f-w3-l4'],
    skills: ['programming'],
    outcomes: ['Dùng for với range()', 'Hiểu vì sao range(3) cho 0, 1, 2'],
    theory: [
      {
        h: 'Copy-paste 100 lần không phải là lập trình',
        text:
          'Muốn in số 1 đến 5, bạn có thể viết 5 dòng `print`. Muốn in 1 đến 1000 thì sao?\n\n' +
          '**Vòng lặp** (loop) nói với máy: "làm việc này nhiều lần".',
        code:
          'for i in range(3):\n    print(i)\n\n# Kết quả:\n# 0\n# 1\n# 2',
        codeLabel: 'Vòng lặp đầu tiên',
        note: {
          kind: 'info',
          text: 'Đọc dòng đầu là: "với mỗi số `i` trong dãy range(3), làm phần thụt lề bên dưới". Phần thân chạy 3 lần, mỗi lần `i` mang một giá trị khác.',
        },
      },
      {
        h: 'range() đếm từ 0 và không lấy số cuối',
        text:
          'Đây là chi tiết làm người mới sai nhiều nhất.',
        code:
          'range(3)        # 0, 1, 2       (3 số, không có 3)\nrange(1, 4)     # 1, 2, 3       (không có 4)\nrange(0, 10, 2) # 0, 2, 4, 6, 8 (bước nhảy 2)',
        codeLabel: 'Ba cách gọi range',
        note: {
          kind: 'warn',
          text: '`range(a, b)` lấy từ `a` đến `b - 1`. Nhớ: **số đầu có, số cuối không**. Muốn in 1..5 thì viết `range(1, 6)`.',
        },
      },
      {
        h: 'Lặp qua cả chuỗi và danh sách',
        text:
          '`for` không chỉ dùng với số. Nó lặp qua bất cứ thứ gì "có nhiều phần tử".',
        code:
          'for c in "Ken":\n    print(c)       # K, e, n\n\nfor fruit in ["táo", "lê"]:\n    print(fruit)   # táo, lê',
        codeLabel: 'Lặp chuỗi và list',
        note: {
          kind: 'tip',
          text: 'Khi cần số thứ tự, dùng `range(len(...))`. Khi chỉ cần giá trị, lặp trực tiếp — gọn và ít lỗi hơn.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'loop', meaning: 'vòng lặp', example: 'This loop runs three times.' },
        { term: 'iterate', meaning: 'lặp qua', example: 'Iterate over the list.' },
        { term: 'repeat', meaning: 'lặp lại', example: 'Repeat the step for each item.' },
        { term: 'item', meaning: 'phần tử', example: 'Print each item in the list.' },
        { term: 'index', meaning: 'chỉ số', example: 'The index starts at zero.' },
      ],
      sentence: {
        en: 'The loop iterates over each item in the list and prints it.',
        vi: 'Vòng lặp đi qua từng phần tử trong danh sách và in nó ra.',
      },
      workplaceTask: 'Viết 1 câu tiếng Anh mô tả vòng lặp bạn vừa viết chạy bao nhiêu lần và làm gì.',
      taskHint: 'Mẫu: "The loop runs five times and prints the square of each number."',
      minWords: 10,
    },
    math: {
      intuition:
        'range(a, b) có đúng b − a phần tử. Đây là lý do `range(1, 6)` cho 5 số: 6 − 1 = 5. Biết công thức này giúp bạn không bao giờ lệch một đơn vị ("off-by-one").',
      code: 'print(len(list(range(1, 6))))   # 5\nprint(len(list(range(0, 10, 2))))  # 5',
      check: '`range(2, 7)` có bao nhiêu số?',
      checkOptions: ['5', '6', '7', '4'],
      checkAnswer: 0,
      checkExplain: '7 − 2 = 5 số: 2, 3, 4, 5, 6. Số cuối (7) không được lấy.',
    },
    exercises: [
      {
        type: 'out',
        skill: 'programming',
        prompt: 'In ra gì?',
        code: 'for i in range(3):\n    print(i)',
        options: ['0\n1\n2', '1\n2\n3', '0\n1\n2\n3', '3'],
        answer: 0,
        explain: '`range(3)` cho 0, 1, 2 — bắt đầu từ 0 và không bao gồm 3.',
        hint: ['range bắt đầu từ số nào?'],
      },
      {
        type: 'mc',
        skill: 'programming',
        prompt: '`range(1, 4)` tạo ra những số nào?',
        options: ['1, 2, 3', '1, 2, 3, 4', '0, 1, 2, 3', '1, 4'],
        answer: 0,
        explain: 'Từ 1 đến 4 − 1 = 3. Số đầu có, số cuối không.',
        hint: ['Số cuối bị loại.'],
      },
      {
        type: 'fill',
        skill: 'programming',
        prompt: 'Điền range để in các số 1, 2, 3, 4, 5.',
        template: 'for i in range(___):\n    print(i)',
        blanks: [{ options: ['1, 6', '1, 5', '0, 5', '5'], answer: 0 }],
        explain: 'Muốn tới 5 thì số cuối phải là 6, vì range không lấy số cuối.',
        hint: ['Số cuối cần lớn hơn 5 một đơn vị.'],
      },
      {
        type: 'out',
        skill: 'programming',
        prompt: 'In ra gì?',
        code: 'total = 0\nfor i in range(1, 4):\n    total = total + i\nprint(total)',
        options: ['6', '3', '10', '0'],
        answer: 0,
        explain: 'i lần lượt là 1, 2, 3. total = 0+1=1, rồi 1+2=3, rồi 3+3=6.',
        hint: ['Theo dõi total sau mỗi vòng.'],
      },
      {
        type: 'bug',
        skill: 'programming',
        prompt: 'Cần in 1 đến 10 nhưng code chỉ in tới 9. Dòng nào sửa?',
        code: ['for i in range(1, 10):', '    print(i)', ''],
        answer: 0,
        explain: '`range(1, 10)` dừng ở 9. Phải đổi thành `range(1, 11)`.',
        hint: ['Số cuối của range không được lấy.'],
      },
    ],
    lab: {
      task: 'Viết chương trình in bảng cửu chương của một số do người dùng chọn (từ ×1 đến ×10), dùng `for` và f-string.',
      why: 'Một vòng lặp thay cho 10 dòng copy-paste. Đây là lúc lợi ích của loop trở nên hiển nhiên.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán kết quả bảng cửu chương của số bạn chọn',
      checklist: [
        'Dùng `for` với `range`, không viết 10 dòng print',
        'In đủ từ ×1 đến ×10',
        'Dùng f-string, định dạng dễ đọc (vd: `7 x 3 = 21`)',
        'Số do người dùng nhập, không viết cứng trong code',
      ],
    },
    resources: [],
  },

  {
    id: 'f-w4-l2',
    week: 4,
    icon: '🔄',
    title: 'while — lặp cho tới khi nào',
    duration: 20,
    prerequisites: ['f-w4-l1'],
    skills: ['programming'],
    outcomes: ['Viết while có điều kiện dừng', 'Nhận ra vòng lặp vô hạn'],
    theory: [
      {
        h: 'for biết trước số lần, while thì không',
        text:
          'Dùng `for` khi bạn biết sẽ lặp bao nhiêu lần ("in 10 dòng"). Dùng `while` khi bạn chỉ biết **điều kiện dừng** ("lặp đến khi người dùng gõ đúng").',
        code:
          'count = 3\n\nwhile count > 0:\n    print(count)\n    count = count - 1\n\nprint("Hết!")',
        codeLabel: 'Đếm ngược',
        note: {
          kind: 'info',
          text: 'Python kiểm tra điều kiện **trước mỗi vòng**. Khi `count` còn 0, điều kiện `0 > 0` là False nên vòng lặp kết thúc.',
        },
      },
      {
        h: 'Vòng lặp vô hạn — và cách thoát',
        text:
          'Nếu điều kiện không bao giờ thành False, chương trình chạy mãi:',
        code:
          'count = 3\nwhile count > 0:\n    print(count)\n    # quên giảm count!\n# chạy mãi mãi',
        codeLabel: 'Lỗi thiếu dòng cập nhật',
        note: {
          kind: 'warn',
          text: 'Nếu gặp, bấm **Ctrl + C** trong terminal để dừng. Quy tắc: viết `while` thì tìm ngay dòng nào sẽ làm điều kiện sai đi — nếu không có, bạn đang viết bug.',
        },
      },
      {
        h: 'while rất hợp với việc hỏi lại người dùng',
        text:
          'Đây là lý do thật sự để dùng `while`: bạn không biết người dùng sẽ gõ sai mấy lần.',
        code:
          'answer = ""\n\nwhile answer != "python":\n    answer = input("Mật khẩu? ")\n\nprint("Đúng rồi!")',
        codeLabel: 'Hỏi tới khi đúng',
        note: {
          kind: 'tip',
          text: 'Để ý `answer = ""` ở đầu: phải tạo biến trước khi `while` kiểm tra nó, nếu không sẽ NameError.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'while', meaning: 'trong khi / chừng nào còn', example: 'While the answer is wrong, ask again.' },
        { term: 'until', meaning: 'cho đến khi', example: 'Repeat until the user types quit.' },
        { term: 'infinite loop', meaning: 'vòng lặp vô hạn', example: 'That is an infinite loop.' },
        { term: 'update', meaning: 'cập nhật', example: 'Remember to update the counter.' },
        { term: 'exit', meaning: 'thoát ra', example: 'The loop exits when count reaches zero.' },
      ],
      sentence: {
        en: 'The loop keeps asking until the answer is correct, then it exits.',
        vi: 'Vòng lặp tiếp tục hỏi cho đến khi câu trả lời đúng, rồi nó thoát ra.',
      },
      workplaceTask: 'Viết 1 câu tiếng Anh giải thích vì sao một vòng while có thể chạy vô hạn.',
      taskHint: 'Mẫu: "This is an infinite loop because the counter is never updated inside the loop."',
      minWords: 12,
    },
    math: null,
    exercises: [
      {
        type: 'out',
        skill: 'programming',
        prompt: 'In ra gì?',
        code: 'x = 3\nwhile x > 0:\n    print(x)\n    x = x - 1',
        options: ['3\n2\n1', '3\n2\n1\n0', '1\n2\n3', '3'],
        answer: 0,
        explain: 'In 3, 2, 1. Khi x còn 0, điều kiện `0 > 0` là False nên dừng — 0 không được in.',
        hint: ['Điều kiện kiểm tra trước khi in.'],
      },
      {
        type: 'bug',
        skill: 'programming',
        prompt: 'Code này chạy vô hạn. Thiếu gì?',
        code: ['n = 5', 'while n > 0:', '    print(n)'],
        answer: 2,
        explain: 'Trong thân vòng lặp không có dòng nào giảm `n`, nên `n > 0` mãi mãi đúng. Cần thêm `n = n - 1`.',
        hint: ['Cái gì phải thay đổi để điều kiện sai đi?'],
      },
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Khi nào nên dùng `while` thay vì `for`?',
        options: [
          'Khi chưa biết trước sẽ lặp bao nhiêu lần',
          'Khi lặp qua một list',
          'Khi cần lặp đúng 10 lần',
          'Khi muốn code chạy nhanh hơn',
        ],
        answer: 0,
        explain: '`for` dùng khi biết số lần hoặc có sẵn danh sách. `while` dùng khi chỉ biết điều kiện dừng.',
        hint: ['Cái gì bạn biết, cái gì bạn không biết?'],
      },
      {
        type: 'order',
        skill: 'programming',
        prompt: 'Sắp xếp vòng lặp đếm ngược từ 3.',
        lines: ['n = 3', 'while n > 0:', '    print(n)', '    n = n - 1'],
        answer: [0, 1, 2, 3],
        explain: 'Tạo biến → kiểm tra điều kiện → làm việc → cập nhật biến. Thiếu bước cuối là lặp vô hạn.',
        hint: ['Phải có biến trước khi kiểm tra nó.'],
      },
      {
        type: 'fill',
        skill: 'programming',
        prompt: 'Điền dòng để vòng lặp dừng được.',
        template: 'n = 5\nwhile n > 0:\n    print(n)\n    ___',
        blanks: [{ options: ['n = n - 1', 'n = n + 1', 'print(n)', 'n = 5'], answer: 0 }],
        explain: 'Phải giảm `n` để nó tiến tới 0. Tăng `n` hay gán lại 5 đều gây lặp vô hạn.',
        hint: ['n cần đi về phía 0.'],
      },
    ],
    lab: {
      task: 'Viết chương trình hỏi mật khẩu bằng `while` cho đến khi người dùng gõ đúng, và đếm số lần họ gõ sai.',
      why: 'Mẫu "hỏi lại cho tới khi đúng" xuất hiện trong mọi form đăng nhập bạn sẽ viết sau này.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán code và một lần chạy có ít nhất 2 lần gõ sai',
      checklist: [
        'Dùng `while`, không dùng `for`',
        'Có biến đếm số lần sai',
        'Vòng lặp dừng được (đã chạy thử và thoát ra)',
        'In ra tổng số lần gõ sai khi kết thúc',
      ],
    },
    resources: [],
  },

  {
    id: 'f-w4-l3',
    week: 4,
    icon: '🚪',
    title: 'break và continue — thoát sớm, bỏ qua',
    duration: 20,
    prerequisites: ['f-w4-l2'],
    skills: ['programming'],
    outcomes: ['Dùng break để thoát vòng lặp', 'Dùng continue để bỏ qua một vòng'],
    theory: [
      {
        h: 'break = dừng vòng lặp ngay lập tức',
        text:
          '`break` nhảy ra khỏi vòng lặp, không cần đợi điều kiện sai.',
        code:
          'for i in range(10):\n    if i == 3:\n        break\n    print(i)\n\n# In: 0, 1, 2',
        codeLabel: 'Thoát khi tìm thấy',
        note: {
          kind: 'info',
          text: 'Dùng nhiều nhất khi **tìm kiếm**: thấy rồi thì không cần xem tiếp. Nhờ vậy chương trình nhanh hơn và ý cũng rõ hơn.',
        },
      },
      {
        h: 'continue = bỏ qua vòng này, đi tiếp vòng sau',
        text:
          '`continue` không thoát vòng lặp; nó chỉ bỏ phần còn lại của **lần lặp hiện tại**.',
        code:
          'for i in range(5):\n    if i % 2 == 0:\n        continue\n    print(i)\n\n# In: 1, 3',
        codeLabel: 'Bỏ qua số chẵn',
        note: {
          kind: 'tip',
          text: '`i % 2 == 0` nghĩa là "chia 2 dư 0" → số chẵn. Đây là cách kiểm tra chẵn/lẻ chuẩn.',
        },
      },
      {
        h: 'while True + break: mẫu rất phổ biến',
        text:
          '`while True` là vòng lặp cố ý vô hạn, và `break` là cửa thoát. Nghe lạ nhưng đây là cách viết menu sạch nhất.',
        code:
          'while True:\n    cmd = input("Lệnh (quit để thoát): ")\n    if cmd == "quit":\n        break\n    print("Bạn gõ:", cmd)\n\nprint("Tạm biệt")',
        codeLabel: 'Menu đơn giản',
        note: {
          kind: 'warn',
          text: 'Chỉ dùng `while True` khi **chắc chắn** có `break` bên trong. Nếu không, bạn phải Ctrl+C mỗi lần chạy.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'break', meaning: 'thoát khỏi vòng lặp', example: 'Break out of the loop when found.' },
        { term: 'continue', meaning: 'bỏ qua, đi tiếp', example: 'Continue to the next item.' },
        { term: 'skip', meaning: 'bỏ qua', example: 'Skip empty rows.' },
        { term: 'search', meaning: 'tìm kiếm', example: 'Stop the search after the first match.' },
        { term: 'menu', meaning: 'trình đơn lệnh', example: 'The menu runs until the user quits.' },
      ],
      sentence: {
        en: 'The loop breaks as soon as it finds a match, so it does not check the rest.',
        vi: 'Vòng lặp thoát ngay khi tìm thấy kết quả khớp, nên nó không kiểm tra phần còn lại.',
      },
      workplaceTask: 'Viết 1 câu tiếng Anh phân biệt *break* và *continue*.',
      taskHint: 'Mẫu: "break exits the loop completely, while continue only skips the current iteration."',
      minWords: 12,
    },
    math: null,
    exercises: [
      {
        type: 'out',
        skill: 'programming',
        prompt: 'In ra gì?',
        code: 'for i in range(5):\n    if i == 2:\n        break\n    print(i)',
        options: ['0\n1', '0\n1\n2', '0\n1\n3\n4', '0\n1\n2\n3\n4'],
        answer: 0,
        explain: 'Khi i = 2, `break` thoát ngay nên 2 không được in và vòng lặp kết thúc.',
        hint: ['break xảy ra TRƯỚC print.'],
      },
      {
        type: 'out',
        skill: 'programming',
        prompt: 'In ra gì?',
        code: 'for i in range(5):\n    if i == 2:\n        continue\n    print(i)',
        options: ['0\n1\n3\n4', '0\n1', '0\n1\n2\n3\n4', '2'],
        answer: 0,
        explain: '`continue` chỉ bỏ qua lần i = 2. Các lần khác vẫn in bình thường.',
        hint: ['continue không dừng cả vòng lặp.'],
      },
      {
        type: 'match',
        skill: 'programming',
        prompt: 'Nối từ khoá với tác dụng.',
        pairs: [
          { a: 'break', b: 'Thoát hẳn vòng lặp' },
          { a: 'continue', b: 'Bỏ qua lần lặp này' },
          { a: 'i % 2 == 0', b: 'Kiểm tra số chẵn' },
          { a: 'while True', b: 'Lặp mãi, cần break' },
        ],
        explain: '`break` ra khỏi vòng lặp, `continue` chỉ nhảy sang vòng kế tiếp.',
        hint: ['break = phá vỡ, thoát ra.'],
      },
      {
        type: 'fill',
        skill: 'programming',
        prompt: 'Điền từ khoá để thoát menu khi người dùng gõ "quit".',
        template: 'while True:\n    cmd = input("> ")\n    if cmd == "quit":\n        ___',
        blanks: [{ options: ['break', 'continue', 'return', 'exit'], answer: 0 }],
        explain: '`break` thoát khỏi `while True`. `continue` sẽ chỉ hỏi lại mãi.',
        hint: ['Cần ra khỏi vòng lặp hẳn.'],
      },
      {
        type: 'bug',
        skill: 'programming',
        prompt: 'Menu này không bao giờ thoát được. Dòng nào sai?',
        code: ['while True:', '    cmd = input("> ")', '    if cmd == "quit":', '        continue'],
        answer: 3,
        explain: '`continue` chỉ quay lại đầu vòng lặp nên nó hỏi lại mãi. Phải dùng `break`.',
        hint: ['Từ khoá nào thực sự thoát ra?'],
      },
    ],
    lab: {
      task: 'Viết menu `while True` với 3 lựa chọn: `add` (hỏi một số và cộng vào tổng), `show` (in tổng), `quit` (thoát). Lệnh lạ thì in nhắc nhở và tiếp tục.',
      why: 'Đây là bộ xương của mọi app CLI — kể cả Expense Tracker bạn sẽ ship ở tuần 8.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán một lần chạy có dùng cả add, show, lệnh sai và quit',
      checklist: [
        'Dùng `while True` và `break` để thoát',
        'Có đủ 3 lệnh add / show / quit',
        'Lệnh không hợp lệ không làm chương trình sập',
        'Tổng tích luỹ đúng sau nhiều lần add',
      ],
    },
    resources: [],
  },

  {
    id: 'f-w4-l4',
    week: 4,
    icon: '🎲',
    title: 'Mini project: trò chơi đoán số',
    duration: 25,
    prerequisites: ['f-w4-l3'],
    skills: ['programming'],
    outcomes: ['Ghép while, if/elif và input thành một game nhỏ', 'Dùng import lần đầu'],
    theory: [
      {
        h: 'import — dùng code người khác đã viết',
        text:
          'Bạn không phải tự viết mọi thứ. Python có sẵn nhiều **module** — những bộ công cụ viết trước. `import` mang một module vào chương trình của bạn.',
        code:
          'import random\n\nsecret = random.randint(1, 100)\nprint(secret)',
        codeLabel: 'Lấy một số ngẫu nhiên',
        note: {
          kind: 'info',
          text: '`random.randint(1, 100)` cho số nguyên ngẫu nhiên từ 1 đến 100 — khác `range`, hàm này **có lấy** cả hai đầu.',
        },
      },
      {
        h: 'Ghép những gì đã học',
        text:
          'Game đoán số dùng đúng ba thứ bạn vừa học: `while` để hỏi lại, `if/elif` để so sánh, `break` để thoát khi đúng.',
        code:
          'import random\nsecret = random.randint(1, 100)\n\nwhile True:\n    guess = int(input("Đoán: "))\n    if guess == secret:\n        break\n    print("Thấp quá" if guess < secret else "Cao quá")',
        codeLabel: 'Bộ xương của game',
        note: {
          kind: 'tip',
          text: '`A if điều_kiện else B` là cách viết if/else trên một dòng. Dùng khi ngắn gọn giúp dễ đọc — đừng lạm dụng.',
        },
      },
      {
        h: 'Đếm số lần đoán',
        text:
          'Thêm một biến đếm để game có cảm giác "thành tích". Mỗi vòng lặp tăng 1.',
        code:
          'tries = 0\n\nwhile True:\n    guess = int(input("Đoán: "))\n    tries += 1\n    if guess == secret:\n        print(f"Đúng sau {tries} lần!")\n        break',
        codeLabel: 'Biến đếm',
        note: {
          kind: 'tip',
          text: '`tries += 1` là cách viết ngắn của `tries = tries + 1`. Tương tự có `-=`, `*=`, `/=`.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'import', meaning: 'nhập vào / dùng module', example: 'Import the random module.' },
        { term: 'module / library', meaning: 'thư viện code sẵn', example: 'Python has a standard library.' },
        { term: 'random', meaning: 'ngẫu nhiên', example: 'Generate a random number.' },
        { term: 'guess', meaning: 'đoán', example: 'The user has five guesses.' },
        { term: 'attempt / try', meaning: 'lần thử', example: 'You found it in three attempts.' },
      ],
      sentence: {
        en: 'The program generates a random number and counts how many attempts the user needs.',
        vi: 'Chương trình tạo một số ngẫu nhiên và đếm người dùng cần bao nhiêu lần thử.',
      },
      workplaceTask:
        'Viết 2–3 câu tiếng Anh mô tả game của bạn như phần mô tả README: nó làm gì, người dùng tương tác thế nào.',
      taskHint: 'Mẫu: "This is a small command line game. The program picks a random number between 1 and 100, and the user guesses until they find it. After each guess the program says whether the number is too high or too low, and at the end it shows the number of attempts."',
      minWords: 22,
    },
    math: {
      intuition:
        'Nếu luôn đoán giữa khoảng còn lại, bạn cắt một nửa khả năng mỗi lần: 100 → 50 → 25 → 13 → 7 → 4 → 2 → 1. Chỉ cần khoảng 7 lần cho 1–100. Đây chính là **binary search**, bạn sẽ học lại ở tuần 11.',
      code: 'lo, hi, steps = 1, 100, 0\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    hi = mid\n    steps += 1\nprint(steps)   # 7',
      check: 'Đoán kiểu chia đôi cần tối đa bao nhiêu lần cho 1–100?',
      checkOptions: ['7', '50', '100', '10'],
      checkAnswer: 0,
      checkExplain: 'Mỗi lần chia đôi: 2^7 = 128 > 100, nên 7 lần là đủ cho mọi trường hợp.',
    },
    exercises: [
      {
        type: 'mc',
        skill: 'programming',
        prompt: '`random.randint(1, 6)` có thể cho ra số nào?',
        options: ['1 đến 6 (gồm cả 6)', '1 đến 5', '0 đến 6', '0 đến 5'],
        answer: 0,
        explain: 'Khác `range`, `randint(a, b)` lấy cả `a` và `b`. Dùng mô phỏng xúc xắc rất tiện.',
        hint: ['randint khác range ở số cuối.'],
      },
      {
        type: 'fill',
        skill: 'programming',
        prompt: 'Điền dòng để dùng được randint.',
        template: '___ random\nn = random.randint(1, 10)',
        blanks: [{ options: ['import', 'include', 'use', 'from'], answer: 0 }],
        explain: 'Python dùng `import tên_module`. `include` là của C/C++.',
        hint: ['Một từ, 6 chữ cái.'],
      },
      {
        type: 'out',
        skill: 'programming',
        prompt: 'In ra gì?',
        code: 'tries = 0\nfor i in range(3):\n    tries += 1\nprint(tries)',
        options: ['3', '0', '1', '6'],
        answer: 0,
        explain: 'Vòng lặp chạy 3 lần, mỗi lần `tries` tăng 1 → kết quả 3.',
        hint: ['+= 1 ba lần từ 0.'],
      },
      {
        type: 'order',
        skill: 'programming',
        prompt: 'Sắp xếp bộ xương game đoán số.',
        lines: [
          'import random',
          'secret = random.randint(1, 100)',
          'while True:',
          '    guess = int(input("Đoán: "))',
          '    if guess == secret:',
          '        break',
        ],
        answer: [0, 1, 2, 3, 4, 5],
        explain: 'import → tạo số bí mật → vòng lặp hỏi → so sánh → thoát khi đúng.',
        hint: ['import luôn ở trên cùng.'],
      },
      {
        type: 'bug',
        skill: 'programming',
        prompt: 'Game luôn báo "Cao quá" dù đoán đúng. Dòng nào sai?',
        code: [
          'guess = int(input("Đoán: "))',
          'if guess > secret:',
          '    print("Cao quá")',
          'else:',
          '    print("Thấp quá")',
        ],
        answer: 1,
        explain: 'Code chỉ có 2 nhánh nên không bao giờ xử lý trường hợp bằng nhau. Cần thêm `if guess == secret` trước.',
        hint: ['Thiếu nhánh nào trong ba khả năng: cao, thấp, đúng?'],
      },
    ],
    lab: {
      task:
        'Ship trò chơi đoán số: máy chọn số 1–100, người dùng đoán tới khi đúng, mỗi lần sai thì gợi ý cao/thấp, cuối cùng in số lần đoán. Giới hạn 10 lần đoán, hết lượt thì thua và tiết lộ đáp án.',
      why: '**Kết quả bắt buộc của tuần 4.** Game này dùng gần hết những gì bạn học 4 tuần qua.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán code và 2 lần chơi: một lần thắng, một lần hết lượt',
      checklist: [
        'Dùng `import random` và `randint`',
        'Vòng lặp while có break khi đoán đúng',
        'Có 3 nhánh: đúng, cao quá, thấp quá',
        'Đếm và in số lần đoán',
        'Giới hạn 10 lần, hết lượt thì thông báo thua và tiết lộ số',
        'Đã chạy thử cả trường hợp thắng và thua',
      ],
    },
    resources: [],
  },
];

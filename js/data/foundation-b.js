/* ==========================================================================
   foundation-b.js — Giai đoạn 0, tuần 5–8

   Tuần 5: Function và chia nhỏ bài toán
   Tuần 6: List, dictionary và string
   Tuần 7: Lỗi, debugging và test cơ bản
   Tuần 8: Beginner project + Git nhập môn  → ship CLI Expense Tracker
   ========================================================================== */

export const FOUNDATION_B = [
  /* =====================================================================
     TUẦN 5 — Function và chia nhỏ bài toán
     ===================================================================== */
  {
    id: 'f-w5-l1',
    week: 5,
    icon: '⚡',
    title: 'Hàm là gì và vì sao cần nó',
    duration: 20,
    prerequisites: ['f-w4-l4'],
    skills: ['programming'],
    outcomes: ['Định nghĩa hàm bằng def', 'Gọi hàm và hiểu thứ tự thực thi'],
    theory: [
      {
        h: 'Hàm là một việc có tên',
        text:
          'Bạn đã dùng hàm rồi: `print()`, `input()`, `len()`. Giờ bạn tự viết.\n\n' +
          '**Hàm** (function) là một khối code có tên, bạn gọi lại bao nhiêu lần cũng được. `def` là viết tắt của *define* — định nghĩa.',
        code:
          'def say_hello():\n    print("Xin chào!")\n\nsay_hello()\nsay_hello()',
        codeLabel: 'Định nghĩa rồi gọi 2 lần',
        note: {
          kind: 'info',
          text: 'Phần `def` chỉ **định nghĩa**, chưa chạy gì. Code bên trong chỉ chạy khi bạn **gọi** bằng `say_hello()`. Thiếu cặp `()` là chỉ nhắc tới tên hàm, không gọi nó.',
        },
      },
      {
        h: 'Vì sao không copy-paste',
        text:
          'Ba lý do, theo thứ tự quan trọng:\n\n' +
          '**1. Sửa một chỗ.** Logic nằm một nơi, sửa là mọi nơi đổi theo.\n' +
          '**2. Đặt tên cho ý.** `calculate_discount()` nói rõ việc nó làm; 8 dòng code rải rác thì không.\n' +
          '**3. Thử riêng được.** Tuần 7 bạn sẽ viết test — chỉ test được những thứ có tên.',
        code:
          'def show_menu():\n    print("1. Thêm")\n    print("2. Xem")\n    print("3. Thoát")\n\nshow_menu()',
        codeLabel: 'Gom 3 dòng thành một ý',
      },
      {
        h: 'Thứ tự: định nghĩa trước, gọi sau',
        text:
          'Python đọc file từ trên xuống. Gọi hàm trước khi nó được định nghĩa sẽ gây NameError.',
        code:
          'say_hello()          # NameError!\n\ndef say_hello():\n    print("Chào")',
        codeLabel: 'Sai thứ tự',
        note: {
          kind: 'tip',
          text: 'Quy ước: tất cả `def` ở phần trên file, phần code chạy thật ở dưới cùng. Dễ đọc và không bao giờ sai thứ tự.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'function', meaning: 'hàm', example: 'Write a function to validate the input.' },
        { term: 'define', meaning: 'định nghĩa', example: 'Define the function before you call it.' },
        { term: 'call', meaning: 'gọi (hàm)', example: 'Call the function twice.' },
        { term: 'reuse', meaning: 'tái sử dụng', example: 'Functions let you reuse logic.' },
        { term: 'body', meaning: 'phần thân', example: 'The function body is indented.' },
      ],
      sentence: {
        en: 'I moved the repeated code into a function so I can reuse it.',
        vi: 'Tôi đã chuyển đoạn code bị lặp vào một hàm để tái sử dụng được.',
      },
      workplaceTask: 'Viết 1 câu tiếng Anh nói bạn vừa tách đoạn code nào thành hàm và vì sao.',
      taskHint: 'Mẫu: "I extracted the menu printing into a function called show_menu so the main loop stays short."',
      minWords: 12,
    },
    math: null,
    exercises: [
      {
        type: 'out',
        skill: 'programming',
        prompt: 'In ra gì?',
        code: 'def hi():\n    print("Hi")\n\nhi()\nhi()',
        options: ['Hi\nHi', 'Hi', 'hi()\nhi()', 'Không in gì'],
        answer: 0,
        explain: 'Hàm được gọi 2 lần nên thân hàm chạy 2 lần.',
        hint: ['Đếm số lần có cặp () sau tên hàm.'],
      },
      {
        type: 'out',
        skill: 'programming',
        prompt: 'In ra gì?',
        code: 'def hi():\n    print("Hi")\n\nprint("Bắt đầu")',
        options: ['Bắt đầu', 'Hi\nBắt đầu', 'Bắt đầu\nHi', 'Hi'],
        answer: 0,
        explain: 'Hàm được định nghĩa nhưng chưa bao giờ được gọi, nên "Hi" không bao giờ in ra.',
        hint: ['Có cặp () nào gọi hi không?'],
      },
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Từ khoá nào định nghĩa hàm trong Python?',
        options: ['def', 'function', 'func', 'define'],
        answer: 0,
        explain: 'Python dùng `def`. `function` là của JavaScript.',
        hint: ['Ba chữ cái.'],
      },
      {
        type: 'order',
        skill: 'programming',
        prompt: 'Sắp xếp để chương trình chạy không lỗi.',
        lines: ['def greet():', '    print("Chào")', 'greet()'],
        answer: [0, 1, 2],
        explain: 'Định nghĩa hàm trước, gọi sau. Gọi trước sẽ NameError.',
        hint: ['Python đọc từ trên xuống.'],
      },
      {
        type: 'bug',
        skill: 'programming',
        prompt: 'Code báo NameError. Dòng nào gây lỗi?',
        code: ['show_menu()', 'def show_menu():', '    print("Menu")'],
        answer: 0,
        explain: 'Dòng 1 gọi hàm trước khi nó được định nghĩa ở dòng 2.',
        hint: ['Thứ tự đọc của Python là gì?'],
      },
    ],
    lab: {
      task: 'Lấy chương trình menu tuần 4 và tách phần in menu thành hàm `show_menu()`. Gọi nó trong vòng lặp.',
      why: 'Refactor đầu tiên của bạn: cùng kết quả, code gọn hơn.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán code sau khi tách hàm',
      checklist: [
        'Có một hàm `show_menu()` dùng `def`',
        'Vòng lặp chính gọi hàm thay vì in trực tiếp',
        'Chương trình chạy giống như trước khi refactor',
        'Tất cả `def` nằm ở phần trên file',
      ],
    },
    resources: [],
  },

  {
    id: 'f-w5-l2',
    week: 5,
    icon: '🎯',
    title: 'Tham số — đưa dữ liệu vào hàm',
    duration: 20,
    prerequisites: ['f-w5-l1'],
    skills: ['programming'],
    outcomes: ['Viết hàm nhận tham số', 'Dùng giá trị mặc định'],
    theory: [
      {
        h: 'Tham số làm hàm linh hoạt',
        text:
          'Một hàm luôn in cùng một chữ thì ít dùng. **Tham số** (parameter) là chỗ trống bạn điền khi gọi hàm.',
        code:
          'def greet(name):\n    print(f"Chào {name}")\n\ngreet("Ken")    # Chào Ken\ngreet("Phat")   # Chào Phat',
        codeLabel: 'Một hàm, nhiều kết quả',
        note: {
          kind: 'info',
          text: 'Từ vựng: khi **định nghĩa** thì `name` là *parameter* (tham số). Khi **gọi** thì `"Ken"` là *argument* (đối số). Nhiều người dùng lẫn hai từ này; biết để đọc tài liệu.',
        },
      },
      {
        h: 'Nhiều tham số, đúng thứ tự',
        text:
          'Thứ tự khi gọi phải khớp thứ tự khi định nghĩa — trừ khi bạn gọi theo tên.',
        code:
          'def intro(name, age):\n    print(f"{name}, {age} tuổi")\n\nintro("Ken", 20)            # đúng\nintro(age=20, name="Ken")   # cũng đúng, rõ hơn',
        codeLabel: 'Theo vị trí và theo tên',
        note: {
          kind: 'warn',
          text: '`intro(20, "Ken")` không báo lỗi ngay — nó in `20, Ken tuổi`. Loại bug này im lặng, nên gọi theo tên khi hàm có nhiều tham số là một thói quen tốt.',
        },
      },
      {
        h: 'Giá trị mặc định',
        text:
          'Cho tham số một giá trị sẵn, người gọi muốn thì ghi đè.',
        code:
          'def greet(name, greeting="Chào"):\n    print(f"{greeting} {name}")\n\ngreet("Ken")              # Chào Ken\ngreet("Ken", "Hello")     # Hello Ken',
        codeLabel: 'Mặc định',
        note: {
          kind: 'tip',
          text: 'Tham số có mặc định phải nằm **sau** tham số không có mặc định. `def f(a=1, b)` là SyntaxError.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'parameter', meaning: 'tham số (khi định nghĩa)', example: 'The function takes two parameters.' },
        { term: 'argument', meaning: 'đối số (khi gọi)', example: 'Pass the name as an argument.' },
        { term: 'pass', meaning: 'truyền vào', example: 'Pass the user id to the function.' },
        { term: 'default', meaning: 'giá trị mặc định', example: 'The default value is zero.' },
        { term: 'optional', meaning: 'không bắt buộc', example: 'The second parameter is optional.' },
      ],
      sentence: {
        en: 'The function takes two parameters, and the second one is optional.',
        vi: 'Hàm nhận hai tham số, và tham số thứ hai là không bắt buộc.',
      },
      workplaceTask: 'Viết 1 câu tiếng Anh mô tả hàm bạn vừa viết nhận tham số gì.',
      taskHint: 'Mẫu: "calculate_total takes a price and an optional discount rate that defaults to zero."',
      minWords: 11,
    },
    math: null,
    exercises: [
      {
        type: 'out',
        skill: 'programming',
        prompt: 'In ra gì?',
        code: 'def double(n):\n    print(n * 2)\n\ndouble(5)',
        options: ['10', '5', 'n * 2', '55'],
        answer: 0,
        explain: '`n` nhận giá trị 5, nên `n * 2` là 10.',
        hint: ['Thay n bằng 5.'],
      },
      {
        type: 'out',
        skill: 'programming',
        prompt: 'In ra gì?',
        code: 'def greet(name, msg="Chào"):\n    print(f"{msg} {name}")\n\ngreet("Ken")',
        options: ['Chào Ken', 'Ken Chào', 'msg Ken', 'Lỗi'],
        answer: 0,
        explain: 'Không truyền `msg` nên nó dùng giá trị mặc định "Chào".',
        hint: ['Giá trị mặc định được dùng khi nào?'],
      },
      {
        type: 'match',
        skill: 'programming',
        prompt: 'Nối thuật ngữ với nghĩa.',
        pairs: [
          { a: 'parameter', b: 'Tên chỗ trống khi định nghĩa' },
          { a: 'argument', b: 'Giá trị thật khi gọi hàm' },
          { a: 'default', b: 'Giá trị dùng khi không truyền' },
          { a: 'def', b: 'Từ khoá định nghĩa hàm' },
        ],
        explain: 'parameter là chỗ trống, argument là thứ bạn nhét vào chỗ trống.',
        hint: ['Cái nào xuất hiện lúc định nghĩa, cái nào lúc gọi?'],
      },
      {
        type: 'fill',
        skill: 'programming',
        prompt: 'Thêm giá trị mặc định 0 cho tham số discount.',
        template: 'def total(price, discount___):\n    print(price - discount)',
        blanks: [{ options: ['=0', ': 0', '-0', '==0'], answer: 0 }],
        explain: 'Giá trị mặc định viết bằng dấu `=` ngay trong phần định nghĩa.',
        hint: ['Giống phép gán.'],
      },
      {
        type: 'bug',
        skill: 'programming',
        prompt: 'In ra `20, Ken tuổi` thay vì `Ken, 20 tuổi`. Dòng nào sai?',
        code: ['def intro(name, age):', '    print(f"{name}, {age} tuổi")', 'intro(20, "Ken")'],
        answer: 2,
        explain: 'Dòng 3 truyền sai thứ tự. Sửa thành `intro("Ken", 20)` hoặc gọi theo tên.',
        hint: ['Thứ tự khi gọi có khớp thứ tự khi định nghĩa không?'],
      },
    ],
    lab: {
      task: 'Viết hàm `convert_km(km, rate=0.621371)` in ra số miles, và gọi nó 3 lần với các số km khác nhau.',
      why: 'Cùng một logic, ba kết quả — không copy-paste dòng nào.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán code và kết quả 3 lần gọi',
      checklist: [
        'Hàm nhận tham số `km`',
        'Có tham số `rate` với giá trị mặc định',
        'Gọi hàm 3 lần với số km khác nhau',
        'Có một lần gọi ghi đè `rate`',
      ],
    },
    resources: [],
  },

  {
    id: 'f-w5-l3',
    week: 5,
    icon: '↩️',
    title: 'return — hàm trả kết quả về',
    duration: 20,
    prerequisites: ['f-w5-l2'],
    skills: ['programming'],
    outcomes: ['Phân biệt print và return', 'Dùng kết quả hàm cho tính toán tiếp'],
    theory: [
      {
        h: 'print hiện ra màn hình, return đưa giá trị về',
        text:
          'Đây là khác biệt quan trọng nhất của tuần này.\n\n' +
          '`print` **cho người xem**. `return` **cho code dùng tiếp**.',
        code:
          'def add_print(a, b):\n    print(a + b)\n\ndef add_return(a, b):\n    return a + b\n\nx = add_return(2, 3)\nprint(x * 10)       # 50',
        codeLabel: 'Chỉ return mới dùng lại được',
        note: {
          kind: 'warn',
          text: '`y = add_print(2, 3)` sẽ in ra 5, nhưng `y` là `None` — vì hàm không `return` gì. Nhân `None * 10` sẽ TypeError.',
        },
      },
      {
        h: 'return kết thúc hàm ngay',
        text:
          'Code sau `return` trong cùng một hàm không bao giờ chạy.',
        code:
          'def check(n):\n    if n > 0:\n        return "dương"\n    return "không dương"\n\nprint(check(5))    # dương',
        codeLabel: 'return sớm',
        note: {
          kind: 'tip',
          text: 'Mẫu "return sớm" này giúp tránh if/else lồng nhau nhiều tầng. Rất phổ biến trong code thật.',
        },
      },
      {
        h: 'Trả về nhiều giá trị',
        text:
          'Python cho `return` nhiều thứ cùng lúc, và nhận lại bằng nhiều biến.',
        code:
          'def stats(a, b):\n    return a + b, a * b\n\ntong, tich = stats(3, 4)\nprint(tong, tich)   # 7 12',
        codeLabel: 'Trả về một cặp',
        note: {
          kind: 'info',
          text: 'Thực chất Python gói chúng thành một *tuple* rồi "mở gói" ra 2 biến. Bạn sẽ gặp lại cách này rất nhiều.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'return', meaning: 'trả về', example: 'The function returns a boolean.' },
        { term: 'return value', meaning: 'giá trị trả về', example: 'Store the return value in a variable.' },
        { term: 'None', meaning: 'không có giá trị', example: 'The function returns None by default.' },
        { term: 'result', meaning: 'kết quả', example: 'Use the result in the next calculation.' },
        { term: 'early return', meaning: 'trả về sớm', example: 'Use an early return to keep it flat.' },
      ],
      sentence: {
        en: 'This function returns the total instead of printing it, so I can reuse the result.',
        vi: 'Hàm này trả về tổng thay vì in ra, nên tôi có thể dùng lại kết quả.',
      },
      workplaceTask: 'Viết 1 câu tiếng Anh giải thích vì sao `return` tốt hơn `print` khi viết hàm tính toán.',
      taskHint: 'Mẫu: "A function should return the value so other code can use it, while print only shows it on screen."',
      minWords: 14,
    },
    math: null,
    exercises: [
      {
        type: 'out',
        skill: 'programming',
        prompt: 'In ra gì?',
        code: 'def add(a, b):\n    return a + b\n\nprint(add(2, 3) * 2)',
        options: ['10', '5', '23', 'None'],
        answer: 0,
        explain: '`add(2, 3)` trả về 5, rồi 5 * 2 = 10.',
        hint: ['Tính giá trị trả về trước, rồi nhân.'],
      },
      {
        type: 'out',
        skill: 'programming',
        prompt: 'In ra gì?',
        code: 'def add(a, b):\n    print(a + b)\n\nx = add(2, 3)\nprint(x)',
        options: ['5\nNone', '5\n5', 'None', '5'],
        answer: 0,
        explain: 'Hàm in 5, nhưng không `return` nên trả về `None`. Dòng cuối in `None`.',
        hint: ['Hàm không có return thì trả về gì?'],
      },
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Khác biệt chính giữa `print` và `return`?',
        options: [
          'return đưa giá trị về cho code dùng tiếp, print chỉ hiện ra màn hình',
          'Chúng giống nhau hoàn toàn',
          'print nhanh hơn return',
          'return chỉ dùng được với số',
        ],
        answer: 0,
        explain: 'print là để người đọc. return là để chương trình tiếp tục tính.',
        hint: ['Cái nào cho ra giá trị dùng lại được?'],
      },
      {
        type: 'out',
        skill: 'programming',
        prompt: 'In ra gì?',
        code: 'def f(n):\n    return n\n    print("sau return")\n\nprint(f(1))',
        options: ['1', 'sau return\n1', '1\nsau return', 'None'],
        answer: 0,
        explain: 'Code sau `return` không bao giờ chạy, nên "sau return" không in.',
        hint: ['return kết thúc hàm ngay lập tức.'],
      },
      {
        type: 'bug',
        skill: 'programming',
        prompt: 'Code báo `TypeError: unsupported operand`. Dòng nào cần sửa?',
        code: ['def area(w, h):', '    print(w * h)', 'total = area(2, 3) + 10'],
        answer: 1,
        explain: 'Hàm dùng `print` nên trả về `None`, và `None + 10` lỗi. Sửa dòng 2 thành `return w * h`.',
        hint: ['Hàm đang trả về gì?'],
      },
    ],
    lab: {
      task: 'Viết 3 hàm có `return`: `add(a,b)`, `is_even(n)` (trả True/False), `grade(score)` (trả "A"/"B"/"C"). Gọi và in kết quả từng hàm.',
      why: 'Hàm có return là thứ duy nhất bạn test được ở tuần 7. Tập viết đúng kiểu này từ bây giờ.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán code 3 hàm và kết quả gọi thử',
      checklist: [
        'Cả 3 hàm đều dùng `return`, không dùng `print` bên trong',
        '`is_even` trả về True hoặc False',
        '`grade` có đủ 3 nhánh',
        'Phần gọi hàm nằm ngoài, dùng print để xem kết quả',
      ],
    },
    resources: [],
  },

  {
    id: 'f-w5-l4',
    week: 5,
    icon: '🧩',
    title: 'Chia nhỏ bài toán — viết 5 hàm ngắn',
    duration: 25,
    prerequisites: ['f-w5-l3'],
    skills: ['programming'],
    outcomes: ['Tách một bài toán thành nhiều hàm nhỏ', 'Mỗi hàm làm đúng một việc'],
    theory: [
      {
        h: 'Một hàm, một việc',
        text:
          'Khi một hàm làm 5 việc, bạn không đặt tên được cho nó, và khi nó sai bạn không biết sai ở đâu.\n\n' +
          'Dấu hiệu hàm làm quá nhiều: tên có chữ "and" (`validate_and_save`), hoặc dài hơn một màn hình.',
        code:
          '# Khó kiểm tra\ndef do_everything(price):\n    tax = price * 0.1\n    total = price + tax\n    print(f"Tổng: {total}")\n    return total',
        codeLabel: 'Trộn tính toán với in ra',
        note: {
          kind: 'bad',
          text: 'Hàm này vừa tính vừa in. Muốn dùng nó trong một báo cáo mà không in gì ra màn hình thì bạn không làm được.',
        },
      },
      {
        h: 'Tách: tính riêng, in riêng',
        text:
          'Hàm tính toán trả về số. Hàm hiển thị nhận số và in. Phần chính ghép chúng lại.',
        code:
          'def calc_tax(price):\n    return price * 0.1\n\ndef calc_total(price):\n    return price + calc_tax(price)\n\ndef show(total):\n    print(f"Tổng: {total:.2f}")\n\nshow(calc_total(100))',
        codeLabel: 'Ba hàm nhỏ ghép lại',
        note: {
          kind: 'tip',
          text: 'Hàm gọi hàm khác là chuyện bình thường và tốt. `calc_total` dùng `calc_tax` thay vì lặp lại công thức thuế.',
        },
      },
      {
        h: 'Cách chia một bài toán',
        text:
          'Viết các bước ra tiếng Việt trước, mỗi bước là một hàm:\n\n' +
          '• Lấy dữ liệu người dùng → `get_input()`\n' +
          '• Kiểm tra dữ liệu hợp lệ → `is_valid(x)`\n' +
          '• Tính kết quả → `calculate(x)`\n' +
          '• Hiển thị → `show(result)`\n\n' +
          'Sau đó mới viết code cho từng hàm. Bạn sẽ thấy mỗi hàm chỉ 2–5 dòng.',
        note: {
          kind: 'info',
          text: 'Cách làm này gọi là *decomposition* (chia nhỏ). Nó là kỹ năng quan trọng hơn việc nhớ cú pháp.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'single responsibility', meaning: 'một hàm một nhiệm vụ', example: 'Keep a single responsibility per function.' },
        { term: 'break down', meaning: 'chia nhỏ', example: 'Break the problem down into steps.' },
        { term: 'helper function', meaning: 'hàm phụ trợ', example: 'Extract a helper function for that.' },
        { term: 'validate', meaning: 'kiểm tra hợp lệ', example: 'Validate the input before saving.' },
        { term: 'extract', meaning: 'tách ra', example: 'Extract this logic into a function.' },
      ],
      sentence: {
        en: 'I broke the problem down into four small functions, each with a single responsibility.',
        vi: 'Tôi đã chia bài toán thành bốn hàm nhỏ, mỗi hàm chỉ làm một việc.',
      },
      workplaceTask: 'Viết 2 câu tiếng Anh liệt kê các hàm bạn đã tách và việc của từng hàm.',
      taskHint: 'Mẫu: "I split the program into get_input, is_valid, calculate and show. Each function does one thing, so it is easier to test."',
      minWords: 18,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Dấu hiệu nào cho thấy một hàm đang làm quá nhiều việc?',
        options: [
          'Tên hàm có chữ "and", ví dụ validate_and_save',
          'Hàm có tham số',
          'Hàm có return',
          'Hàm dài 3 dòng',
        ],
        answer: 0,
        explain: 'Không đặt được tên ngắn cho hàm là dấu hiệu nó gánh nhiều nhiệm vụ. Tách ra.',
        hint: ['Nếu phải dùng "and" để mô tả thì sao?'],
      },
      {
        type: 'out',
        skill: 'programming',
        prompt: 'In ra gì?',
        code: 'def tax(p):\n    return p * 0.1\n\ndef total(p):\n    return p + tax(p)\n\nprint(total(100))',
        options: ['110.0', '100', '10.0', 'Lỗi'],
        answer: 0,
        explain: '`tax(100)` cho 10.0, nên `total` trả về 100 + 10.0 = 110.0.',
        hint: ['Tính hàm bên trong trước.'],
      },
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Vì sao nên tách hàm tính toán khỏi hàm in ra?',
        options: [
          'Để dùng lại kết quả tính ở nơi khác mà không bắt buộc in ra màn hình',
          'Để code dài hơn',
          'Vì Python yêu cầu như vậy',
          'Để chương trình chạy nhanh hơn',
        ],
        answer: 0,
        explain: 'Hàm chỉ tính thì dùng được ở mọi nơi: in ra, ghi file, gửi API, hoặc test.',
        hint: ['Nếu sau này cần ghi vào file thay vì in thì sao?'],
      },
      {
        type: 'order',
        skill: 'programming',
        prompt: 'Sắp xếp theo thứ tự chia nhỏ bài toán hợp lý.',
        lines: ['get_input()', 'is_valid(x)', 'calculate(x)', 'show(result)'],
        answer: [0, 1, 2, 3],
        explain: 'Lấy dữ liệu → kiểm tra → tính → hiển thị. Kiểm tra trước khi tính để không tính trên dữ liệu rác.',
        hint: ['Kiểm tra nên đứng trước hay sau khi tính?'],
      },
      {
        type: 'fill',
        skill: 'programming',
        prompt: 'Đặt tên hàm tốt nhất cho việc kiểm tra email hợp lệ.',
        template: 'def ___(email):\n    return "@" in email',
        blanks: [{ options: ['is_valid_email', 'do_stuff', 'check_and_save', 'f'], answer: 0 }],
        explain: 'Hàm trả về True/False nên tên bắt đầu bằng `is_` rất rõ nghĩa.',
        hint: ['Hàm trả True/False thường tên bắt đầu bằng gì?'],
      },
    ],
    lab: {
      task:
        'Viết 5 hàm ngắn, mỗi hàm có `return` và làm đúng một việc: `is_even(n)`, `celsius_to_f(c)`, `biggest(a,b)`, `count_vowels(word)`, `apply_discount(price, pct)`. Gọi thử từng hàm.',
      why: '**Kết quả bắt buộc tuần 5.** Năm hàm này sẽ là đối tượng test đầu tiên của bạn ở tuần 7.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán code 5 hàm và kết quả gọi thử từng hàm',
      checklist: [
        'Đúng 5 hàm, mỗi hàm dùng `return`',
        'Không hàm nào dùng `print` bên trong',
        'Mỗi hàm chỉ làm một việc',
        'Tên hàm nói rõ việc nó làm',
        'Đã gọi thử cả 5 và kết quả đúng',
      ],
    },
    resources: [],
  },

  /* =====================================================================
     TUẦN 6 — List, dictionary và string
     ===================================================================== */
  {
    id: 'f-w6-l1',
    week: 6,
    icon: '📋',
    title: 'List — danh sách nhiều giá trị',
    duration: 20,
    prerequisites: ['f-w5-l4'],
    skills: ['programming'],
    outcomes: ['Tạo list và truy cập bằng index', 'Dùng len và slice'],
    theory: [
      {
        h: 'Một biến giữ nhiều giá trị',
        text:
          'Bạn không muốn có `fruit1`, `fruit2`, `fruit3`. **List** giữ nhiều giá trị trong một cái tên, theo thứ tự.',
        code:
          'fruits = ["táo", "lê", "cam"]\n\nprint(fruits)        # cả list\nprint(len(fruits))   # 3',
        codeLabel: 'Tạo list',
        note: {
          kind: 'info',
          text: 'List dùng ngoặc vuông `[]`, các phần tử cách nhau bởi dấu phẩy. Phần tử có thể khác kiểu nhau, nhưng thực tế nên giữ cùng kiểu.',
        },
      },
      {
        h: 'Index đếm từ 0',
        text:
          'Phần tử đầu tiên ở vị trí **0**, không phải 1. Đây là nguồn bug "off-by-one" kinh điển.',
        code:
          'fruits = ["táo", "lê", "cam"]\n\nprint(fruits[0])    # táo\nprint(fruits[2])    # cam\nprint(fruits[-1])   # cam (cuối cùng)\nprint(fruits[3])    # IndexError!',
        codeLabel: 'Truy cập phần tử',
        note: {
          kind: 'warn',
          text: 'List có 3 phần tử thì index hợp lệ là 0, 1, 2. `fruits[3]` gây **IndexError**. Index âm đếm từ cuối: `-1` là cuối cùng.',
        },
      },
      {
        h: 'Slice — lấy một đoạn',
        text:
          '`[a:b]` lấy từ vị trí `a` đến `b - 1` — giống `range`, số cuối không lấy.',
        code:
          'nums = [10, 20, 30, 40, 50]\n\nprint(nums[1:3])   # [20, 30]\nprint(nums[:2])    # [10, 20]\nprint(nums[3:])    # [40, 50]',
        codeLabel: 'Ba kiểu slice',
        note: {
          kind: 'tip',
          text: 'Bỏ trống bên trái nghĩa là "từ đầu", bỏ trống bên phải nghĩa là "đến hết". Slice luôn trả về một list **mới**.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'list / array', meaning: 'danh sách / mảng', example: 'Loop over the list of users.' },
        { term: 'element / item', meaning: 'phần tử', example: 'The first element is at index zero.' },
        { term: 'index', meaning: 'chỉ số vị trí', example: 'Index out of range.' },
        { term: 'length', meaning: 'độ dài', example: 'Check the length before accessing it.' },
        { term: 'out of range', meaning: 'vượt quá giới hạn', example: 'IndexError: list index out of range.' },
      ],
      sentence: {
        en: 'The list has three elements, so the valid indexes are zero, one and two.',
        vi: 'Danh sách có ba phần tử, nên các chỉ số hợp lệ là 0, 1 và 2.',
      },
      workplaceTask: 'Viết 1 câu tiếng Anh giải thích lỗi `IndexError: list index out of range`.',
      taskHint: 'Mẫu: "This error means the index is larger than the last valid position in the list."',
      minWords: 12,
    },
    math: {
      intuition:
        'List có n phần tử thì index chạy từ 0 đến n−1. Nhớ công thức này là không bao giờ bị IndexError.',
      code: 'nums = [10, 20, 30]\nprint(len(nums))        # 3\nprint(nums[len(nums)-1])  # 30, phần tử cuối',
      check: 'List có 5 phần tử. Index lớn nhất hợp lệ là?',
      checkOptions: ['4', '5', '6', '0'],
      checkAnswer: 0,
      checkExplain: 'n = 5 nên index từ 0 đến 4. `nums[5]` sẽ IndexError.',
    },
    exercises: [
      {
        type: 'out',
        skill: 'programming',
        prompt: 'In ra gì?',
        code: 'a = [1, 2, 3]\nprint(a[0])',
        options: ['1', '2', '0', '3'],
        answer: 0,
        explain: 'Index 0 là phần tử đầu tiên, tức là 1.',
        hint: ['Đếm từ 0.'],
      },
      {
        type: 'out',
        skill: 'programming',
        prompt: 'In ra gì?',
        code: 'a = [10, 20, 30]\nprint(a[-1])',
        options: ['30', '10', '20', 'Lỗi'],
        answer: 0,
        explain: 'Index `-1` là phần tử cuối cùng.',
        hint: ['Số âm đếm từ cuối về đầu.'],
      },
      {
        type: 'out',
        skill: 'programming',
        prompt: 'In ra gì?',
        code: 'n = [1, 2, 3, 4, 5]\nprint(n[1:3])',
        options: ['[2, 3]', '[1, 2, 3]', '[2, 3, 4]', '[1, 2]'],
        answer: 0,
        explain: 'Từ index 1 đến index 2 (3 không lấy) → [2, 3].',
        hint: ['Số cuối của slice không được lấy.'],
      },
      {
        type: 'bug',
        skill: 'programming',
        prompt: 'Code báo IndexError. Dòng nào sai?',
        code: ['a = ["x", "y", "z"]', 'print(a[3])', ''],
        answer: 1,
        explain: 'List có 3 phần tử nên index hợp lệ chỉ 0, 1, 2. Phải dùng `a[2]`.',
        hint: ['Index lớn nhất của list 3 phần tử là bao nhiêu?'],
      },
      {
        type: 'fill',
        skill: 'programming',
        prompt: 'Lấy phần tử cuối cùng của list, không cần biết độ dài.',
        template: 'last = items[___]',
        blanks: [{ options: ['-1', '0', 'len(items)', '1'], answer: 0 }],
        explain: '`-1` luôn là phần tử cuối. `len(items)` sẽ IndexError vì vượt một bậc.',
        hint: ['Index âm.'],
      },
    ],
    lab: {
      task: 'Tạo list 5 món chi tiêu (số tiền), rồi in: tổng, số lớn nhất, số nhỏ nhất, trung bình (làm tròn 2 số).',
      why: 'Chuẩn bị dữ liệu cho Expense Tracker ở tuần 8.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán code và kết quả',
      checklist: [
        'List có 5 số',
        'Dùng `sum`, `max`, `min`, `len`',
        'Trung bình làm tròn 2 chữ số thập phân',
        'Không viết cứng kết quả tính toán',
      ],
    },
    resources: [],
  },

  {
    id: 'f-w6-l2',
    week: 6,
    icon: '🔧',
    title: 'Thao tác với list — thêm, xoá, lặp',
    duration: 20,
    prerequisites: ['f-w6-l1'],
    skills: ['programming'],
    outcomes: ['Dùng append, remove, pop', 'Lặp qua list và cộng dồn'],
    theory: [
      {
        h: 'Thêm và xoá',
        text:
          'List thay đổi được (*mutable*). Các method này sửa trực tiếp list gốc.',
        code:
          'a = [1, 2]\n\na.append(3)      # [1, 2, 3] thêm cuối\na.insert(0, 0)   # [0, 1, 2, 3] chèn\na.remove(2)      # [0, 1, 3] xoá giá trị\nlast = a.pop()   # last=3, a=[0, 1]',
        codeLabel: 'Bốn method hay dùng',
        note: {
          kind: 'warn',
          text: '`remove(2)` xoá **giá trị** 2, không phải index 2. Muốn xoá theo vị trí thì dùng `pop(2)` hoặc `del a[2]`.',
        },
      },
      {
        h: 'Cộng dồn: mẫu accumulator',
        text:
          'Tạo biến tổng bằng 0, lặp qua list, cộng từng phần tử. Mẫu này xuất hiện ở mọi nơi.',
        code:
          'prices = [10, 25, 5]\ntotal = 0\n\nfor p in prices:\n    total += p\n\nprint(total)    # 40',
        codeLabel: 'Accumulator',
        note: {
          kind: 'tip',
          text: 'Với phép cộng đơn giản thì `sum(prices)` ngắn hơn. Nhưng hiểu mẫu accumulator mới xử lý được các việc phức tạp hơn như "chỉ cộng số lớn hơn 10".',
        },
      },
      {
        h: 'Lọc: tạo list mới từ list cũ',
        text:
          'Đừng xoá phần tử khi đang lặp — tạo list mới sẽ đúng và dễ đọc hơn.',
        code:
          'nums = [1, 8, 3, 12]\nbig = []\n\nfor n in nums:\n    if n > 5:\n        big.append(n)\n\nprint(big)    # [8, 12]',
        codeLabel: 'Lọc bằng list mới',
        note: {
          kind: 'bad',
          text: 'Xoá phần tử của một list ngay trong lúc `for` lặp qua nó làm Python bỏ sót phần tử. Luôn tạo list mới.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'append', meaning: 'thêm vào cuối', example: 'Append the new item to the list.' },
        { term: 'remove', meaning: 'loại bỏ', example: 'Remove the item by value.' },
        { term: 'mutable', meaning: 'thay đổi được', example: 'Lists are mutable in Python.' },
        { term: 'filter', meaning: 'lọc', example: 'Filter the list to keep large values.' },
        { term: 'accumulate', meaning: 'cộng dồn', example: 'Accumulate the total in a variable.' },
      ],
      sentence: {
        en: 'I built a new list instead of removing items while looping over the original.',
        vi: 'Tôi tạo một danh sách mới thay vì xoá phần tử trong khi đang lặp qua danh sách gốc.',
      },
      workplaceTask: 'Viết 1 câu tiếng Anh nói bạn đã lọc list theo điều kiện gì.',
      taskHint: 'Mẫu: "I filtered the list to keep only the expenses above fifty dollars."',
      minWords: 11,
    },
    math: null,
    exercises: [
      {
        type: 'out',
        skill: 'programming',
        prompt: 'In ra gì?',
        code: 'a = [1, 2]\na.append(3)\nprint(a)',
        options: ['[1, 2, 3]', '[3, 1, 2]', '[1, 2]', '3'],
        answer: 0,
        explain: '`append` luôn thêm vào cuối list.',
        hint: ['append = thêm vào đuôi.'],
      },
      {
        type: 'out',
        skill: 'programming',
        prompt: 'In ra gì?',
        code: 'a = [10, 20, 30]\na.remove(20)\nprint(a)',
        options: ['[10, 30]', '[20, 30]', '[10, 20]', '[10, 30, 20]'],
        answer: 0,
        explain: '`remove(20)` xoá giá trị 20, không phải index 20.',
        hint: ['remove nhận giá trị hay vị trí?'],
      },
      {
        type: 'out',
        skill: 'programming',
        prompt: 'In ra gì?',
        code: 'total = 0\nfor n in [5, 10, 15]:\n    total += n\nprint(total)',
        options: ['30', '15', '0', '5'],
        answer: 0,
        explain: '5 + 10 + 15 = 30. Đây là mẫu accumulator.',
        hint: ['Cộng dồn từng số.'],
      },
      {
        type: 'order',
        skill: 'programming',
        prompt: 'Sắp xếp để lọc ra các số lớn hơn 5.',
        lines: ['big = []', 'for n in nums:', '    if n > 5:', '        big.append(n)'],
        answer: [0, 1, 2, 3],
        explain: 'Tạo list rỗng → lặp → kiểm tra điều kiện → thêm vào list mới.',
        hint: ['Phải có list rỗng trước khi append vào.'],
      },
      {
        type: 'bug',
        skill: 'programming',
        prompt: 'Code bỏ sót phần tử. Dòng nào sai cách làm?',
        code: ['for n in nums:', '    if n < 5:', '        nums.remove(n)'],
        answer: 2,
        explain: 'Xoá phần tử ngay trong lúc `for` đang lặp qua chính list đó làm Python bỏ sót. Nên tạo list mới.',
        hint: ['Sửa list ngay khi đang lặp qua nó có an toàn không?'],
      },
    ],
    lab: {
      task: 'Viết menu CLI quản lý list chi tiêu: `add` (thêm số tiền), `list` (in từng món kèm số thứ tự), `del` (xoá theo số thứ tự), `total`, `quit`.',
      why: 'Đây gần như chính là Expense Tracker của tuần 8 — chỉ còn thiếu ghi file.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán một lần chạy dùng cả 5 lệnh',
      checklist: [
        'Dùng `while True` và `break`',
        'Có đủ 5 lệnh',
        '`list` in kèm số thứ tự cho người dùng dễ chọn khi xoá',
        '`del` với số thứ tự không tồn tại không làm sập chương trình',
        'Tách ít nhất 2 hàm (vd: `show_items`, `add_item`)',
      ],
    },
    resources: [],
  },

  {
    id: 'f-w6-l3',
    week: 6,
    icon: '📖',
    title: 'Dictionary — tra theo tên thay vì theo số',
    duration: 20,
    prerequisites: ['f-w6-l2'],
    skills: ['programming'],
    outcomes: ['Tạo và truy cập dict', 'Dùng get để tránh KeyError'],
    theory: [
      {
        h: 'Khi index số không đủ nghĩa',
        text:
          '`student[0]` là gì? Tên? Tuổi? Bạn phải nhớ. **Dictionary** cho bạn tra theo **tên khoá**.',
        code:
          'student = {\n    "name": "Ken",\n    "age": 20,\n    "gpa": 3.8\n}\n\nprint(student["name"])   # Ken',
        codeLabel: 'Dict dùng ngoặc nhọn',
        note: {
          kind: 'info',
          text: 'Mỗi phần tử là một cặp `key: value`. Key thường là chuỗi và **phải duy nhất** — gán lại cùng key sẽ ghi đè giá trị cũ.',
        },
      },
      {
        h: 'Thêm, sửa, xoá',
        text:
          'Gán vào một key chưa có thì tạo mới; gán vào key đã có thì cập nhật.',
        code:
          'student["city"] = "Adelaide"   # thêm mới\nstudent["age"] = 21            # cập nhật\ndel student["gpa"]             # xoá\n\nprint(len(student))            # 3',
        codeLabel: 'Ba thao tác',
      },
      {
        h: 'get() thay vì [] để không sập',
        text:
          'Truy cập key không tồn tại bằng `[]` gây **KeyError** và dừng chương trình. `get()` trả về `None` hoặc giá trị mặc định.',
        code:
          'print(student["phone"])        # KeyError!\n\nprint(student.get("phone"))         # None\nprint(student.get("phone", "N/A"))  # N/A',
        codeLabel: 'An toàn hơn',
        note: {
          kind: 'tip',
          text: 'Dùng `"phone" in student` để kiểm tra key có tồn tại. Lặp qua dict: `for k, v in student.items()`.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'dictionary / map', meaning: 'từ điển, cặp khoá-giá trị', example: 'Store the config in a dictionary.' },
        { term: 'key', meaning: 'khoá', example: 'Each key must be unique.' },
        { term: 'value', meaning: 'giá trị', example: 'Look up the value by key.' },
        { term: 'lookup', meaning: 'tra cứu', example: 'A dictionary lookup is fast.' },
        { term: 'missing key', meaning: 'khoá không tồn tại', example: 'KeyError means the key is missing.' },
      ],
      sentence: {
        en: 'I used get with a default value so a missing key does not crash the program.',
        vi: 'Tôi dùng get với giá trị mặc định để khoá không tồn tại không làm sập chương trình.',
      },
      workplaceTask: 'Viết 1 câu tiếng Anh giải thích khi nào nên dùng dict thay vì list.',
      taskHint: 'Mẫu: "Use a dictionary when you want to look data up by a name instead of a numeric position."',
      minWords: 13,
    },
    math: null,
    exercises: [
      {
        type: 'out',
        skill: 'programming',
        prompt: 'In ra gì?',
        code: 'd = {"a": 1, "b": 2}\nprint(d["b"])',
        options: ['2', 'b', '1', 'KeyError'],
        answer: 0,
        explain: 'Key `"b"` ứng với value 2.',
        hint: ['Tra theo tên khoá.'],
      },
      {
        type: 'out',
        skill: 'programming',
        prompt: 'In ra gì?',
        code: 'd = {"a": 1}\nprint(d.get("z", 0))',
        options: ['0', 'None', 'KeyError', 'z'],
        answer: 0,
        explain: 'Key `"z"` không tồn tại nên `get` trả về giá trị mặc định 0.',
        hint: ['Tham số thứ hai của get là gì?'],
      },
      {
        type: 'out',
        skill: 'programming',
        prompt: 'In ra gì?',
        code: 'd = {"a": 1}\nd["a"] = 5\nprint(d)',
        options: ["{'a': 5}", "{'a': 1, 'a': 5}", "{'a': 1}", 'KeyError'],
        answer: 0,
        explain: 'Key phải duy nhất, nên gán lại cùng key sẽ ghi đè giá trị cũ.',
        hint: ['Dict có cho 2 key giống nhau không?'],
      },
      {
        type: 'match',
        skill: 'programming',
        prompt: 'Nối cấu trúc với trường hợp dùng.',
        pairs: [
          { a: 'list', b: 'Dãy có thứ tự, tra theo số' },
          { a: 'dict', b: 'Tra theo tên khoá' },
          { a: 'd.get(k, x)', b: 'Tra an toàn, có mặc định' },
          { a: 'k in d', b: 'Kiểm tra key tồn tại' },
        ],
        explain: 'List cho thứ tự, dict cho tra cứu theo tên.',
        hint: ['Cái nào dùng số làm index?'],
      },
      {
        type: 'bug',
        skill: 'programming',
        prompt: 'Code sập với KeyError khi thiếu email. Dòng nào nên sửa?',
        code: ['user = {"name": "Ken"}', 'print(user["email"])', ''],
        answer: 1,
        explain: 'Dùng `user.get("email", "chưa có")` để không sập khi key thiếu.',
        hint: ['Cách truy cập nào an toàn hơn?'],
      },
    ],
    lab: {
      task: 'Nâng cấp expense tracker: mỗi món chi tiêu là một dict `{"name": ..., "amount": ...}`. Lưu trong list. In bảng có tên và số tiền.',
      why: 'Dữ liệu thật luôn có nhiều trường. Đây là bước từ "list số" lên "list bản ghi".',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán code và kết quả in bảng',
      checklist: [
        'Mỗi món là một dict có ít nhất 2 key',
        'Các món được lưu trong một list',
        'In bảng gồm tên và số tiền, thẳng cột',
        'Tổng tiền tính từ key `amount`',
        'Truy cập key dùng `.get()` ở nơi có thể thiếu',
      ],
    },
    resources: [],
  },

  {
    id: 'f-w6-l4',
    week: 6,
    icon: '✂️',
    title: 'String methods — xử lý văn bản',
    duration: 25,
    prerequisites: ['f-w6-l3'],
    skills: ['programming'],
    outcomes: ['Dùng strip, lower, split, join', 'Hiểu chuỗi là immutable'],
    theory: [
      {
        h: 'Bốn method cứu bạn khỏi dữ liệu bẩn',
        text:
          'Người dùng gõ ` Ken ` với khoảng trắng, hoặc `KEN` chữ hoa. Code của bạn phải chịu được.',
        code:
          's = "  Ken  "\n\nprint(s.strip())        # "Ken"\nprint(s.strip().lower()) # "ken"\nprint("a,b,c".split(",")) # ["a","b","c"]\nprint("-".join(["a","b"])) # "a-b"',
        codeLabel: 'strip, lower, split, join',
        note: {
          kind: 'tip',
          text: '`strip()` cắt khoảng trắng hai đầu. `lower()` về chữ thường. Luôn `.strip()` dữ liệu từ `input()` — đây là thói quen chống bug rất hiệu quả.',
        },
      },
      {
        h: 'Chuỗi là immutable',
        text:
          'Khác list, bạn **không sửa được** chuỗi tại chỗ. Mọi method đều trả về chuỗi **mới**.',
        code:
          's = "hello"\ns.upper()\nprint(s)           # hello (không đổi!)\n\ns = s.upper()\nprint(s)           # HELLO',
        codeLabel: 'Phải gán lại',
        note: {
          kind: 'warn',
          text: 'Đây là lỗi thầm lặng hay gặp: gọi `s.upper()` mà không gán lại thì không có gì thay đổi, và Python không báo gì cả.',
        },
      },
      {
        h: 'Kiểm tra nội dung chuỗi',
        text:
          'Dùng `in` để tìm chuỗi con, `startswith`/`endswith` cho đầu và cuối.',
        code:
          'email = "ken@flinders.edu.au"\n\nprint("@" in email)                # True\nprint(email.endswith(".au"))       # True\nprint(email.split("@")[1])         # flinders.edu.au',
        codeLabel: 'Kiểm tra và tách',
        note: {
          kind: 'info',
          text: '`split("@")` cho `["ken", "flinders.edu.au"]`, nên `[1]` là phần domain. Ghép split với index là cách tách chuỗi rất nhanh.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'strip / trim', meaning: 'cắt khoảng trắng', example: 'Strip the whitespace before saving.' },
        { term: 'immutable', meaning: 'không thay đổi được', example: 'Strings are immutable.' },
        { term: 'split', meaning: 'tách chuỗi', example: 'Split the line by comma.' },
        { term: 'join', meaning: 'nối lại', example: 'Join the parts with a dash.' },
        { term: 'whitespace', meaning: 'khoảng trắng', example: 'Remove the leading whitespace.' },
      ],
      sentence: {
        en: 'Strings are immutable, so every method returns a new string instead of changing the original.',
        vi: 'Chuỗi không thay đổi được, nên mọi method trả về một chuỗi mới thay vì sửa chuỗi gốc.',
      },
      workplaceTask: 'Viết 2 câu tiếng Anh: câu 1 nói vì sao phải strip input, câu 2 nói chuỗi là immutable.',
      taskHint: 'Mẫu: "I always strip the user input because extra whitespace causes comparison bugs. Strings are immutable, so I assign the result back to the variable."',
      minWords: 18,
    },
    math: null,
    exercises: [
      {
        type: 'out',
        skill: 'programming',
        prompt: 'In ra gì?',
        code: 's = "  hi  "\nprint(s.strip())',
        options: ['hi', '  hi  ', 'HI', 'h i'],
        answer: 0,
        explain: '`strip()` cắt khoảng trắng ở hai đầu.',
        hint: ['strip = cắt bỏ hai bên.'],
      },
      {
        type: 'out',
        skill: 'programming',
        prompt: 'In ra gì?',
        code: 's = "hello"\ns.upper()\nprint(s)',
        options: ['hello', 'HELLO', 'Hello', 'Lỗi'],
        answer: 0,
        explain: 'Chuỗi là immutable: `s.upper()` trả về chuỗi mới nhưng không ai nhận, nên `s` không đổi.',
        hint: ['Kết quả của s.upper() được gán cho ai?'],
      },
      {
        type: 'out',
        skill: 'programming',
        prompt: 'In ra gì?',
        code: 'print("a,b,c".split(","))',
        options: ["['a', 'b', 'c']", "'a b c'", "['a,b,c']", "'abc'"],
        answer: 0,
        explain: '`split(",")` tách chuỗi tại mỗi dấu phẩy và trả về một list.',
        hint: ['split trả về kiểu gì?'],
      },
      {
        type: 'fill',
        skill: 'programming',
        prompt: 'So sánh tên không phân biệt hoa-thường và khoảng trắng.',
        template: 'if name.strip().___() == "ken":',
        blanks: [{ options: ['lower', 'upper', 'title', 'strip'], answer: 0 }],
        explain: 'Đưa cả hai về chữ thường rồi so sánh. `"ken"` bên phải đã là chữ thường.',
        hint: ['Bên phải đang viết chữ thường.'],
      },
      {
        type: 'bug',
        skill: 'programming',
        prompt: 'So sánh luôn False dù người dùng gõ đúng "ken". Dòng nào sai?',
        code: ['name = input("Tên? ")', 'if name == "ken":', '    print("Chào")'],
        answer: 1,
        explain: 'Người dùng có thể gõ " Ken " hoặc "KEN". Sửa thành `name.strip().lower() == "ken"`.',
        hint: ['Dữ liệu người dùng gõ có sạch không?'],
      },
    ],
    lab: {
      task:
        'Ship **Contact List CLI**: menu `add` (hỏi tên và email, strip + lower email, kiểm tra có `@`), `list` (in bảng), `find` (tìm theo một phần của tên), `quit`. Lưu bằng list of dict.',
      why: '**Kết quả bắt buộc tuần 6.** Ghép list, dict, string và hàm vào một app chạy được.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán một lần chạy dùng add, list, find và quit',
      checklist: [
        'Mỗi liên hệ là một dict trong một list',
        'Email được `.strip().lower()` trước khi lưu',
        'Từ chối email không có ký tự `@`',
        '`find` không phân biệt hoa-thường',
        'Tách ít nhất 3 hàm có `return`',
      ],
    },
    resources: [],
  },

  /* =====================================================================
     TUẦN 7 — Lỗi, debugging và test cơ bản
     ===================================================================== */
  {
    id: 'f-w7-l1',
    week: 7,
    icon: '⚠️',
    title: 'Đọc error message — lỗi đang nói gì với bạn',
    duration: 20,
    prerequisites: ['f-w6-l4'],
    skills: ['programming', 'english'],
    outcomes: ['Đọc traceback từ dưới lên', 'Nhận diện 5 loại lỗi thường gặp'],
    theory: [
      {
        h: 'Lỗi không phải lời mắng — nó là bản đồ',
        text:
          'Người mới thấy chữ đỏ là đóng terminal. Nhưng Python đang cho bạn **ba thông tin miễn phí**: lỗi loại gì, ở dòng nào, và vì sao.',
        code:
          'Traceback (most recent call last):\n  File "main.py", line 3, in <module>\n    print(age + 1)\nTypeError: can only concatenate str (not "int") to str',
        codeLabel: 'Một traceback đầy đủ',
        note: {
          kind: 'tip',
          text: 'Đọc **dòng cuối cùng trước** — đó là loại lỗi và lý do. Rồi nhìn `line 3` để biết chỗ nào. Phần giữa chỉ là đường đi của chương trình.',
        },
      },
      {
        h: 'Năm loại lỗi bạn sẽ gặp 90% thời gian',
        text:
          '• **SyntaxError** — câu viết sai ngữ pháp. Thiếu `:`, `)`, `"`. Chương trình **không chạy dòng nào**.\n' +
          '• **NameError** — dùng tên chưa tạo. Thường do gõ sai tên hoặc gọi trước khi gán.\n' +
          '• **TypeError** — kiểu không làm được việc đó. Kinh điển: `"20" + 5`.\n' +
          '• **IndexError** — index vượt quá list.\n' +
          '• **KeyError** — key không có trong dict.\n\n' +
          'Thêm một cái nữa hay gặp: **ValueError** — kiểu đúng nhưng giá trị không dùng được, như `int("abc")`.',
        note: {
          kind: 'info',
          text: 'Tên lỗi nói rất rõ nếu bạn biết từ: *Name* = tên, *Type* = kiểu, *Index* = chỉ số, *Key* = khoá, *Value* = giá trị, *Syntax* = cú pháp.',
        },
      },
      {
        h: 'Quy trình 3 bước khi gặp lỗi',
        text:
          '**1. Đọc dòng cuối.** Loại lỗi gì, nói gì?\n' +
          '**2. Mở đúng số dòng đó.** Nhìn chính dòng ấy và dòng ngay trên.\n' +
          '**3. In ra giá trị đang nghi ngờ.** `print(type(x), x)` trả lời được phần lớn câu hỏi.\n\n' +
          'Chỉ sau 3 bước này mới nên tìm Google hoặc hỏi AI — và khi hỏi, dán đúng dòng lỗi đó vào.',
        note: {
          kind: 'warn',
          text: 'Đừng sửa code ngẫu nhiên cho tới khi hết lỗi. Cách đó thường tạo ra 2 bug mới và bạn vẫn không hiểu gì.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'traceback', meaning: 'dấu vết lỗi', example: 'Read the traceback from the bottom.' },
        { term: 'raise', meaning: 'phát sinh lỗi', example: 'This line raises a TypeError.' },
        { term: 'unexpected', meaning: 'không mong đợi', example: 'SyntaxError: unexpected indent.' },
        { term: 'reproduce', meaning: 'tái hiện lỗi', example: 'I reproduced the issue locally.' },
        { term: 'root cause', meaning: 'nguyên nhân gốc', example: 'The root cause was a missing conversion.' },
      ],
      sentence: {
        en: 'I reproduced the issue and found the root cause on line 3: the value was a string, not an integer.',
        vi: 'Tôi đã tái hiện được lỗi và tìm ra nguyên nhân gốc ở dòng 3: giá trị là chuỗi, không phải số nguyên.',
      },
      workplaceTask:
        'Viết một **bug report** 3 câu bằng tiếng Anh: (1) bạn làm gì, (2) lỗi gì xuất hiện, (3) bạn nghĩ nguyên nhân là gì.',
      taskHint: 'Mẫu: "I ran main.py and entered 20 as the age. The program raised a TypeError on line 3. I think the root cause is that input() returns a string and the code adds a number to it."',
      minWords: 26,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Trong một traceback, dòng nào nên đọc TRƯỚC?',
        options: ['Dòng cuối cùng', 'Dòng đầu tiên', 'Dòng giữa', 'Không cần đọc'],
        answer: 0,
        explain: 'Dòng cuối chứa loại lỗi và lý do — thông tin hữu ích nhất.',
        hint: ['Loại lỗi nằm ở đâu trong traceback?'],
      },
      {
        type: 'match',
        skill: 'programming',
        prompt: 'Nối loại lỗi với nguyên nhân.',
        pairs: [
          { a: 'SyntaxError', b: 'Thiếu dấu : hoặc )' },
          { a: 'NameError', b: 'Dùng biến chưa tạo' },
          { a: 'TypeError', b: 'Cộng chuỗi với số' },
          { a: 'KeyError', b: 'Key không có trong dict' },
        ],
        explain: 'Tên lỗi chỉ ra loại vấn đề: cú pháp, tên, kiểu, hay khoá.',
        hint: ['Dịch nghĩa tên lỗi sang tiếng Việt.'],
      },
      {
        type: 'mc',
        skill: 'programming',
        prompt: '`int("abc")` gây lỗi gì?',
        options: ['ValueError', 'TypeError', 'NameError', 'SyntaxError'],
        answer: 0,
        explain: 'Kiểu đưa vào đúng (một chuỗi), nhưng **giá trị** "abc" không đổi được thành số → ValueError.',
        hint: ['Kiểu đúng hay giá trị sai?'],
      },
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Việc nên làm NGAY khi thấy `TypeError` ở dòng 5?',
        options: [
          'Mở dòng 5 và in ra type() của các biến ở đó',
          'Viết lại cả file',
          'Cài lại Python',
          'Thêm try/except cho hết lỗi',
        ],
        answer: 0,
        explain: 'TypeError là về kiểu dữ liệu, nên xem kiểu thật của biến là bước chẩn đoán nhanh nhất.',
        hint: ['TypeError liên quan tới cái gì?'],
      },
      {
        type: 'bug',
        skill: 'programming',
        prompt: 'Lỗi `NameError: name "nam" is not defined`. Dòng nào gây lỗi?',
        code: ['name = "Ken"', 'print(nam)', ''],
        answer: 1,
        explain: 'Dòng 2 gõ thiếu chữ `e`: `nam` thay vì `name`. NameError rất hay là lỗi gõ sai tên.',
        hint: ['So sánh từng chữ của tên biến ở hai dòng.'],
      },
    ],
    lab: {
      task:
        'Tạo file `errors.py`, cố tình viết 5 lỗi khác nhau (mỗi lần một lỗi, chạy, đọc traceback, ghi lại dòng cuối, rồi sửa): SyntaxError, NameError, TypeError, IndexError, KeyError.',
      why: 'Chủ động gây lỗi một lần giúp bạn nhận ra chúng trong 2 giây thay vì 20 phút.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán 5 dòng lỗi cuối cùng bạn thu được (mỗi lỗi một dòng)',
      checklist: [
        'Đã gây và đọc cả 5 loại lỗi',
        'Ghi lại đúng dòng cuối của mỗi traceback',
        'Đã sửa được cả 5 lỗi',
        'Giải thích được bằng một câu mỗi lỗi nghĩa là gì',
      ],
    },
    resources: [],
  },

  {
    id: 'f-w7-l2',
    week: 7,
    icon: '🛡️',
    title: 'try/except — chương trình không sập',
    duration: 20,
    prerequisites: ['f-w7-l1'],
    skills: ['programming'],
    outcomes: ['Dùng try/except cho input không hợp lệ', 'Biết khi nào KHÔNG nên bắt lỗi'],
    theory: [
      {
        h: 'Bắt lỗi thay vì để sập',
        text:
          'Người dùng gõ "hai mươi" vào chỗ cần số. `int()` sẽ ValueError và chương trình chết. `try/except` cho bạn xử lý tình huống đó.',
        code:
          'try:\n    age = int(input("Tuổi? "))\n    print(age + 1)\nexcept ValueError:\n    print("Vui lòng nhập một số")',
        codeLabel: 'Bắt đúng một loại lỗi',
        note: {
          kind: 'info',
          text: 'Python thử chạy phần trong `try`. Nếu có ValueError, nó nhảy sang `except` thay vì sập. Các lỗi khác vẫn sập — và như thế là đúng.',
        },
      },
      {
        h: 'Ghép với while để hỏi lại',
        text:
          'Mẫu này xuất hiện trong mọi app có nhập liệu:',
        code:
          'while True:\n    try:\n        age = int(input("Tuổi? "))\n        break\n    except ValueError:\n        print("Phải là số, thử lại")\n\nprint(f"Tuổi: {age}")',
        codeLabel: 'Hỏi tới khi nhập đúng',
      },
      {
        h: 'Đừng bắt tất cả',
        text:
          'Viết `except:` trần hoặc `except Exception:` sẽ nuốt **mọi** lỗi, kể cả lỗi code của bạn. Bug sẽ im lặng và bạn không bao giờ tìm ra.',
        code:
          '# Tệ: che hết mọi lỗi\ntry:\n    do_something()\nexcept:\n    pass\n\n# Tốt: chỉ bắt lỗi mình lường trước\nexcept ValueError:\n    print("Dữ liệu sai")',
        codeLabel: 'So sánh',
        note: {
          kind: 'bad',
          text: '`except: pass` là một trong những dòng code nguy hiểm nhất với người mới. Nó biến lỗi thành sự im lặng.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'exception', meaning: 'ngoại lệ / lỗi lúc chạy', example: 'Catch the exception and show a message.' },
        { term: 'handle', meaning: 'xử lý', example: 'Handle invalid input gracefully.' },
        { term: 'crash', meaning: 'sập chương trình', example: 'The program crashes on bad input.' },
        { term: 'gracefully', meaning: 'êm, không sập', example: 'Fail gracefully with a clear message.' },
        { term: 'silently', meaning: 'âm thầm', example: 'Never swallow errors silently.' },
      ],
      sentence: {
        en: 'I catch only ValueError, because swallowing every exception would hide real bugs.',
        vi: 'Tôi chỉ bắt ValueError, vì nuốt mọi ngoại lệ sẽ che mất bug thật.',
      },
      workplaceTask: 'Viết 1 câu tiếng Anh giải thích vì sao `except: pass` là ý tưởng tồi.',
      taskHint: 'Mẫu: "A bare except hides every error, so real bugs fail silently and become very hard to find."',
      minWords: 13,
    },
    math: null,
    exercises: [
      {
        type: 'out',
        skill: 'programming',
        prompt: 'Người dùng gõ "abc". In ra gì?',
        code: 'try:\n    n = int("abc")\n    print(n)\nexcept ValueError:\n    print("sai")',
        options: ['sai', 'abc', '0', 'Chương trình sập'],
        answer: 0,
        explain: '`int("abc")` gây ValueError, nên Python nhảy sang `except` và in "sai".',
        hint: ['int("abc") gây lỗi gì?'],
      },
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Vì sao `except: pass` là code tệ?',
        options: [
          'Nó che mọi lỗi, kể cả bug thật, và không để lại dấu vết',
          'Nó làm chương trình chạy chậm',
          'Python không cho phép',
          'Nó chỉ bắt được ValueError',
        ],
        answer: 0,
        explain: 'Bắt mọi lỗi rồi không làm gì biến bug thành sự im lặng — rất khó tìm về sau.',
        hint: ['"pass" nghĩa là không làm gì cả.'],
      },
      {
        type: 'fill',
        skill: 'programming',
        prompt: 'Bắt đúng loại lỗi khi đổi chuỗi thành số.',
        template: 'try:\n    n = int(s)\nexcept ___:\n    print("Không phải số")',
        blanks: [{ options: ['ValueError', 'TypeError', 'NameError', 'Exception'], answer: 0 }],
        explain: '`int("abc")` gây ValueError: kiểu đúng nhưng giá trị không chuyển được.',
        hint: ['Kiểu đúng, giá trị sai → lỗi gì?'],
      },
      {
        type: 'order',
        skill: 'programming',
        prompt: 'Sắp xếp để hỏi lại tới khi nhập đúng số.',
        lines: ['while True:', '    try:', '        n = int(input("Số? "))', '        break', '    except ValueError:', '        print("Thử lại")'],
        answer: [0, 1, 2, 3, 4, 5],
        explain: 'while bọc ngoài, try bên trong, `break` khi thành công, `except` để hỏi lại.',
        hint: ['break phải nằm trong try, sau dòng int().'],
      },
      {
        type: 'bug',
        skill: 'programming',
        prompt: 'Chương trình im lặng khi có bug. Dòng nào là vấn đề?',
        code: ['try:', '    result = calculate(data)', 'except:', '    pass'],
        answer: 2,
        explain: '`except:` trần bắt mọi lỗi và `pass` bỏ qua hết. Phải nêu rõ loại lỗi và xử lý tử tế.',
        hint: ['Dòng nào bắt quá nhiều thứ?'],
      },
    ],
    lab: {
      task: 'Thêm `try/except ValueError` vào expense tracker: nhập số tiền sai thì nhắc và hỏi lại, không sập.',
      why: 'App thật phải chịu được dữ liệu rác. Đây là khác biệt giữa bài tập và sản phẩm.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán một lần chạy có nhập sai ít nhất 2 lần rồi nhập đúng',
      checklist: [
        'Bắt cụ thể `ValueError`, không dùng `except:` trần',
        'Thông báo lỗi nói rõ cần nhập gì',
        'Chương trình hỏi lại thay vì thoát',
        'Không có `pass` trong phần except',
      ],
    },
    resources: [],
  },

  {
    id: 'f-w7-l3',
    week: 7,
    icon: '🔍',
    title: 'Debugging — tìm bug một cách có hệ thống',
    duration: 20,
    prerequisites: ['f-w7-l2'],
    skills: ['programming'],
    outcomes: ['Dùng print để thu hẹp vùng lỗi', 'Phân biệt lỗi sập và lỗi kết quả sai'],
    theory: [
      {
        h: 'Hai loại bug khác nhau hoàn toàn',
        text:
          '**Bug sập** — có traceback, chỉ đúng dòng. Loại này dễ.\n\n' +
          '**Bug kết quả sai** — chương trình chạy xong, không lỗi, nhưng số ra sai. Loại này khó hơn nhiều vì không có ai chỉ chỗ cho bạn.\n\n' +
          'Với loại thứ hai, bạn cần **thu hẹp** vùng nghi ngờ thay vì đọc lại cả file.',
      },
      {
        h: 'print-debugging: in giá trị giữa đường',
        text:
          'Đặt `print` ở các điểm nghi ngờ để xem dữ liệu thật đang là gì. Luôn in kèm nhãn và kiểu.',
        code:
          'def total(prices):\n    s = 0\n    for p in prices:\n        print("đang cộng:", p, type(p))\n        s += p\n    print("tổng:", s)\n    return s',
        codeLabel: 'Soi từng bước',
        note: {
          kind: 'tip',
          text: 'In kèm `type()` giải quyết rất nhiều bug: bạn tưởng đang cộng số nhưng thực tế đang nối chuỗi.',
        },
      },
      {
        h: 'Chia đôi để tìm nhanh',
        text:
          'Có 40 dòng không biết sai ở đâu? Đặt một `print` ở giữa:\n\n' +
          '• Giá trị **đúng** tại điểm giữa → bug ở nửa sau\n' +
          '• Giá trị **sai** tại điểm giữa → bug ở nửa trước\n\n' +
          'Lặp lại. Mỗi lần bạn loại bỏ một nửa, nên 40 dòng chỉ cần khoảng 5–6 lần kiểm tra.',
        note: {
          kind: 'info',
          text: 'Đây đúng là binary search bạn gặp ở game đoán số. Cùng một ý tưởng, dùng cho việc tìm bug.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'debug', meaning: 'gỡ lỗi', example: 'I spent an hour debugging this function.' },
        { term: 'narrow down', meaning: 'thu hẹp phạm vi', example: 'Narrow down the problem to one function.' },
        { term: 'expected vs actual', meaning: 'kỳ vọng và thực tế', example: 'Expected 40 but actual was 0.' },
        { term: 'step through', meaning: 'chạy từng bước', example: 'Step through the loop one iteration at a time.' },
        { term: 'assumption', meaning: 'giả định', example: 'Check your assumptions about the data type.' },
      ],
      sentence: {
        en: 'Expected 40 but the actual result was 0, so I printed the value inside the loop to narrow it down.',
        vi: 'Kỳ vọng là 40 nhưng kết quả thực tế là 0, nên tôi in giá trị trong vòng lặp để thu hẹp phạm vi.',
      },
      workplaceTask: 'Viết 2 câu tiếng Anh theo mẫu expected/actual về một bug bạn vừa sửa.',
      taskHint: 'Mẫu: "Expected the total to be 40, but the actual output was 400. The values were strings, so the plus operator joined them instead of adding."',
      minWords: 20,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Loại bug nào khó tìm hơn?',
        options: [
          'Chương trình chạy xong nhưng kết quả sai',
          'Chương trình sập với traceback',
          'Chương trình không chạy vì SyntaxError',
          'Tất cả như nhau',
        ],
        answer: 0,
        explain: 'Bug sập có traceback chỉ đúng dòng. Bug kết quả sai không có ai chỉ chỗ cho bạn.',
        hint: ['Cái nào có traceback giúp bạn?'],
      },
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Nên in gì kèm giá trị khi debug?',
        options: ['Cả nhãn và `type()` của biến', 'Chỉ giá trị', 'Chỉ tên biến', 'Không cần in gì'],
        answer: 0,
        explain: 'Nhãn giúp biết print nào là của ai; `type()` phát hiện ngay chuyện chuỗi bị tưởng là số.',
        hint: ['Rất nhiều bug là do kiểu dữ liệu.'],
      },
      {
        type: 'out',
        skill: 'programming',
        prompt: 'Tổng in ra là gì (và đây là bug)?',
        code: 'prices = ["10", "20"]\ns = ""\nfor p in prices:\n    s += p\nprint(s)',
        options: ['1020', '30', '0', 'TypeError'],
        answer: 0,
        explain: 'Các giá trị là chuỗi và `s` khởi tạo là chuỗi rỗng, nên `+=` nối chuỗi: "1020". Cần `int(p)` và `s = 0`.',
        hint: ['Để ý ngoặc kép trong list và giá trị khởi tạo của s.'],
      },
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Bạn đặt print ở giữa 40 dòng và thấy giá trị ĐÚNG. Bug ở đâu?',
        options: ['Ở nửa sau', 'Ở nửa trước', 'Ở dòng print', 'Không có bug'],
        answer: 0,
        explain: 'Đúng tới điểm giữa nghĩa là nửa đầu ổn. Thu hẹp sang nửa sau.',
        hint: ['Dữ liệu còn đúng tới đâu?'],
      },
      {
        type: 'bug',
        skill: 'programming',
        prompt: 'Hàm luôn trả về 0. Dòng nào sai?',
        code: ['def total(prices):', '    s = 0', '    for p in prices:', '        s + p', '    return s'],
        answer: 3,
        explain: 'Dòng 4 tính `s + p` nhưng không gán lại. Phải là `s += p` hoặc `s = s + p`.',
        hint: ['Kết quả của phép cộng ở dòng 4 được lưu vào đâu?'],
      },
    ],
    lab: {
      task:
        'Lấy một hàm trong project của bạn, cố tình sửa cho sai kết quả (không sập), rồi dùng print-debugging tìm lại bug. Ghi lại: expected, actual, nguyên nhân, cách sửa.',
      why: 'Quy trình này là thứ bạn sẽ dùng mỗi ngày trong internship.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán 4 dòng: Expected / Actual / Root cause / Fix',
      checklist: [
        'Có ghi rõ expected và actual',
        'Đã dùng print để thu hẹp vùng lỗi, không đọc chay',
        'Xác định được nguyên nhân gốc, không chỉ "sửa cho chạy"',
        'Đã xoá các print debug sau khi sửa xong',
      ],
    },
    resources: [],
  },

  {
    id: 'f-w7-l4',
    week: 7,
    icon: '✅',
    title: 'Test đầu tiên — máy tự kiểm tra code cho bạn',
    duration: 25,
    prerequisites: ['f-w7-l3'],
    skills: ['programming'],
    outcomes: ['Viết test bằng assert', 'Hiểu vì sao test quan trọng khi refactor'],
    theory: [
      {
        h: 'assert — kiểm tra một điều phải đúng',
        text:
          'Thử tay thì mỏi và dễ quên. `assert` nói: "điều này phải đúng, nếu sai thì báo ngay".',
        code:
          'def add(a, b):\n    return a + b\n\nassert add(2, 3) == 5\nassert add(0, 0) == 0\nassert add(-1, 1) == 0\n\nprint("Tất cả test đã qua!")',
        codeLabel: 'Ba test cho một hàm',
        note: {
          kind: 'info',
          text: 'Nếu mọi `assert` đúng, chương trình chạy im lặng tới dòng print. Nếu một cái sai, bạn nhận AssertionError ngay tại dòng đó.',
        },
      },
      {
        h: 'Test cái gì: thường, biên, và lạ',
        text:
          'Với mỗi hàm, nghĩ ba nhóm:\n\n' +
          '• **Trường hợp thường** — đầu vào bình thường nhất\n' +
          '• **Trường hợp biên** — 0, list rỗng, chuỗi rỗng, số âm\n' +
          '• **Trường hợp lạ** — dữ liệu người dùng gõ sai\n\n' +
          'Bug hầu như luôn trốn ở nhóm thứ hai.',
        code:
          'assert count_vowels("hello") == 2   # thường\nassert count_vowels("") == 0        # biên\nassert count_vowels("xyz") == 0     # không có nguyên âm',
        codeLabel: 'Ba nhóm test',
      },
      {
        h: 'Test là lưới an toàn khi sửa code',
        text:
          'Giá trị thật của test không phải lúc viết, mà là **lần sau** khi bạn sửa hàm đó. Có test, bạn sửa xong chạy lại là biết ngay còn đúng hay không.',
        code:
          '# Thêm thông báo cho test dễ đọc\nassert add(2, 3) == 5, "add(2,3) phải bằng 5"',
        codeLabel: 'assert có thông báo',
        note: {
          kind: 'tip',
          text: 'Sau này bạn sẽ dùng `pytest` để chạy hàng trăm test một lệnh. Nhưng `assert` chính là cốt lõi của mọi framework test.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'test case', meaning: 'trường hợp kiểm thử', example: 'Add a test case for an empty list.' },
        { term: 'edge case', meaning: 'trường hợp biên', example: 'Zero is an important edge case.' },
        { term: 'assert', meaning: 'khẳng định phải đúng', example: 'Assert that the result equals five.' },
        { term: 'pass / fail', meaning: 'đạt / không đạt', example: 'All tests pass.' },
        { term: 'regression', meaning: 'lỗi quay lại sau khi sửa', example: 'Tests catch regressions early.' },
      ],
      sentence: {
        en: 'I added three test cases, including an edge case for an empty input, and all tests pass.',
        vi: 'Tôi đã thêm ba trường hợp kiểm thử, gồm một trường hợp biên cho đầu vào rỗng, và tất cả đều đạt.',
      },
      workplaceTask: 'Viết 2 câu tiếng Anh nói bạn viết bao nhiêu test, test gì, và kết quả.',
      taskHint: 'Mẫu: "I wrote five assertions for is_even, including negative numbers and zero. All of them pass."',
      minWords: 16,
    },
    math: null,
    exercises: [
      {
        type: 'out',
        skill: 'programming',
        prompt: 'In ra gì?',
        code: 'def add(a, b):\n    return a + b\n\nassert add(2, 2) == 4\nprint("ok")',
        options: ['ok', 'AssertionError', '4', 'Không in gì'],
        answer: 0,
        explain: 'assert đúng nên không có gì xảy ra, chương trình chạy tiếp và in "ok".',
        hint: ['2 + 2 có bằng 4 không?'],
      },
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Xảy ra gì nếu `assert add(2, 2) == 5`?',
        options: ['AssertionError và chương trình dừng', 'In ra False', 'Không có gì', 'Trả về 5'],
        answer: 0,
        explain: 'assert sai sẽ phát sinh AssertionError ngay tại dòng đó.',
        hint: ['assert nghĩa là "phải đúng".'],
      },
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Trường hợp biên nào quan trọng nhất cho hàm `average(numbers)`?',
        options: ['List rỗng', 'List 3 số', 'List 2 số', 'List 100 số'],
        answer: 0,
        explain: 'List rỗng gây chia cho 0 — bug kinh điển. Các trường hợp còn lại đều là "bình thường".',
        hint: ['Chia cho độ dài list, nếu độ dài là 0 thì sao?'],
      },
      {
        type: 'fill',
        skill: 'programming',
        prompt: 'Viết test: hàm is_even(4) phải trả về True.',
        template: 'assert is_even(4) ___ True',
        blanks: [{ options: ['==', '=', 'is not', '!='], answer: 0 }],
        explain: 'Dùng `==` để so sánh. `=` là gán và sẽ gây SyntaxError.',
        hint: ['So sánh, không phải gán.'],
      },
      {
        type: 'order',
        skill: 'programming',
        prompt: 'Sắp xếp một file test cơ bản.',
        lines: [
          'def is_even(n):',
          '    return n % 2 == 0',
          'assert is_even(2) == True',
          'assert is_even(3) == False',
          'print("Tất cả test đã qua")',
        ],
        answer: [0, 1, 2, 3, 4],
        explain: 'Định nghĩa hàm trước, rồi các assert, rồi thông báo khi tất cả đã qua.',
        hint: ['Phải có hàm trước khi test nó.'],
      },
    ],
    lab: {
      task:
        'Viết file `test_functions.py` với ít nhất 3 `assert` cho mỗi hàm trong 5 hàm bạn viết ở tuần 5 (tổng 15 test). Mỗi hàm phải có 1 test trường hợp biên.',
      why: '**Kết quả bắt buộc tuần 7.** Từ giờ bạn sửa code mà không sợ làm hỏng cái đang chạy.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán file test và kết quả chạy',
      checklist: [
        'Ít nhất 15 assert cho 5 hàm',
        'Mỗi hàm có ít nhất 1 test trường hợp biên (0, rỗng, hoặc số âm)',
        'Chạy file không có AssertionError',
        'Đã thử sửa sai một hàm để xem test bắt được lỗi',
        'Mỗi assert có thông báo mô tả',
      ],
    },
    resources: [],
  },

  /* =====================================================================
     TUẦN 8 — Beginner project + Git nhập môn
     Kết quả bắt buộc: ship CLI Expense Tracker kèm README
     ===================================================================== */
  {
    id: 'f-w8-l1',
    week: 8,
    icon: '🌿',
    title: 'Git là gì và vì sao mọi người dùng nó',
    duration: 20,
    prerequisites: ['f-w7-l4'],
    skills: ['programming', 'linux'],
    outcomes: ['Giải thích repo, commit, staging', 'Khởi tạo repo và commit đầu tiên'],
    theory: [
      {
        h: 'Vấn đề Git giải quyết',
        text:
          'Bạn từng có `baitap_final.py`, `baitap_final_v2.py`, `baitap_final_THAT.py` chưa? Và không nhớ bản nào chạy được?\n\n' +
          '**Git** là máy lưu lịch sử cho code. Nó chụp ảnh dự án mỗi khi bạn yêu cầu, kèm ghi chú bạn đã đổi gì. Bạn xem lại được mọi phiên bản cũ và quay về bất cứ lúc nào.\n\n' +
          'Quan trọng với bạn: **mọi công ty đều dùng Git**. Repo GitHub là thứ nhà tuyển dụng xem trước cả CV.',
        note: {
          kind: 'info',
          text: '**Git** là công cụ chạy trên máy bạn. **GitHub** là website lưu repo lên mạng. Hai thứ khác nhau — Git dùng được không cần GitHub.',
        },
      },
      {
        h: 'Ba từ cần hiểu',
        text:
          '• **Repository (repo)** — một folder được Git theo dõi. Bật bằng `git init`, chạy một lần cho mỗi dự án.\n' +
          '• **Staging area** — cái khay bạn xếp những file muốn chụp ảnh. Thêm vào bằng `git add`.\n' +
          '• **Commit** — bấm chụp. Lưu ảnh của mọi file đang trên khay, kèm một dòng ghi chú.',
        code:
          'git init                      # bật Git cho folder này\ngit add main.py               # xếp file lên khay\ngit commit -m "Add tracker"   # chụp ảnh\ngit status                    # đang có gì trên khay?\ngit log --oneline             # xem lịch sử',
        codeLabel: 'Năm lệnh đầu tiên',
        note: {
          kind: 'tip',
          text: 'Vì sao có khay mà không chụp thẳng? Vì bạn thường sửa 5 file nhưng chỉ muốn commit 2 file liên quan tới một việc. Khay cho bạn chọn.',
        },
      },
      {
        h: 'Commit message: viết cho người đọc 3 tháng sau',
        text:
          'Người đó chính là bạn. `"update"` hay `"fix"` không nói gì cả.\n\n' +
          'Quy ước thông dụng — bắt đầu bằng loại, rồi một động từ:',
        code:
          'feat: add expense total command\nfix: handle empty amount input\ndocs: write README setup steps\ntest: add edge cases for average\nrefactor: extract show_items function',
        codeLabel: 'Conventional commits',
        note: {
          kind: 'warn',
          text: 'Đừng commit file chứa mật khẩu, API key hay token. Một khi đã push lên GitHub, coi như nó đã công khai — kể cả sau khi bạn xoá.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'repository / repo', meaning: 'kho code', example: 'Clone the repository first.' },
        { term: 'commit', meaning: 'lưu một mốc thay đổi', example: 'Commit your changes with a clear message.' },
        { term: 'stage', meaning: 'đưa vào khay chờ commit', example: 'Stage only the files you changed.' },
        { term: 'history', meaning: 'lịch sử thay đổi', example: 'Check the commit history.' },
        { term: 'revert', meaning: 'hoàn tác', example: 'You can revert to an earlier commit.' },
      ],
      sentence: {
        en: 'I staged the two files I changed and committed them with a clear message.',
        vi: 'Tôi đã đưa hai file mình sửa vào khay và commit chúng với một dòng ghi chú rõ ràng.',
      },
      workplaceTask: 'Viết 3 commit message tiếng Anh theo quy ước cho 3 thay đổi bạn vừa làm.',
      taskHint: 'Mẫu: "feat: add total command to expense tracker" / "fix: reject negative amounts" / "docs: add setup section to README"',
      minWords: 15,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Git và GitHub khác nhau thế nào?',
        options: [
          'Git là công cụ trên máy bạn, GitHub là website lưu repo trên mạng',
          'Hoàn toàn giống nhau',
          'Git của Microsoft, GitHub của Google',
          'GitHub chạy offline, Git thì không',
        ],
        answer: 0,
        explain: 'Git quản lý lịch sử tại máy bạn. GitHub là nơi lưu trữ và chia sẻ repo online.',
        hint: ['Cái nào cần internet?'],
      },
      {
        type: 'match',
        skill: 'programming',
        prompt: 'Nối lệnh Git với việc nó làm.',
        pairs: [
          { a: 'git init', b: 'Bật Git cho folder' },
          { a: 'git add', b: 'Xếp file lên khay' },
          { a: 'git commit', b: 'Lưu một mốc thay đổi' },
          { a: 'git log', b: 'Xem lịch sử commit' },
        ],
        explain: 'init một lần cho mỗi dự án; add rồi commit là cặp bạn làm hằng ngày.',
        hint: ['init = khởi tạo.'],
      },
      {
        type: 'order',
        skill: 'programming',
        prompt: 'Sắp xếp thứ tự đúng để tạo commit đầu tiên.',
        lines: ['git init', 'git add main.py', 'git commit -m "feat: add tracker"', 'git log --oneline'],
        answer: [0, 1, 2, 3],
        explain: 'Bật Git → xếp file lên khay → commit → xem lại lịch sử.',
        hint: ['Phải bật Git trước khi làm gì khác.'],
      },
      {
        type: 'mc',
        skill: 'english',
        prompt: 'Commit message nào tốt nhất?',
        options: [
          'fix: reject negative expense amounts',
          'update',
          'asdfgh',
          'sửa code',
        ],
        answer: 0,
        explain: 'Nêu rõ loại thay đổi và nội dung, viết tiếng Anh, có động từ. Người đọc sau 3 tháng vẫn hiểu.',
        hint: ['Cái nào cho bạn biết chính xác đã đổi gì?'],
      },
      {
        type: 'tf',
        skill: 'programming',
        prompt: 'Commit file chứa API key lên GitHub rồi xoá đi là an toàn.',
        answer: false,
        explain: 'Key vẫn còn trong lịch sử commit và có thể đã bị thu thập. Phải coi key đó là đã rò rỉ và tạo key mới.',
        hint: ['Git lưu cái gì? Lịch sử.'],
      },
    ],
    lab: {
      task: 'Trong folder project: `git init`, tạo file `.gitignore` (thêm `__pycache__/` và `.env`), rồi `git add` và commit đầu tiên với message theo quy ước.',
      why: 'Từ giờ mọi project đều bắt đầu như vậy. Đây cũng là bước đầu để có GitHub cho CV.',
      runner: 'local',
      evidenceType: 'text',
      evidencePrompt: 'Dán kết quả `git log --oneline`',
      checklist: [
        'Đã chạy `git init` trong folder project',
        'Có file `.gitignore` với ít nhất 2 dòng',
        'Commit đầu tiên có message theo quy ước (feat:/docs:/...)',
        '`git status` cho thấy không còn file chờ commit',
        'Không có file nào chứa mật khẩu hay key được commit',
      ],
    },
    resources: [],
  },

  {
    id: 'f-w8-l2',
    week: 8,
    icon: '☁️',
    title: 'Đưa code lên GitHub',
    duration: 20,
    prerequisites: ['f-w8-l1'],
    skills: ['programming', 'linux'],
    outcomes: ['Tạo repo trên GitHub và push', 'Hiểu remote và branch chính'],
    theory: [
      {
        h: 'remote — repo bản sao trên mạng',
        text:
          '**remote** là một địa chỉ Git lưu lại, trỏ tới bản sao repo trên mạng. Tên quy ước là `origin`.',
        code:
          'git remote add origin https://github.com/ban/repo.git\ngit branch -M main\ngit push -u origin main',
        codeLabel: 'Ba lệnh, chạy một lần cho mỗi repo',
        note: {
          kind: 'info',
          text: '`push` nghĩa là đẩy commit từ máy bạn lên remote. `-u origin main` lưu sẵn liên kết, nên lần sau chỉ cần gõ `git push`.',
        },
      },
      {
        h: 'branch — nhánh làm việc',
        text:
          'Nhánh chính giờ thường tên `main` (trước đây là `master`). Một **branch** là một dòng lịch sử riêng, cho bạn thử nghiệm mà không ảnh hưởng bản đang chạy.\n\n' +
          'Ở giai đoạn này bạn chỉ cần làm trên `main`. Nhánh phụ sẽ học ở tuần 9.',
        code:
          'git branch            # đang ở nhánh nào?\ngit status            # tình trạng hiện tại\ngit push              # đẩy lên (sau khi đã -u)',
        codeLabel: 'Kiểm tra trước khi push',
      },
      {
        h: 'Vòng làm việc hằng ngày',
        text:
          'Sau khi cài đặt xong, mỗi ngày bạn chỉ lặp bốn bước này:',
        code:
          '# 1. viết code, lưu file\n# 2. xem mình đã đổi gì\ngit status\n# 3. xếp và commit\ngit add .\ngit commit -m "feat: add find command"\n# 4. đẩy lên\ngit push',
        codeLabel: 'Vòng lặp hằng ngày',
        note: {
          kind: 'tip',
          text: 'Commit nhỏ và thường xuyên tốt hơn một commit khổng lồ cuối tuần. Mỗi commit nên là một ý trọn vẹn.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'push', meaning: 'đẩy code lên remote', example: 'Push your branch to origin.' },
        { term: 'pull', meaning: 'lấy thay đổi về', example: 'Pull the latest changes first.' },
        { term: 'remote', meaning: 'repo trên mạng', example: 'Add the remote called origin.' },
        { term: 'branch', meaning: 'nhánh', example: 'The main branch is protected.' },
        { term: 'clone', meaning: 'tải repo về máy', example: 'Clone the repo to your machine.' },
      ],
      sentence: {
        en: 'I committed my changes and pushed them to the main branch on GitHub.',
        vi: 'Tôi đã commit thay đổi của mình và đẩy chúng lên nhánh main trên GitHub.',
      },
      workplaceTask: 'Viết 1 câu tiếng Anh dạng stand-up update: hôm qua bạn làm gì, đã push chưa.',
      taskHint: 'Mẫu: "Yesterday I finished the expense total command and pushed it to main. Today I will write the README."',
      minWords: 14,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'programming',
        prompt: '`git push` làm gì?',
        options: [
          'Đẩy commit từ máy bạn lên remote',
          'Tải code từ remote về máy',
          'Xoá lịch sử commit',
          'Tạo một repo mới',
        ],
        answer: 0,
        explain: 'push đẩy lên, pull lấy về. Nhớ: push = đẩy ra ngoài.',
        hint: ['push nghĩa là đẩy.'],
      },
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Tên quy ước cho remote chính là gì?',
        options: ['origin', 'remote', 'github', 'main'],
        answer: 0,
        explain: '`origin` là tên quy ước cho remote chính. `main` là tên nhánh, không phải remote.',
        hint: ['Không phải tên nhánh.'],
      },
      {
        type: 'order',
        skill: 'programming',
        prompt: 'Sắp xếp vòng làm việc hằng ngày với Git.',
        lines: ['git status', 'git add .', 'git commit -m "feat: ..."', 'git push'],
        answer: [0, 1, 2, 3],
        explain: 'Xem đã đổi gì → xếp lên khay → commit → đẩy lên remote.',
        hint: ['Kiểm tra trước khi thêm.'],
      },
      {
        type: 'match',
        skill: 'programming',
        prompt: 'Nối lệnh với ý nghĩa.',
        pairs: [
          { a: 'push', b: 'Đẩy commit lên remote' },
          { a: 'pull', b: 'Lấy thay đổi về máy' },
          { a: 'clone', b: 'Tải cả repo về lần đầu' },
          { a: 'origin', b: 'Tên remote chính' },
        ],
        explain: 'push/pull là hai chiều ngược nhau; clone chỉ làm một lần khi bắt đầu.',
        hint: ['Chiều nào đi ra, chiều nào đi vào?'],
      },
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Cách commit nào tốt hơn?',
        options: [
          'Nhiều commit nhỏ, mỗi commit một ý',
          'Một commit lớn vào cuối tuần',
          'Commit mỗi 10 giây',
          'Không commit, chỉ push',
        ],
        answer: 0,
        explain: 'Commit nhỏ dễ đọc lại, dễ quay về, và lịch sử kể được câu chuyện của dự án.',
        hint: ['Cái nào dễ quay về khi có lỗi?'],
      },
    ],
    lab: {
      task: 'Tạo repo trên GitHub, nối remote và push project của bạn lên. Sau đó sửa một dòng nhỏ, commit và push lần hai.',
      why: 'Repo công khai đầu tiên của bạn. Nhà tuyển dụng sẽ xem chính chỗ này.',
      runner: 'local',
      evidenceType: 'url',
      evidencePrompt: 'Dán link GitHub repo của bạn',
      checklist: [
        'Repo tồn tại trên GitHub và mở được',
        'Có ít nhất 2 commit trong lịch sử',
        'Commit message theo quy ước',
        'Không có file chứa key/mật khẩu trong repo',
        '`git push` lần hai chạy được không cần nhập lại remote',
      ],
    },
    resources: [],
  },

  {
    id: 'f-w8-l3',
    week: 8,
    icon: '📄',
    title: 'README — cửa trước của dự án',
    duration: 20,
    prerequisites: ['f-w8-l2'],
    skills: ['programming', 'english'],
    outcomes: ['Viết README tiếng Anh đủ 5 phần', 'Dùng Markdown cơ bản'],
    theory: [
      {
        h: 'README là thứ được đọc đầu tiên, và thường là duy nhất',
        text:
          'GitHub hiển thị `README.md` ngay trên trang repo. Nhà tuyển dụng đọc nó trong 30 giây rồi quyết định có xem code không.\n\n' +
          'Không có README thì repo của bạn trông như bài tập bỏ dở, dù code tốt tới đâu.',
        note: {
          kind: 'info',
          text: '`.md` là **Markdown** — cách viết văn bản có định dạng bằng ký tự thường. `#` là tiêu đề, `**chữ**` là in đậm, dấu gạch ngang là gạch đầu dòng.',
        },
      },
      {
        h: 'Năm phần tối thiểu',
        text:
          'Viết bằng **tiếng Anh**. Ngắn thôi, nhưng phải có đủ:',
        code:
          '# Expense Tracker\n\nA small command line app to track daily expenses.\n\n## Features\n- Add, list and delete expenses\n- Show the total and the average\n\n## Setup\n```\npython main.py\n```\n\n## Known limitations\n- Data is not saved between runs yet',
        codeLabel: 'README tối thiểu nhưng đủ',
        note: {
          kind: 'tip',
          text: 'Phần **Known limitations** gây ấn tượng tốt một cách đáng ngạc nhiên: nó cho thấy bạn biết sản phẩm mình còn thiếu gì — đúng kiểu suy nghĩ của người làm nghề.',
        },
      },
      {
        h: 'Thử nghiệm quan trọng nhất',
        text:
          'Đưa README cho một người chưa từng thấy project. Họ phải chạy được app **chỉ bằng cách đọc nó**.\n\n' +
          'Nếu họ phải hỏi bạn thêm một câu, README còn thiếu. Đây cũng chính là tiêu chí trong checklist internship ở tuần 32: *"Backend API chạy được từ README trên máy mới"*.',
        note: {
          kind: 'warn',
          text: 'Lỗi hay gặp: quên ghi phiên bản Python, hoặc quên lệnh cài thư viện. Người đọc không đoán được những gì bạn đã cài sẵn trên máy mình.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'setup / installation', meaning: 'cài đặt', example: 'See the setup section below.' },
        { term: 'usage', meaning: 'cách dùng', example: 'Usage examples are in the README.' },
        { term: 'feature', meaning: 'tính năng', example: 'This feature shows the total.' },
        { term: 'requirement', meaning: 'yêu cầu cần có', example: 'Requirements: Python 3.10 or newer.' },
        { term: 'limitation', meaning: 'giới hạn hiện tại', example: 'Known limitations are listed at the end.' },
      ],
      sentence: {
        en: 'A small command line app to track daily expenses, with a total and an average.',
        vi: 'Một ứng dụng dòng lệnh nhỏ để theo dõi chi tiêu hằng ngày, có tính tổng và trung bình.',
      },
      workplaceTask:
        'Viết phần mở đầu README bằng tiếng Anh: 1 câu mô tả project, rồi 3 bullet tính năng.',
      taskHint: 'Mẫu: "A small command line app to track daily expenses." + "- Add and delete expenses" / "- Show total and average" / "- Validate the amount before saving"',
      minWords: 25,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Thử nghiệm tốt nhất cho một README?',
        options: [
          'Người chưa từng thấy project chạy được app chỉ nhờ đọc README',
          'README dài hơn 500 từ',
          'README có nhiều ảnh',
          'README viết bằng tiếng Việt',
        ],
        answer: 0,
        explain: 'README tồn tại để người khác dùng được dự án mà không cần hỏi bạn.',
        hint: ['README viết cho ai?'],
      },
      {
        type: 'match',
        skill: 'english',
        prompt: 'Nối mục README với nội dung.',
        pairs: [
          { a: 'Features', b: 'App làm được những gì' },
          { a: 'Setup', b: 'Cách chạy app' },
          { a: 'Requirements', b: 'Cần cài sẵn gì' },
          { a: 'Known limitations', b: 'Còn thiếu gì' },
        ],
        explain: 'Bốn mục này trả lời bốn câu hỏi đầu tiên của người đọc.',
        hint: ['Setup nói về việc bắt đầu chạy.'],
      },
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Trong Markdown, `##` tạo ra gì?',
        options: ['Tiêu đề cấp 2', 'Chữ in đậm', 'Một danh sách', 'Khối code'],
        answer: 0,
        explain: 'Số dấu `#` quyết định cấp tiêu đề: `#` cấp 1, `##` cấp 2.',
        hint: ['Đếm số dấu thăng.'],
      },
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Thiếu sót nào làm người đọc không chạy được app?',
        options: [
          'Không ghi phiên bản Python và lệnh cài thư viện',
          'Không có ảnh chụp màn hình',
          'README quá ngắn',
          'Không có phần Known limitations',
        ],
        answer: 0,
        explain: 'Người đọc không đoán được môi trường trên máy bạn. Yêu cầu môi trường là phần dễ quên nhất.',
        hint: ['Cái gì khác nhau giữa máy bạn và máy họ?'],
      },
      {
        type: 'tf',
        skill: 'english',
        prompt: 'Nên viết README bằng tiếng Anh.',
        answer: true,
        explain: 'Tiếng Anh là ngôn ngữ chung của nghề, và nhà tuyển dụng quốc tế cần đọc được.',
        hint: null,
      },
    ],
    lab: {
      task: 'Viết `README.md` tiếng Anh cho expense tracker với đủ 5 phần: mô tả, Features, Setup, Usage example, Known limitations. Commit và push.',
      why: 'README này là phần "giới thiệu bản thân" của repo đầu tiên trong portfolio của bạn.',
      runner: 'local',
      evidenceType: 'url',
      evidencePrompt: 'Dán link tới README trên GitHub',
      checklist: [
        'Có đủ 5 phần',
        'Viết bằng tiếng Anh',
        'Phần Setup có lệnh chạy cụ thể trong khối code',
        'Có ít nhất một ví dụ sử dụng thật',
        'Có phần Known limitations trung thực',
        'Đã push và README hiển thị đẹp trên GitHub',
      ],
    },
    resources: [],
  },

  {
    id: 'f-w8-l4',
    week: 8,
    icon: '🚢',
    title: 'Ship CLI Expense Tracker',
    duration: 30,
    prerequisites: ['f-w8-l3'],
    skills: ['programming', 'english'],
    outcomes: [
      'Hoàn thành project đầu tiên có code, test, README và Git',
      'Lưu dữ liệu ra file để không mất khi tắt app',
    ],
    theory: [
      {
        h: 'Lưu dữ liệu ra file',
        text:
          'App hiện tại mất hết dữ liệu khi tắt. Giải pháp đơn giản nhất: ghi ra một file JSON.',
        code:
          'import json\n\ndef save(items):\n    with open("data.json", "w") as f:\n        json.dump(items, f)\n\ndef load():\n    try:\n        with open("data.json") as f:\n            return json.load(f)\n    except FileNotFoundError:\n        return []',
        codeLabel: 'Ghi và đọc JSON',
        note: {
          kind: 'info',
          text: '`with open(...)` tự đóng file khi xong, kể cả khi có lỗi. `load()` bắt `FileNotFoundError` vì lần chạy đầu tiên chưa có file nào — trả về list rỗng là hợp lý.',
        },
      },
      {
        h: 'Định nghĩa "xong" cho project này',
        text:
          'Một project được coi là **ship** khi người khác dùng được nó, chứ không phải khi code chạy trên máy bạn. Cụ thể:\n\n' +
          '• Chạy được từ README trên một máy mới\n' +
          '• Dữ liệu còn nguyên sau khi tắt và mở lại\n' +
          '• Nhập dữ liệu rác không làm sập app\n' +
          '• Có test cho các hàm tính toán\n' +
          '• Lịch sử Git kể được quá trình làm\n' +
          '• README nêu rõ giới hạn hiện tại',
        note: {
          kind: 'tip',
          text: 'Đây cũng chính là tiêu chuẩn của readiness checklist tuần 32. Project đầu tiên nên đi đúng chuẩn, dù nhỏ.',
        },
      },
      {
        h: 'Cấu trúc file nên có',
        text:
          'Tách code thành nhiều file giúp dễ test và dễ đọc.',
        code:
          'expense-tracker/\n├── main.py            # menu và vòng lặp\n├── expenses.py        # các hàm tính toán\n├── test_expenses.py   # assert cho expenses.py\n├── data.json          # dữ liệu (đã gitignore)\n├── .gitignore\n└── README.md',
        codeLabel: 'Cấu trúc project',
        note: {
          kind: 'warn',
          text: 'Thêm `data.json` vào `.gitignore`: đó là dữ liệu cá nhân của bạn, không phải phần của source code.',
        },
      },
    ],
    english: {
      vocabulary: [
        { term: 'persist', meaning: 'lưu lại lâu dài', example: 'The data persists between runs.' },
        { term: 'ship', meaning: 'hoàn thành và phát hành', example: 'I shipped the first version today.' },
        { term: 'definition of done', meaning: 'tiêu chí hoàn thành', example: 'Agree on the definition of done first.' },
        { term: 'validate', meaning: 'kiểm tra dữ liệu', example: 'Validate the amount before saving.' },
        { term: 'version', meaning: 'phiên bản', example: 'This is version one of the tracker.' },
      ],
      sentence: {
        en: 'The app now persists the expenses in a JSON file, so the data survives a restart.',
        vi: 'App giờ lưu các khoản chi vào một file JSON, nên dữ liệu không mất khi khởi động lại.',
      },
      workplaceTask:
        'Viết **project summary** 3–4 câu tiếng Anh: app làm gì, bạn dùng gì để làm, điều khó nhất, còn giới hạn gì. Đây là bản nháp để nói trong phỏng vấn.',
      taskHint: 'Mẫu: "I built a command line expense tracker in Python. It stores records in a JSON file and validates the amount before saving. The hardest part was handling invalid input without crashing, which I solved with try and except. It does not support categories or date filters yet."',
      minWords: 40,
    },
    math: null,
    exercises: [
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Vì sao `load()` cần bắt `FileNotFoundError`?',
        options: [
          'Vì lần chạy đầu tiên chưa có file data.json',
          'Vì JSON luôn gây lỗi',
          'Vì file quá lớn',
          'Vì không cần thiết',
        ],
        answer: 0,
        explain: 'Lần đầu chạy, file chưa tồn tại. Trả về list rỗng là hành vi đúng thay vì để app sập.',
        hint: ['Lần chạy đầu tiên thì file ở đâu?'],
      },
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'File nào NÊN đưa vào `.gitignore`?',
        options: ['data.json', 'main.py', 'README.md', 'test_expenses.py'],
        answer: 0,
        explain: '`data.json` là dữ liệu cá nhân sinh ra khi chạy, không phải source code.',
        hint: ['Cái nào là dữ liệu, cái nào là code?'],
      },
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Ưu điểm của `with open(...)` so với `open(...)` thường?',
        options: [
          'Nó tự đóng file, kể cả khi có lỗi xảy ra',
          'Nó chạy nhanh hơn',
          'Nó ghi được file lớn hơn',
          'Nó không cần tên file',
        ],
        answer: 0,
        explain: '`with` đảm bảo file được đóng, tránh mất dữ liệu hoặc giữ file bị khoá.',
        hint: ['Chuyện gì xảy ra nếu có lỗi giữa lúc ghi file?'],
      },
      {
        type: 'order',
        skill: 'programming',
        prompt: 'Sắp xếp luồng chính của app có lưu file.',
        lines: ['items = load()', 'while True:', '    # menu, add/list/del', '    save(items)'],
        answer: [0, 1, 2, 3],
        explain: 'Đọc dữ liệu cũ khi khởi động → vòng lặp menu → lưu lại sau mỗi thay đổi.',
        hint: ['Phải đọc dữ liệu trước khi hiện menu.'],
      },
      {
        type: 'mc',
        skill: 'programming',
        prompt: 'Khi nào project được coi là "ship"?',
        options: [
          'Khi người khác chạy được từ README trên máy mới',
          'Khi code chạy được trên máy bạn',
          'Khi đủ 500 dòng code',
          'Khi không còn comment nào',
        ],
        answer: 0,
        explain: 'Ship nghĩa là người khác dùng được. Chạy trên máy bạn chỉ là bước giữa đường.',
        hint: ['Ship là cho ai?'],
      },
    ],
    lab: {
      task:
        'Ship **CLI Expense Tracker** hoàn chỉnh: lưu JSON, menu add/list/del/total, validate input bằng try/except, tách `expenses.py` và `test_expenses.py` (≥ 6 assert), `.gitignore`, README tiếng Anh 5 phần, ≥ 5 commit, push lên GitHub.',
      why: '**Kết quả bắt buộc tuần 8 và project đầu tiên trong portfolio.** Đây là mốc kết thúc Giai đoạn 0.',
      runner: 'local',
      evidenceType: 'url',
      evidencePrompt: 'Dán link GitHub repo của Expense Tracker',
      checklist: [
        'Dữ liệu còn nguyên sau khi tắt và mở lại app',
        'Nhập chữ vào chỗ cần số không làm sập app',
        'Có `expenses.py` chứa hàm có return, tách khỏi `main.py`',
        'Có ≥ 6 assert trong `test_expenses.py` và tất cả đều pass',
        '`.gitignore` có `data.json` và `__pycache__/`',
        'README tiếng Anh đủ 5 phần, chạy được theo hướng dẫn',
        'Ít nhất 5 commit, message theo quy ước',
        'Đã push lên GitHub và repo mở được',
        'Không có key hay mật khẩu nào trong repo',
      ],
    },
    resources: [],
  },
];

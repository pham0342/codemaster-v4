/* ==========================================================================
   diagnostic.js — bài kiểm tra đầu vào (roadmap §8)

   Chỉ dành cho người MUỐN kiểm tra để bỏ qua bài đã biết. Người mới hoàn toàn
   bấm "Tôi chưa biết gì" và vào thẳng tuần 1 — không bắt buộc làm bài này.

   Đo RIÊNG 6 vùng: programming, dsa, sql, linux, math, english.
   18 câu trắc nghiệm + 3 micro-task tự đánh giá.
   ========================================================================== */

export const DIAGNOSTIC = [
  /* ---------- Programming fundamentals (4 câu) ---------- */
  {
    skill: 'programming',
    prompt: 'Sau đoạn code này, `x` có giá trị gì?',
    code: 'x = 5\nx = x + 3',
    options: ['8', '5', '53', 'Lỗi'],
    answer: 0,
  },
  {
    skill: 'programming',
    prompt: '`"3" + 4` trong Python cho kết quả gì?',
    options: ['TypeError', '7', '34', '"7"'],
    answer: 0,
  },
  {
    skill: 'programming',
    prompt: 'Vòng lặp này in ra bao nhiêu dòng?',
    code: 'for i in range(2, 7):\n    print(i)',
    options: ['5', '6', '7', '4'],
    answer: 0,
  },
  {
    skill: 'programming',
    prompt: 'Hàm này trả về gì khi gọi `f(3)`?',
    code: 'def f(n):\n    if n > 2:\n        return "big"\n    return "small"',
    options: ['"big"', '"small"', 'None', 'Cả hai'],
    answer: 0,
  },

  /* ---------- DSA / problem solving (3 câu) ---------- */
  {
    skill: 'dsa',
    prompt: 'Độ phức tạp của hai vòng lặp lồng nhau trên cùng một list n phần tử?',
    options: ['O(n²)', 'O(n)', 'O(log n)', 'O(1)'],
    answer: 0,
  },
  {
    skill: 'dsa',
    prompt: 'Cấu trúc nào cho tra cứu theo khoá nhanh nhất (trung bình)?',
    options: ['Dictionary / hash map', 'List', 'String', 'Tuple'],
    answer: 0,
  },
  {
    skill: 'dsa',
    prompt: 'Binary search cần điều kiện gì về dữ liệu?',
    options: ['Dữ liệu đã được sắp xếp', 'Dữ liệu phải là số', 'Không cần điều kiện gì', 'Dữ liệu phải ngắn'],
    answer: 0,
  },

  /* ---------- SQL / data (3 câu) ---------- */
  {
    skill: 'sql',
    prompt: 'Mệnh đề nào lọc các DÒNG trong một câu SELECT?',
    options: ['WHERE', 'SELECT', 'GROUP BY', 'HAVING'],
    answer: 0,
  },
  {
    skill: 'sql',
    prompt: 'Muốn giữ cả những khách hàng CHƯA có đơn hàng nào, dùng gì?',
    options: ['LEFT JOIN', 'INNER JOIN', 'CROSS JOIN', 'UNION'],
    answer: 0,
  },
  {
    skill: 'sql',
    prompt: 'Khác biệt giữa WHERE và HAVING?',
    options: [
      'WHERE lọc dòng trước khi gom nhóm, HAVING lọc nhóm sau khi gom',
      'Chúng giống nhau',
      'HAVING chỉ dùng cho JOIN',
      'WHERE chỉ dùng cho số',
    ],
    answer: 0,
  },

  /* ---------- Linux / network (3 câu) ---------- */
  {
    skill: 'linux',
    prompt: 'Lệnh nào in ra thư mục hiện tại trên macOS/Linux?',
    options: ['pwd', 'ls', 'cd', 'dir'],
    answer: 0,
  },
  {
    skill: 'linux',
    prompt: 'HTTP status `401` nghĩa là gì?',
    options: ['Chưa được xác thực', 'Không tìm thấy', 'Lỗi server', 'Thành công'],
    answer: 0,
  },
  {
    skill: 'linux',
    prompt: '`cat app.log | grep ERROR | wc -l` trả về gì?',
    options: ['Số dòng có chữ ERROR', 'Toàn bộ nội dung log', 'Dòng ERROR đầu tiên', 'Tên file log'],
    answer: 0,
  },

  /* ---------- Math (3 câu) ---------- */
  {
    skill: 'math',
    prompt: '`17 % 5` bằng bao nhiêu?',
    options: ['2', '3', '3.4', '85'],
    answer: 0,
  },
  {
    skill: 'math',
    prompt: 'Tung một đồng xu công bằng 2 lần. Xác suất được 2 lần mặt ngửa?',
    options: ['0.25', '0.5', '0.75', '1.0'],
    answer: 0,
  },
  {
    skill: 'math',
    prompt: '1000 với lợi suất 10%/năm, sau 2 năm (lãi kép) là bao nhiêu?',
    options: ['1210', '1200', '1100', '2000'],
    answer: 0,
  },

  /* ---------- Technical English (2 câu) ---------- */
  {
    skill: 'english',
    prompt: '"The build is failing because a dependency is missing." nghĩa là gì?',
    options: [
      'Build lỗi vì thiếu một thư viện phụ thuộc',
      'Build chậm vì máy yếu',
      'Build xong nhưng test fail',
      'Build bị huỷ bởi người khác',
    ],
    answer: 0,
  },
  {
    skill: 'english',
    prompt: 'Commit message nào viết đúng quy ước?',
    options: [
      'fix: handle empty amount input',
      'sửa lỗi',
      'update stuff',
      'asdf',
    ],
    answer: 0,
  },
];

/* ---------- 3 micro-task: người học tự đánh giá đã làm được chưa ---------- */
export const MICRO_TASKS = [
  {
    id: 'mt-code',
    skill: 'programming',
    title: 'Viết một hàm có return',
    prompt:
      'Bạn có thể tự viết hàm `is_even(n)` trả về True/False, không cần tra cứu, trong vòng 2 phút không?',
    options: [
      { label: 'Có, viết được ngay', value: 2 },
      { label: 'Được nhưng phải tra cứu cú pháp', value: 1 },
      { label: 'Chưa làm được', value: 0 },
    ],
  },
  {
    id: 'mt-sql',
    skill: 'sql',
    title: 'Viết một câu JOIN',
    prompt:
      'Bạn có thể tự viết một câu SQL nối 2 bảng và đếm số đơn hàng mỗi khách, không cần tra cứu, không?',
    options: [
      { label: 'Có, viết được ngay', value: 2 },
      { label: 'Được nhưng phải tra cứu', value: 1 },
      { label: 'Chưa làm được', value: 0 },
    ],
  },
  {
    id: 'mt-english',
    skill: 'english',
    title: 'Giải thích project bằng tiếng Anh',
    prompt:
      'Bạn có thể nói 2 phút bằng tiếng Anh về một project của mình — vấn đề, cách giải, kết quả — mà không cần đọc giấy không?',
    options: [
      { label: 'Có, nói được khá tự nhiên', value: 2 },
      { label: 'Được nhưng cần chuẩn bị trước', value: 1 },
      { label: 'Chưa làm được', value: 0 },
    ],
  },
];

/* ---------- Tính điểm ---------- */

const SKILLS = ['programming', 'dsa', 'sql', 'linux', 'math', 'english'];

/**
 * answers:     { [index]: chosenOptionIndex }
 * microAnswers:{ [taskId]: value 0..2 }
 * selfRating:  { skill: 0..3 }  — từ bước tự đánh giá trong onboarding
 *
 * Trắc nghiệm chiếm 70%, micro-task 20%, tự đánh giá 10%. Tự đánh giá có
 * trọng số thấp vì người mới thường đánh giá sai về mình (cả hai chiều).
 */
export function scoreDiagnostic(answers = {}, microAnswers = {}, selfRating = {}) {
  const scores = {};

  for (const skill of SKILLS) {
    const qs = DIAGNOSTIC.map((q, i) => ({ q, i })).filter(({ q }) => q.skill === skill);
    const right = qs.filter(({ q, i }) => answers[i] === q.answer).length;
    const quizPct = qs.length ? (right / qs.length) * 100 : 0;

    const mts = MICRO_TASKS.filter((t) => t.skill === skill);
    const mtPct = mts.length
      ? (mts.reduce((sum, t) => sum + (microAnswers[t.id] ?? 0), 0) / (mts.length * 2)) * 100
      : null;

    const selfPct = ((selfRating[skill] ?? 0) / 3) * 100;

    if (mtPct === null) {
      // Không có micro-task cho vùng này: chia lại trọng số 85 / 15.
      scores[skill] = Math.round(quizPct * 0.85 + selfPct * 0.15);
    } else {
      scores[skill] = Math.round(quizPct * 0.7 + mtPct * 0.2 + selfPct * 0.1);
    }
  }
  return scores;
}

/**
 * Từ điểm diagnostic, quyết định có cho bỏ qua phần nào không.
 * Nguyên tắc roadmap §8: không bắt sinh viên năm 3 học lại mọi thứ nếu đã biết —
 * nhưng cũng không bỏ qua khi điểm chỉ ở mức trung bình.
 */
export function placementFromScores(scores) {
  const prog = scores.programming ?? 0;
  const strongCore = ['programming', 'dsa', 'sql', 'linux'].every((s) => (scores[s] ?? 0) >= 70);

  if (strongCore) {
    return {
      startPhase: 'track',
      skipWeeks: [1, 16],
      message: 'Nền tảng và Common Core của bạn đã vững. App mở thẳng phần chọn track.',
    };
  }
  if (prog >= 70) {
    return {
      startPhase: 'core',
      skipWeeks: [1, 8],
      message: 'Bạn đã nắm nền tảng lập trình. App bắt đầu từ Common Core (tuần 9).',
    };
  }
  if (prog >= 45) {
    return {
      startPhase: 'foundation',
      skipWeeks: [1, 4],
      message: 'Bạn biết cơ bản rồi. App bắt đầu từ tuần 5 (hàm và dữ liệu).',
    };
  }
  return {
    startPhase: 'foundation',
    skipWeeks: null,
    message: 'App bắt đầu từ tuần 1 để nền tảng của bạn thật chắc.',
  };
}

export const diagnosticLength = () => DIAGNOSTIC.length + MICRO_TASKS.length;

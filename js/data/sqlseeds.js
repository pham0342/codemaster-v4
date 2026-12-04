/* ==========================================================================
   sqlseeds.js — các database thực hành của SQL Lab (roadmap §17)

   Mỗi người học có database riêng, reset về seed ban đầu được bất cứ lúc nào.
   Bảng dùng tên số nhiều (`orders`, không phải `order`) để tránh phải viết
   dấu ngoặc kép quanh từ khoá SQL — bớt một thứ gây rối cho người mới.
   ========================================================================== */

export const DATABASES = [
  {
    id: 'beginner_store',
    name: 'Beginner Store',
    icon: '🛒',
    blurb: 'Cửa hàng nhỏ: khách, sản phẩm, đơn hàng. Dùng cho tuần 12 — SELECT, JOIN, GROUP BY.',
    weeks: [12],
    sql: `
CREATE TABLE customer (
  id        INTEGER PRIMARY KEY,
  name      TEXT    NOT NULL,
  city      TEXT,
  joined_at TEXT    NOT NULL
);

CREATE TABLE product (
  id       INTEGER PRIMARY KEY,
  name     TEXT    NOT NULL,
  category TEXT    NOT NULL,
  price    REAL    NOT NULL
);

CREATE TABLE orders (
  id          INTEGER PRIMARY KEY,
  customer_id INTEGER NOT NULL REFERENCES customer(id),
  ordered_at  TEXT    NOT NULL,
  total       REAL    NOT NULL
);

CREATE TABLE order_item (
  id         INTEGER PRIMARY KEY,
  order_id   INTEGER NOT NULL REFERENCES orders(id),
  product_id INTEGER NOT NULL REFERENCES product(id),
  quantity   INTEGER NOT NULL,
  unit_price REAL    NOT NULL
);

INSERT INTO customer (id, name, city, joined_at) VALUES
  (1, 'Ken Pham',      'Adelaide',  '2026-01-12'),
  (2, 'Mai Nguyen',    'Melbourne', '2026-02-03'),
  (3, 'Tuan Tran',     'Adelaide',  '2026-02-20'),
  (4, 'Linh Vo',       'Sydney',    '2026-03-05'),
  (5, 'Duc Nguyen',    'Adelaide',  '2026-03-18'),
  (6, 'Hana Sato',     'Perth',     '2026-04-02'),
  (7, 'Sam Reid',      'Adelaide',  '2026-04-27');

INSERT INTO product (id, name, category, price) VALUES
  (1,  'Whey Protein 1kg',   'supplement', 65.00),
  (2,  'Creatine 300g',      'supplement', 32.50),
  (3,  'Shaker Bottle',      'accessory',   12.00),
  (4,  'Resistance Band',    'accessory',   18.90),
  (5,  'Multivitamin 90',    'supplement', 24.00),
  (6,  'Gym Towel',          'accessory',    9.50),
  (7,  'Pre-Workout 300g',   'supplement', 48.00),
  (8,  'Lifting Straps',     'accessory',  22.00),
  (9,  'Fish Oil 120',       'supplement', 28.50),
  (10, 'Water Jug 2L',       'accessory',  15.00);

INSERT INTO orders (id, customer_id, ordered_at, total) VALUES
  (1,  1, '2026-05-02', 97.50),
  (2,  1, '2026-06-14', 65.00),
  (3,  2, '2026-05-21', 44.50),
  (4,  3, '2026-06-01', 131.00),
  (5,  1, '2026-07-08', 22.00),
  (6,  4, '2026-07-19', 76.90),
  (7,  5, '2026-08-03', 28.50),
  (8,  2, '2026-08-25', 113.00),
  (9,  3, '2026-09-11', 15.00),
  (10, 5, '2026-09-30', 80.50);

INSERT INTO order_item (id, order_id, product_id, quantity, unit_price) VALUES
  (1,  1,  1, 1, 65.00),
  (2,  1,  2, 1, 32.50),
  (3,  2,  1, 1, 65.00),
  (4,  3,  5, 1, 24.00),
  (5,  3,  4, 1, 18.90),
  (6,  4,  1, 2, 65.00),
  (7,  4,  3, 1,  12.00),
  (8,  5,  8, 1, 22.00),
  (9,  6,  7, 1, 48.00),
  (10, 6,  8, 1, 22.00),
  (11, 6,  6, 1,  9.50),
  (12, 7,  9, 1, 28.50),
  (13, 8,  1, 1, 65.00),
  (14, 8,  7, 1, 48.00),
  (15, 9, 10, 1, 15.00),
  (16, 10, 2, 1, 32.50),
  (17, 10, 5, 2, 24.00);
`,
    starter: 'SELECT name, price\nFROM product\nWHERE price > 30\nORDER BY price DESC;',
    challenges: [
      { q: 'Tất cả sản phẩm, đắt nhất lên đầu', hint: 'SELECT … ORDER BY price DESC' },
      { q: 'Tổng chi tiêu của mỗi khách hàng', hint: 'JOIN orders với customer, GROUP BY customer' },
      { q: 'Khách nào chưa từng đặt đơn nào?', hint: 'LEFT JOIN rồi WHERE orders.id IS NULL' },
      { q: 'Doanh thu theo category', hint: 'JOIN order_item với product, GROUP BY category' },
      { q: 'Khách có hơn 1 đơn hàng', hint: 'GROUP BY rồi HAVING COUNT(*) > 1' },
    ],
  },

  {
    id: 'job_tracker',
    name: 'Job Tracker',
    icon: '💼',
    blurb: 'Theo dõi ứng tuyển: công ty, đơn, phỏng vấn, lịch sử trạng thái. Dùng cho track Backend và màn Career.',
    weeks: [16, 24, 31],
    sql: `
CREATE TABLE company (
  id       INTEGER PRIMARY KEY,
  name     TEXT    NOT NULL,
  city     TEXT,
  industry TEXT
);

CREATE TABLE application (
  id          INTEGER PRIMARY KEY,
  company_id  INTEGER NOT NULL REFERENCES company(id),
  role        TEXT    NOT NULL,
  applied_at  TEXT    NOT NULL,
  status      TEXT    NOT NULL,
  source      TEXT
);

CREATE TABLE interview (
  id             INTEGER PRIMARY KEY,
  application_id INTEGER NOT NULL REFERENCES application(id),
  round          INTEGER NOT NULL,
  scheduled_at   TEXT    NOT NULL,
  kind           TEXT    NOT NULL,
  outcome        TEXT
);

CREATE TABLE status_history (
  id             INTEGER PRIMARY KEY,
  application_id INTEGER NOT NULL REFERENCES application(id),
  status         TEXT    NOT NULL,
  changed_at     TEXT    NOT NULL
);

INSERT INTO company (id, name, city, industry) VALUES
  (1, 'Codan',             'Adelaide', 'hardware'),
  (2, 'Fivecast',          'Adelaide', 'software'),
  (3, 'SAGE Automation',   'Adelaide', 'automation'),
  (4, 'Atlassian',         'Sydney',   'software'),
  (5, 'Canva',             'Sydney',   'software'),
  (6, 'Vault Cloud',       'Adelaide', 'cloud'),
  (7, 'SA Health',         'Adelaide', 'health');

INSERT INTO application (id, company_id, role, applied_at, status, source) VALUES
  (1, 1, 'Software Engineering Intern', '2026-08-05', 'rejected',  'seek'),
  (2, 2, 'Backend Intern',              '2026-08-19', 'interview', 'referral'),
  (3, 3, 'Graduate Developer',          '2026-09-02', 'applied',   'company site'),
  (4, 4, 'Software Engineer Intern',    '2026-09-14', 'rejected',  'linkedin'),
  (5, 5, 'Backend Intern',              '2026-09-28', 'interview', 'linkedin'),
  (6, 6, 'Cloud Engineer Intern',       '2026-10-10', 'offer',     'referral'),
  (7, 7, 'Data Analyst Intern',         '2026-10-22', 'applied',   'university'),
  (8, 2, 'Data Engineer Intern',        '2026-11-04', 'applied',   'referral');

INSERT INTO interview (id, application_id, round, scheduled_at, kind, outcome) VALUES
  (1, 2, 1, '2026-09-01', 'phone screen',  'passed'),
  (2, 2, 2, '2026-09-12', 'technical',     'pending'),
  (3, 5, 1, '2026-10-06', 'phone screen',  'passed'),
  (4, 5, 2, '2026-10-15', 'technical',     'passed'),
  (5, 5, 3, '2026-10-24', 'behavioural',   'pending'),
  (6, 6, 1, '2026-10-18', 'technical',     'passed'),
  (7, 6, 2, '2026-10-27', 'behavioural',   'passed'),
  (8, 1, 1, '2026-08-20', 'phone screen',  'failed');

INSERT INTO status_history (id, application_id, status, changed_at) VALUES
  (1,  1, 'applied',   '2026-08-05'),
  (2,  1, 'interview', '2026-08-18'),
  (3,  1, 'rejected',  '2026-08-22'),
  (4,  2, 'applied',   '2026-08-19'),
  (5,  2, 'interview', '2026-08-29'),
  (6,  5, 'applied',   '2026-09-28'),
  (7,  5, 'interview', '2026-10-03'),
  (8,  6, 'applied',   '2026-10-10'),
  (9,  6, 'interview', '2026-10-16'),
  (10, 6, 'offer',     '2026-10-29');
`,
    starter: 'SELECT c.name, a.role, a.status\nFROM application a\nJOIN company c ON c.id = a.company_id\nORDER BY a.applied_at DESC;',
    challenges: [
      { q: 'Đếm số đơn theo từng trạng thái', hint: 'GROUP BY status' },
      { q: 'Công ty nào bạn ứng tuyển nhiều hơn 1 lần?', hint: 'GROUP BY company_id, HAVING COUNT(*) > 1' },
      { q: 'Đơn nào đã có phỏng vấn vòng 2 trở lên?', hint: 'JOIN interview, WHERE round >= 2' },
      { q: 'Tỉ lệ đơn được phỏng vấn ở Adelaide', hint: 'JOIN company, WHERE city = Adelaide' },
      { q: 'Đơn chưa có phỏng vấn nào', hint: 'LEFT JOIN interview, WHERE interview.id IS NULL' },
    ],
  },

  {
    id: 'cyber_logs',
    name: 'Cyber Logs',
    icon: '🛡️',
    blurb: 'Log đăng nhập và request kèm cảnh báo. Dùng cho track Cyber — phát hiện bất thường bằng SQL.',
    weeks: [19, 22],
    sql: `
CREATE TABLE app_user (
  id       INTEGER PRIMARY KEY,
  username TEXT    NOT NULL,
  role     TEXT    NOT NULL,
  active   INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE login_event (
  id         INTEGER PRIMARY KEY,
  user_id    INTEGER REFERENCES app_user(id),
  ip         TEXT    NOT NULL,
  happened_at TEXT   NOT NULL,
  success    INTEGER NOT NULL,
  country    TEXT
);

CREATE TABLE request_log (
  id          INTEGER PRIMARY KEY,
  user_id     INTEGER REFERENCES app_user(id),
  path        TEXT    NOT NULL,
  method      TEXT    NOT NULL,
  status      INTEGER NOT NULL,
  ip          TEXT    NOT NULL,
  happened_at TEXT    NOT NULL,
  ms          INTEGER NOT NULL
);

CREATE TABLE alert (
  id         INTEGER PRIMARY KEY,
  rule       TEXT    NOT NULL,
  severity   TEXT    NOT NULL,
  ip         TEXT,
  raised_at  TEXT    NOT NULL,
  resolved   INTEGER NOT NULL DEFAULT 0
);

INSERT INTO app_user (id, username, role, active) VALUES
  (1, 'ken',     'admin', 1),
  (2, 'mai',     'user',  1),
  (3, 'tuan',    'user',  1),
  (4, 'svc_bot', 'service', 1),
  (5, 'old_dev', 'admin', 0);

INSERT INTO login_event (id, user_id, ip, happened_at, success, country) VALUES
  (1,  1, '203.0.113.5',  '2026-11-20 08:02', 1, 'AU'),
  (2,  2, '203.0.113.9',  '2026-11-20 08:40', 1, 'AU'),
  (3,  3, '198.51.100.7', '2026-11-20 09:15', 1, 'AU'),
  (4,  1, '203.0.113.5',  '2026-11-21 08:05', 1, 'AU'),
  (5,  NULL, '45.33.32.19', '2026-11-21 02:11', 0, 'RU'),
  (6,  NULL, '45.33.32.19', '2026-11-21 02:11', 0, 'RU'),
  (7,  NULL, '45.33.32.19', '2026-11-21 02:12', 0, 'RU'),
  (8,  NULL, '45.33.32.19', '2026-11-21 02:12', 0, 'RU'),
  (9,  NULL, '45.33.32.19', '2026-11-21 02:13', 0, 'RU'),
  (10, 5, '45.33.32.19',  '2026-11-21 02:15', 1, 'RU'),
  (11, 2, '203.0.113.9',  '2026-11-21 09:00', 1, 'AU'),
  (12, 3, '198.51.100.7', '2026-11-22 10:20', 0, 'AU'),
  (13, 3, '198.51.100.7', '2026-11-22 10:21', 1, 'AU'),
  (14, 4, '10.0.0.4',     '2026-11-22 00:00', 1, 'AU'),
  (15, 4, '10.0.0.4',     '2026-11-23 00:00', 1, 'AU');

INSERT INTO request_log (id, user_id, path, method, status, ip, happened_at, ms) VALUES
  (1,  1, '/api/users',        'GET',    200, '203.0.113.5',  '2026-11-21 08:06', 42),
  (2,  2, '/api/expenses',     'GET',    200, '203.0.113.9',  '2026-11-21 09:01', 31),
  (3,  2, '/api/expenses',     'POST',   201, '203.0.113.9',  '2026-11-21 09:02', 58),
  (4,  5, '/api/users',        'GET',    200, '45.33.32.19',  '2026-11-21 02:16', 39),
  (5,  5, '/api/users/1',      'DELETE', 403, '45.33.32.19',  '2026-11-21 02:17', 12),
  (6,  5, '/api/admin/export', 'GET',    200, '45.33.32.19',  '2026-11-21 02:18', 880),
  (7,  NULL, '/api/login',     'POST',   401, '45.33.32.19',  '2026-11-21 02:11', 18),
  (8,  NULL, '/.env',          'GET',    404, '45.33.32.19',  '2026-11-21 02:20', 5),
  (9,  NULL, '/wp-admin',      'GET',    404, '45.33.32.19',  '2026-11-21 02:20', 4),
  (10, NULL, '/api/../etc/passwd', 'GET', 400, '45.33.32.19', '2026-11-21 02:21', 6),
  (11, 3, '/api/expenses',     'GET',    200, '198.51.100.7', '2026-11-22 10:22', 27),
  (12, 4, '/api/health',       'GET',    200, '10.0.0.4',     '2026-11-23 00:00', 3),
  (13, 1, '/api/admin/export', 'GET',    200, '203.0.113.5',  '2026-11-23 11:00', 760),
  (14, 2, '/api/expenses/99',  'GET',    404, '203.0.113.9',  '2026-11-23 12:00', 9),
  (15, 2, '/api/expenses',     'POST',   422, '203.0.113.9',  '2026-11-23 12:01', 11);

INSERT INTO alert (id, rule, severity, ip, raised_at, resolved) VALUES
  (1, 'brute_force_login',      'high',     '45.33.32.19', '2026-11-21 02:13', 0),
  (2, 'login_from_new_country', 'medium',   '45.33.32.19', '2026-11-21 02:15', 0),
  (3, 'inactive_account_login', 'critical', '45.33.32.19', '2026-11-21 02:15', 0),
  (4, 'path_traversal_attempt', 'high',     '45.33.32.19', '2026-11-21 02:21', 1),
  (5, 'slow_endpoint',          'low',      '203.0.113.5', '2026-11-23 11:00', 1);
`,
    starter: '-- 5 lần đăng nhập thất bại liên tiếp từ cùng một IP?\nSELECT ip, COUNT(*) AS fails\nFROM login_event\nWHERE success = 0\nGROUP BY ip\nORDER BY fails DESC;',
    challenges: [
      { q: 'IP nào có nhiều lần đăng nhập thất bại nhất?', hint: 'WHERE success = 0, GROUP BY ip' },
      { q: 'Tài khoản đã bị vô hiệu hoá nhưng vẫn đăng nhập được?', hint: 'JOIN app_user, WHERE active = 0 AND success = 1' },
      { q: 'Request nào trả 403 hoặc 404 — dấu hiệu dò quét?', hint: 'WHERE status IN (403, 404)' },
      { q: 'Cảnh báo chưa xử lý, nghiêm trọng nhất lên đầu', hint: 'WHERE resolved = 0' },
      { q: 'Endpoint nào chậm nhất (ms trung bình)?', hint: 'GROUP BY path, AVG(ms)' },
    ],
  },

  {
    id: 'quant_prices',
    name: 'Quant Prices',
    icon: '📈',
    blurb: 'Giá tài sản theo ngày, lợi suất và vị thế danh mục. Dùng cho track Quant.',
    weeks: [18, 23],
    sql: `
CREATE TABLE asset (
  id     INTEGER PRIMARY KEY,
  ticker TEXT    NOT NULL,
  name   TEXT    NOT NULL,
  kind   TEXT    NOT NULL
);

CREATE TABLE daily_price (
  id       INTEGER PRIMARY KEY,
  asset_id INTEGER NOT NULL REFERENCES asset(id),
  trade_date TEXT  NOT NULL,
  close    REAL    NOT NULL,
  volume   INTEGER
);

CREATE TABLE daily_return (
  id       INTEGER PRIMARY KEY,
  asset_id INTEGER NOT NULL REFERENCES asset(id),
  trade_date TEXT  NOT NULL,
  pct      REAL    NOT NULL
);

CREATE TABLE portfolio_position (
  id       INTEGER PRIMARY KEY,
  asset_id INTEGER NOT NULL REFERENCES asset(id),
  units    REAL    NOT NULL,
  cost_basis REAL  NOT NULL,
  opened_at TEXT   NOT NULL
);

INSERT INTO asset (id, ticker, name, kind) VALUES
  (1, 'V500', 'Vanguard S&P 500 ETF',        'etf'),
  (2, 'NDQ',  'BetaShares Nasdaq 100 ETF',   'etf'),
  (3, 'VAS',  'Vanguard Australian Shares',  'etf'),
  (4, 'A200', 'BetaShares Australia 200',    'etf');

INSERT INTO daily_price (id, asset_id, trade_date, close, volume) VALUES
  (1,  1, '2026-11-17', 42.10, 180000),
  (2,  1, '2026-11-18', 42.55, 164000),
  (3,  1, '2026-11-19', 41.98, 201000),
  (4,  1, '2026-11-20', 42.72, 175000),
  (5,  1, '2026-11-21', 43.05, 158000),
  (6,  2, '2026-11-17', 38.40, 92000),
  (7,  2, '2026-11-18', 39.10, 101000),
  (8,  2, '2026-11-19', 38.05, 128000),
  (9,  2, '2026-11-20', 39.60,  88000),
  (10, 2, '2026-11-21', 40.15,  95000),
  (11, 3, '2026-11-17', 98.20,  64000),
  (12, 3, '2026-11-18', 98.05,  58000),
  (13, 3, '2026-11-19', 97.60,  71000),
  (14, 3, '2026-11-20', 98.45,  60000),
  (15, 3, '2026-11-21', 98.90,  55000),
  (16, 4, '2026-11-17', 31.05,  44000),
  (17, 4, '2026-11-18', 31.00,  41000),
  (18, 4, '2026-11-19', 30.82,  49000),
  (19, 4, '2026-11-20', 31.18,  43000),
  (20, 4, '2026-11-21', 31.40,  39000);

INSERT INTO daily_return (id, asset_id, trade_date, pct) VALUES
  (1,  1, '2026-11-18',  1.07),
  (2,  1, '2026-11-19', -1.34),
  (3,  1, '2026-11-20',  1.76),
  (4,  1, '2026-11-21',  0.77),
  (5,  2, '2026-11-18',  1.82),
  (6,  2, '2026-11-19', -2.69),
  (7,  2, '2026-11-20',  4.07),
  (8,  2, '2026-11-21',  1.39),
  (9,  3, '2026-11-18', -0.15),
  (10, 3, '2026-11-19', -0.46),
  (11, 3, '2026-11-20',  0.87),
  (12, 3, '2026-11-21',  0.46),
  (13, 4, '2026-11-18', -0.16),
  (14, 4, '2026-11-19', -0.58),
  (15, 4, '2026-11-20',  1.17),
  (16, 4, '2026-11-21',  0.71);

INSERT INTO portfolio_position (id, asset_id, units, cost_basis, opened_at) VALUES
  (1, 1, 24.0, 40.80, '2026-09-15'),
  (2, 2,  9.5, 37.20, '2026-10-02'),
  (3, 3,  6.0, 97.10, '2026-10-20');
`,
    starter: '-- Lợi suất trung bình và độ biến động của từng tài sản\nSELECT a.ticker,\n       ROUND(AVG(r.pct), 3) AS avg_pct,\n       ROUND(MAX(r.pct) - MIN(r.pct), 3) AS spread\nFROM daily_return r\nJOIN asset a ON a.id = r.asset_id\nGROUP BY a.ticker\nORDER BY avg_pct DESC;',
    challenges: [
      { q: 'Tài sản nào có lợi suất trung bình cao nhất?', hint: 'AVG(pct), GROUP BY asset' },
      { q: 'Ngày nào biến động mạnh nhất trên mọi tài sản?', hint: 'GROUP BY trade_date, MAX(ABS(pct))' },
      { q: 'Giá trị hiện tại của từng vị thế trong danh mục', hint: 'JOIN giá ngày mới nhất, units * close' },
      { q: 'Vị thế nào đang lãi, vị thế nào đang lỗ?', hint: 'So close mới nhất với cost_basis' },
      { q: 'Tài sản nào biến động nhiều hơn V500?', hint: 'So spread hoặc độ lệch của pct' },
    ],
  },

  {
    id: 'room_measurement',
    name: 'Room Measurement',
    icon: '📐',
    blurb: 'Bản vẽ, phòng, lần chạy model và đánh giá. Khớp với WIL project AI Vision / floor-plan.',
    weeks: [16, 27],
    sql: `
CREATE TABLE drawing (
  id         INTEGER PRIMARY KEY,
  filename   TEXT    NOT NULL,
  scale_note TEXT,
  uploaded_at TEXT   NOT NULL
);

CREATE TABLE room (
  id         INTEGER PRIMARY KEY,
  drawing_id INTEGER NOT NULL REFERENCES drawing(id),
  label      TEXT    NOT NULL,
  true_area  REAL
);

CREATE TABLE model_run (
  id         INTEGER PRIMARY KEY,
  model_name TEXT    NOT NULL,
  version    TEXT    NOT NULL,
  ran_at     TEXT    NOT NULL,
  seconds    REAL    NOT NULL
);

CREATE TABLE measurement (
  id           INTEGER PRIMARY KEY,
  model_run_id INTEGER NOT NULL REFERENCES model_run(id),
  room_id      INTEGER NOT NULL REFERENCES room(id),
  predicted_area REAL  NOT NULL,
  confidence   REAL
);

CREATE TABLE evaluation (
  id           INTEGER PRIMARY KEY,
  model_run_id INTEGER NOT NULL REFERENCES model_run(id),
  metric       TEXT    NOT NULL,
  value        REAL    NOT NULL
);

INSERT INTO drawing (id, filename, scale_note, uploaded_at) VALUES
  (1, 'house-a-ground.pdf', '1:100', '2026-08-10'),
  (2, 'house-a-first.pdf',  '1:100', '2026-08-10'),
  (3, 'unit-b.pdf',         'unknown', '2026-08-24'),
  (4, 'townhouse-c.pdf',    '1:50',  '2026-09-07');

INSERT INTO room (id, drawing_id, label, true_area) VALUES
  (1,  1, 'Living',   28.4),
  (2,  1, 'Kitchen',  12.1),
  (3,  1, 'Bed 1',    15.0),
  (4,  2, 'Bed 2',    12.8),
  (5,  2, 'Bath',      6.2),
  (6,  3, 'Studio',   31.5),
  (7,  3, 'Bath',      4.9),
  (8,  4, 'Living',   24.0),
  (9,  4, 'Kitchen',  10.5),
  (10, 4, 'Bed 1',    13.2);

INSERT INTO model_run (id, model_name, version, ran_at, seconds) VALUES
  (1, 'baseline-contour', 'v0.1', '2026-09-12', 3.4),
  (2, 'vision-llm',       'v0.2', '2026-09-20', 18.7),
  (3, 'vision-llm',       'v0.3', '2026-10-04', 16.2);

INSERT INTO measurement (id, model_run_id, room_id, predicted_area, confidence) VALUES
  (1,  1, 1, 25.9, 0.52),
  (2,  1, 2, 13.8, 0.44),
  (3,  1, 3, 15.9, 0.61),
  (4,  1, 6, 26.0, 0.30),
  (5,  2, 1, 28.0, 0.81),
  (6,  2, 2, 12.4, 0.77),
  (7,  2, 3, 14.6, 0.84),
  (8,  2, 6, 29.8, 0.48),
  (9,  2, 8, 23.1, 0.79),
  (10, 3, 1, 28.3, 0.88),
  (11, 3, 2, 12.0, 0.85),
  (12, 3, 3, 15.1, 0.90),
  (13, 3, 6, 30.9, 0.55),
  (14, 3, 8, 24.4, 0.86),
  (15, 3, 9, 10.2, 0.83);

INSERT INTO evaluation (id, model_run_id, metric, value) VALUES
  (1, 1, 'mean_abs_error', 2.41),
  (2, 1, 'within_10pct',   0.50),
  (3, 2, 'mean_abs_error', 0.94),
  (4, 2, 'within_10pct',   0.80),
  (5, 3, 'mean_abs_error', 0.46),
  (6, 3, 'within_10pct',   0.93);
`,
    starter: '-- Sai số của từng lần chạy model so với diện tích thật\nSELECT mr.model_name, mr.version,\n       ROUND(AVG(ABS(m.predicted_area - r.true_area)), 3) AS mae\nFROM measurement m\nJOIN room r      ON r.id = m.room_id\nJOIN model_run mr ON mr.id = m.model_run_id\nGROUP BY mr.id\nORDER BY mae;',
    challenges: [
      { q: 'Model nào có sai số trung bình nhỏ nhất?', hint: 'AVG(ABS(predicted - true)), GROUP BY model_run' },
      { q: 'Phòng nào model đo sai nhiều nhất?', hint: 'GROUP BY room, sắp xếp theo sai số' },
      { q: 'Bản vẽ không rõ tỉ lệ có sai số cao hơn không?', hint: 'JOIN drawing, so theo scale_note' },
      { q: 'Confidence thấp có tương quan với sai số lớn?', hint: 'So confidence với ABS(predicted - true)' },
      { q: 'Phòng nào chưa được model nào đo?', hint: 'LEFT JOIN measurement, WHERE measurement.id IS NULL' },
    ],
  },
];

export const findDatabase = (id) => DATABASES.find((d) => d.id === id) || DATABASES[0];
export const databasesForWeek = (week) => DATABASES.filter((d) => d.weeks.includes(week));

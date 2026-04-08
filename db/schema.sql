-- =========================
-- جدول المستخدمين
-- =========================
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  role TEXT NOT NULL
);

-- =========================
-- جدول الإعلانات
-- =========================
CREATE TABLE IF NOT EXISTS announcements (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  link TEXT
);

-- =========================
-- جدول الفعاليات
-- =========================
CREATE TABLE IF NOT EXISTS events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  hijri TEXT NOT NULL,
  greg TEXT NOT NULL
);

-- =========================
-- جدول الأنشطة الطلابية
-- =========================
CREATE TABLE IF NOT EXISTS activity (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT NOT NULL
);

-- =========================
-- جدول الصحة المدرسية
-- =========================

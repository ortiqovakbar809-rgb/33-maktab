
const express = require("express");
const path = require("path");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const certificates = require("./certificate-engine");
const testEngine = require("./test-engine");

const app = express();

const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || "change-this-secret-before-deployment";
const ADMIN_SETUP_KEY = process.env.ADMIN_SETUP_KEY;

const UPSTASH_URL = process.env.UPSTASH_REDIS_REST_URL;
const UPSTASH_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN;
const DB_KEY = "33-maktab:database";

app.use(express.json({ limit: "6mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

const SUBJECTS = [
  "Algebra",
  "Geometriya",
  "Ona tili",
  "Adabiyot",
  "Biologiya",
  "Iqtisodiyot",
  "Geografiya",
  "Chizmachilik",
  "Rasm",
  "Ingliz tili",
  "Rus tili",
  "Matematika",
  "Jismoniy tarbiya",
  "Texnologiya",
  "Fizika",
  "O‘qish",
  "Kimyo",
  "Tarix",
  "O‘zbekiston tarixi",
  "Jahon tarixi",
  "Tarbiya",
  "Kelajak soati",
  "Informatika"
];

const CLASSES = [];

for (let grade = 1; grade <= 11; grade++) {
  for (const group of ["A", "B", "V"]) {
    CLASSES.push(`${grade}-${group}`);
  }
}

// ===============================
// UPSTASH DATABASE
// ===============================

async function redisCommand(command) {
  if (!UPSTASH_URL || !UPSTASH_TOKEN) {
    throw new Error("Upstash URL yoki TOKEN sozlanmagan");
  }

  const response = await fetch(UPSTASH_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${UPSTASH_TOKEN}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(command)
  });

  const result = await response.json();

  if (!response.ok || result.error) {
    throw new Error(result.error || "Upstash bilan aloqa xatosi");
  }

  return result.result;
}

async function loadDB() {
  const raw = await redisCommand(["GET", DB_KEY]);

  if (!raw) {
    return {
      users: [],
      grades: [],
      schedules: [],
      classes: [...CLASSES]
    };
  }

  const db = typeof raw === "string" ? JSON.parse(raw) : raw;

  db.users ||= [];
  db.grades ||= [];
  db.schedules ||= [];
  db.classes ||= [...CLASSES];

  return db;
}

async function saveDB(db) {
  await redisCommand([
    "SET",
    DB_KEY,
    JSON.stringify(db)
  ]);
}

// Eski writeDB chaqiruvlari saqlanadi.
// Haqiqiy saqlash res.json middleware orqali bajariladi.
function writeDB() {}

// Har bir API so‘rovida bazani yuklash
app.use(async (req, res, next) => {
  if (
    !req.path.startsWith("/api/") ||
    req.path === "/api/health" ||
    req.path === "/api/options"
  ) {
    return next();
  }

  try {
    req.db = await loadDB();
    certificates.ensureCertificates(req.db);
    req.db.testAttempts ||= [];
    req.db.stageAttempts ||= [];

    const originalJson = res.json.bind(res);

    res.json = function (body) {
      if (res.locals.dbSaving) return res;

      res.locals.dbSaving = true;

      saveDB(req.db)
        .then(() => {
          if (!res.headersSent) {
            originalJson(body);
          }
        })
        .catch(error => {
          console.error("DATABASE SAVE ERROR:", error);

          if (!res.headersSent) {
            res.status(500);
            originalJson({
              error: "Ma'lumotni saqlashda xatolik"
            });
          }
        });

      return res;
    };

    next();
  } catch (error) {
    console.error("DATABASE LOAD ERROR:", error);

    res.status(503).json({
      error: "Ma'lumotlar bazasiga ulanib bo‘lmadi"
    });
  }
});

// ===============================
// HELPERS
// ===============================

function publicUser(user) {
  if (!user) return null;

  const { password, ...safe } = user;
  return safe;
}

function normalizeClass(value) {
  const match = String(value || "")
    .trim()
    .toUpperCase()
    .match(/^([1-9]|1[01])[- ]?([ABV])$/);

  return match ? `${match[1]}-${match[2]}` : "";
}

function tokenFor(user) {
  return jwt.sign(
    { id: user.id },
    JWT_SECRET,
    { expiresIn: "30d" }
  );
}

function auth(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ")
    ? header.slice(7)
    : "";

  try {
    const decoded = jwt.verify(token, JWT_SECRET);

    const db = req.db;
    const user = db.users.find(item => item.id === decoded.id);

    if (!user) {
      return res.status(401).json({
        error: "Hisob topilmadi"
      });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({
      error: "Sessiya tugagan. Qayta kiring."
    });
  }
}

function only(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        error: "Ruxsat berilmagan"
      });
    }

    next();
  };
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function averageFor(db, userId) {
  const rows = db.grades.filter(g =>
    g.studentId === userId &&
    Number.isInteger(Number(g.grade)) &&
    Number(g.grade) >= 6 &&
    Number(g.grade) <= 10
  );

  if (!rows.length) return 0;

  return rows.reduce(
    (sum, g) => sum + Number(g.grade),
    0
  ) / rows.length;
}

function teacherCanAccessClass(teacher, className) {
  return Array.isArray(teacher.classes) &&
    teacher.classes.includes(className);
}
function getTeacherSubjects(teacher) {
  if (!teacher) return [];

  const saved = Array.isArray(teacher.subjects)
    ? teacher.subjects
    : teacher.subject
      ? [teacher.subject]
      : [];

  return [...new Set(
    saved.filter(subject => SUBJECTS.includes(subject))
  )];
}

function teacherCanTeachSubject(teacher, subject) {
  return getTeacherSubjects(teacher).includes(subject);
}

// ===============================
// HEALTH
// ===============================

app.get("/api/health", (req, res) => {
  res.json({
    ok: true,
    app: "33-maktab"
  });
});

app.get("/api/options", (req, res) => {
  res.json({
    subjects: SUBJECTS,
    classes: CLASSES
  });
});

// ===============================
// REGISTER
// ===============================

app.post("/api/register", async (req, res) => {
  try {
    const db = req.db;

    const {
  username,
  password,
  role,
  fullName,
  className,
  subject,
  subjects
} = req.body;
    if (!["student", "teacher"].includes(role)) {
      return res.status(400).json({
        error: "Noto‘g‘ri hisob turi"
      });
    }

    const cleanUsername = String(username || "")
      .trim()
      .toLowerCase();

    const cleanName = String(fullName || "").trim();

    if (!/^[a-z0-9_.-]{3,30}$/.test(cleanUsername)) {
      return res.status(400).json({
        error: "Login 3–30 belgi bo‘lsin"
      });
    }

    if (String(password || "").length < 6) {
      return res.status(400).json({
        error: "Parol kamida 6 belgidan iborat bo‘lsin"
      });
    }

    if (cleanName.length < 3) {
      return res.status(400).json({
        error: "Ism-familiyani kiriting"
      });
    }

    if (db.users.some(u => u.username === cleanUsername)) {
      return res.status(409).json({
        error: "Bu login band"
      });
    }

    const normalized = role === "student"
      ? normalizeClass(className)
      : "";

    if (role === "student" && !normalized) {
      return res.status(400).json({
        error: "Sinfni tanlang"
      });
    }

const selectedSubjects = role === "teacher"
  ? [...new Set(
      (Array.isArray(subjects)
        ? subjects
        : subject
          ? [subject]
          : []
      ).filter(item => SUBJECTS.includes(item))
    )]
  : [];

if (
  role === "teacher" &&
  (selectedSubjects.length < 1 || selectedSubjects.length > 2)
) {
  return res.status(400).json({
    error: "O‘qituvchi 1 yoki 2 ta fan tanlashi kerak"
  });
}
    const user = {
      id: "u_" + Date.now() + "_" +
        Math.random().toString(36).slice(2, 8),

      username: cleanUsername,
      password: await bcrypt.hash(password, 12),
      role,
      fullName: cleanName,
      className: normalized,
      subject: role === "teacher" ? selectedSubjects[0] : "",
subjects: selectedSubjects,
      classes: [],
      avatar: "",
      createdAt: new Date().toISOString(),
      lastSeen: Date.now()
    };

    db.users.push(user);

    res.json({
      token: tokenFor(user),
      user: publicUser(user)
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Ro‘yxatdan o‘tishda xatolik"
    });
  }
});

// ===============================
// LOGIN
// ===============================

app.post("/api/login", async (req, res) => {
  const db = req.db;

  const username = String(req.body.username || "")
    .trim()
    .toLowerCase();

  const user = db.users.find(
    u => u.username === username
  );

  if (
    !user ||
    !(await bcrypt.compare(
      String(req.body.password || ""),
      user.password
    ))
  ) {
    return res.status(401).json({
      error: "Login yoki parol noto‘g‘ri"
    });
  }

  if (req.body.role && req.body.role !== user.role) {
    return res.status(403).json({
      error: "Bu hisob boshqa bo‘limga tegishli"
    });
  }

  user.lastSeen = Date.now();

  res.json({
    token: tokenFor(user),
    user: publicUser(user)
  });
});

// ===============================
// CURRENT USER
// ===============================

app.get("/api/me", auth, (req, res) => {
  req.user.lastSeen = Date.now();
  res.json(publicUser(req.user));
});

app.post("/api/heartbeat", auth, (req, res) => {
  req.user.lastSeen = Date.now();
  res.json({ ok: true });
});

// ===============================
// PROFILE
// ===============================

app.patch("/api/profile", auth, (req, res) => {
  const user = req.user;

  const fullName = String(req.body.fullName || "").trim();

  if (fullName.length < 3) {
    return res.status(400).json({
      error: "Ism-familiya noto‘g‘ri"
    });
  }

  user.fullName = fullName;

  if (req.body.avatar !== undefined) {
    const avatar = String(req.body.avatar || "");

    if (
      avatar &&
      !/^data:image\/(png|jpeg|jpg|webp);base64,/.test(avatar)
    ) {
      return res.status(400).json({
        error: "Faqat rasm yuklash mumkin"
      });
    }

    if (avatar.length > 4 * 1024 * 1024) {
      return res.status(400).json({
        error: "Rasm hajmi juda katta"
      });
    }

    user.avatar = avatar;
  }

  res.json(publicUser(user));
});

app.post("/api/change-password", auth, async (req, res) => {
  const user = req.user;

  const { oldPassword, newPassword } = req.body;

  if (
    !(await bcrypt.compare(
      String(oldPassword || ""),
      user.password
    ))
  ) {
    return res.status(400).json({
      error: "Eski parol noto‘g‘ri"
    });
  }

  if (String(newPassword || "").length < 8) {
    return res.status(400).json({
      error: "Yangi parol kamida 8 belgi bo‘lsin"
    });
  }

  user.password = await bcrypt.hash(newPassword, 12);

  res.json({
    ok: true,
    message: "Parol almashtirildi"
  });
});

// ===============================
// STUDENTS
// ===============================

app.get("/api/students", auth, only("teacher", "admin"), (req, res) => {
  const db = req.db;

  let students = db.users.filter(
    u => u.role === "student"
  );

if (req.user.role === "teacher") {
  students = students.filter(
    s => teacherCanAccessClass(req.user, s.className)
  );
}

  res.json(students.map(publicUser));
});

// ===============================
// GRADES
// ===============================

app.get("/api/grades", auth, (req, res) => {
  const db = req.db;

  let rows = db.grades;

  if (req.user.role === "student") {
    rows = rows.filter(
      g => g.studentId === req.user.id
    );
  } else if (req.user.role === "teacher") {
    rows = rows.filter(
      g => g.teacherId === req.user.id
    );
  }

  rows.sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  res.json(rows);
});

app.post("/api/grades", auth, only("teacher", "admin"), (req, res) => {
  const db = req.db;

  const {
    studentId,
    subject,
    grade,
    date,
    comment
  } = req.body;

  const student = db.users.find(
    u => u.id === studentId && u.role === "student"
  );

  const value = Number(grade);

  if (!student) {
    return res.status(404).json({
      error: "O‘quvchi topilmadi"
    });
  }

  if (!Number.isInteger(value) || value < 6 || value > 10) {
    return res.status(400).json({
      error: "Baho faqat 6 dan 10 gacha bo‘lishi mumkin"
    });
  }

  if (!SUBJECTS.includes(subject)) {
    return res.status(400).json({
      error: "Fanni tanlang"
    });
  }

  if (req.user.role === "teacher") {
    if (!teacherCanAccessClass(req.user, student.className)) {
      return res.status(403).json({
        error: "Bu sinf sizga biriktirilmagan"
      });
    }

if (!teacherCanTeachSubject(req.user, subject)) {
  return res.status(403).json({
    error: "Sizga bu fan biriktirilmagan"
  });
}
  }

  const row = {
    id: "g_" + Date.now() + "_" +
      Math.random().toString(36).slice(2, 7),

    studentId: student.id,
    studentName: student.fullName,
    className: student.className,
    subject,
    grade: value,

    date: /^\d{4}-\d{2}-\d{2}$/.test(String(date || ""))
      ? date
      : today(),

    comment: String(comment || "").slice(0, 300),
    teacherId: req.user.id,
    teacherName: req.user.fullName,
    createdAt: new Date().toISOString()
  };

  db.grades.push(row);

  res.json(row);
});
// ===============================
// BULK GRADES — TEZKOR JURNAL
// ===============================

app.post(
  "/api/grades/bulk",
  auth,
  only("teacher", "admin"),
  (req, res) => {
    const db = req.db;

    const {
      className,
      subject,
      date,
      grades
    } = req.body;

    const normalized = normalizeClass(className);

    if (!normalized || !SUBJECTS.includes(subject)) {
      return res.status(400).json({
        error: "Sinf yoki fan noto‘g‘ri"
      });
    }

    if (
      !Array.isArray(grades) ||
      grades.length === 0 ||
      grades.length > 100
    ) {
      return res.status(400).json({
        error: "Baholar ro‘yxati noto‘g‘ri"
      });
    }

    if (req.user.role === "teacher") {
      if (!teacherCanAccessClass(req.user, normalized)) {
        return res.status(403).json({
          error: "Bu sinf sizga biriktirilmagan"
        });
      }

    if (!teacherCanTeachSubject(req.user, subject)) {
  return res.status(403).json({
    error: "Sizga bu fan biriktirilmagan"
  });
}
    }

    const prepared = [];

    for (const item of grades) {
      const student = db.users.find(
        u =>
          u.id === item.studentId &&
          u.role === "student" &&
          u.className === normalized
      );

      const value = Number(item.grade);

      if (!student) {
        return res.status(400).json({
          error: "Ro‘yxatda noto‘g‘ri o‘quvchi bor"
        });
      }

      if (!Number.isInteger(value) || value < 6 || value > 10) {
        return res.status(400).json({
          error: `${student.fullName}: baho 6–10 oralig‘ida bo‘lishi kerak`
        });
      }

      prepared.push({
        id: "g_" + Date.now() + "_" +
          Math.random().toString(36).slice(2, 8),

        studentId: student.id,
        studentName: student.fullName,
        className: normalized,
        subject,
        grade: value,

        date: /^\d{4}-\d{2}-\d{2}$/.test(String(date || ""))
          ? date
          : today(),

        comment: String(item.comment || "").slice(0, 300),
        teacherId: req.user.id,
        teacherName: req.user.fullName,
        createdAt: new Date().toISOString()
      });
    }

    db.grades.push(...prepared);

    res.json({
      ok: true,
      count: prepared.length,
      grades: prepared
    });
  }
);

// ===============================
// GRADE STATISTICS
// ===============================

app.get("/api/grade-stats", auth, (req, res) => {
  const db = req.db;

  let className = req.query.className ||
    req.user.className ||
    "";

  if (req.user.role === "student") {
    className = req.user.className;
  }

  if (
    req.user.role === "teacher" &&
    className &&
    !teacherCanAccessClass(req.user, className)
  ) {
    return res.status(403).json({
      error: "Bu sinf sizga biriktirilmagan"
    });
  }

  const rows = db.grades.filter(
    g => g.className === className
  );

 const stats = {
  6: 0,
  7: 0,
  8: 0,
  9: 0,
  10: 0
};

rows.forEach(g => {
  const value = Number(g.grade);

  if (value >= 6 && value <= 10) {
    stats[value]++;
  }
});

  const total = rows.length;

  const average = total
    ? rows.reduce((sum, g) => sum + g.grade, 0) / total
    : 0;

  res.json({
    className,
    stats,
    total,
    average: Number(average.toFixed(2))
  });
});

// ===============================
// RANKING
// ===============================

app.get("/api/ranking", auth, (req, res) => {
  const db = req.db;

  const scope = req.query.scope === "global"
    ? "global"
    : "class";

  let students = db.users.filter(
    u => u.role === "student"
  );

if (scope === "class") {
  const className = req.user.role === "student"
    ? req.user.className
    : String(req.query.className || "");

  if (
    req.user.role === "teacher" &&
    !teacherCanAccessClass(req.user, className)
  ) {
    return res.status(403).json({
      error: "Bu sinf sizga biriktirilmagan"
    });
  }

  students = students.filter(
    s => s.className === className
  );
}

  const result = students.map(s => ({
    id: s.id,
    username: s.username,
    name: s.fullName,
    className: s.className,
    avatar: s.avatar,

    average: Number(
      averageFor(db, s.id).toFixed(2)
    ),

    gradeCount: db.grades.filter(
      g => g.studentId === s.id
    ).length,

    isMe: s.id === req.user.id
  }));

  result.sort(
    (a, b) =>
      b.average - a.average ||
      b.gradeCount - a.gradeCount
  );

  result.forEach(
    (item, index) => item.position = index + 1
  );

  res.json(result);
});

// ===============================
// CLASSES
// ===============================

app.get("/api/classes", auth, (req, res) => {
  const db = req.db;

  let classes = [...new Set([
    ...CLASSES,

    ...db.classes.map(c =>
      typeof c === "string" ? c : c.name
    ),

    ...db.users
      .filter(u => u.role === "student")
      .map(u => u.className)

  ].filter(Boolean))];

if (req.user.role === "teacher") {
  classes = classes.filter(
    c => teacherCanAccessClass(req.user, c)
  );
}

  res.json(
    classes.sort(
      (a, b) => a.localeCompare(
        b,
        "uz",
        { numeric: true }
      )
    )
  );
});

// ===============================
// TIMETABLE
// ===============================

app.get("/api/schedule", auth, (req, res) => {
  const db = req.db;

  let rows = db.schedules;

  if (req.user.role === "student") {
    rows = rows.filter(
      s => s.className === req.user.className
    );
  } else if (req.user.role === "teacher") {
    rows = rows.filter(
      s => s.teacherId === req.user.id
    );
  }

  rows.sort(
    (a, b) => a.day - b.day || a.lesson - b.lesson
  );

  res.json(rows);
});

app.post("/api/admin/schedule", auth, only("admin"), (req, res) => {
  const db = req.db;

  const {
    className,
    teacherId,
    subject,
    day,
    lesson,
    room,
    start,
    end
  } = req.body;

  const normalized = normalizeClass(className);

  const teacher = db.users.find(
    u => u.id === teacherId && u.role === "teacher"
  );

  if (
  !normalized ||
  !teacher ||
  !SUBJECTS.includes(subject) ||
  !teacherCanTeachSubject(teacher, subject)
) {
    return res.status(400).json({
      error: "Jadval ma’lumotlarini tekshiring"
    });
  }

  if (
    !Number.isInteger(Number(day)) ||
    Number(day) < 1 ||
    Number(day) > 6 ||
    !Number.isInteger(Number(lesson)) ||
    Number(lesson) < 1 ||
    Number(lesson) > 10
  ) {
    return res.status(400).json({
      error: "Kun yoki dars raqami noto‘g‘ri"
    });
  }
  const startTime = String(start || "");
const endTime = String(end || "");

if (
  !/^([01]\d|2[0-3]):[0-5]\d$/.test(startTime) ||
  !/^([01]\d|2[0-3]):[0-5]\d$/.test(endTime) ||
  startTime >= endTime
) {
  return res.status(400).json({
    error: "Darsning boshlanish va tugash vaqtini to‘g‘ri kiriting"
  });
}

  const row = {
    id: "s_" + Date.now(),
    className: normalized,
    teacherId: teacher.id,
    teacherName: teacher.fullName,
    subject,
    day: Number(day),
    lesson: Number(lesson),
    room: String(room || ""),
  start: startTime,
end: endTime
  };

  db.schedules.push(row);

  if (!Array.isArray(teacher.classes)) {
    teacher.classes = [];
  }

  if (!teacher.classes.includes(normalized)) {
    teacher.classes.push(normalized);
  }

  res.json(row);
});

app.delete("/api/admin/schedule/:id", auth, only("admin"), (req, res) => {
  const db = req.db;

  db.schedules = db.schedules.filter(
    s => s.id !== req.params.id
  );

  res.json({ ok: true });
});
// ===============================
// CURRENT LESSON — DARS ESLATMASI
// ===============================

app.get("/api/schedule/current", auth, only("teacher"), (req, res) => {
  const db = req.db;

  // O‘zbekiston vaqti
  const now = new Date();

  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Tashkent",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).formatToParts(now);

  const getPart = type =>
    parts.find(p => p.type === type)?.value;

  const weekday = getPart("weekday");
  const dayMap = {
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6
  };

  const day = dayMap[weekday];
  const currentTime = `${getPart("hour")}:${getPart("minute")}`;

  const lessons = db.schedules.filter(s =>
    s.teacherId === req.user.id &&
    s.day === day &&
    /^\d{2}:\d{2}$/.test(s.start) &&
    /^\d{2}:\d{2}$/.test(s.end) &&
    currentTime >= s.start &&
    currentTime < s.end
  );

  res.json({
    day,
    currentTime,
    lessons
  });
});

// ===============================
// TESTS — 3 BOSQICHLI TIZIM
// ===============================

// O‘quvchining barcha bosqichlari
app.get("/api/tests/catalog", auth, only("student"), (req, res) => {
  try {
    const grade = Number(String(req.user.className || "").split("-")[0]);

    if (!Number.isInteger(grade) || grade < 1 || grade > 11) {
      return res.status(400).json({
        error: "O‘quvchi sinfi aniqlanmadi"
      });
    }

    const stages = testEngine.getStageCatalog(
      req.db,
      req.user.id
    );

    res.json({
      grade,
      subjects: testEngine.SUBJECTS,
      questionsPerSubject: testEngine.QUESTIONS_PER_SUBJECT,
      questionsPerStage: testEngine.QUESTIONS_PER_STAGE,
      questionsPerSegment: testEngine.QUESTIONS_PER_SEGMENT,
      segmentsPerStage: testEngine.SEGMENTS_PER_STAGE,
      passScore: testEngine.PASS_PERCENT,
      stages
    });
  } catch (error) {
    console.error("TEST CATALOG ERROR:", error);

    res.status(500).json({
      error: error.message || "Testlar ro‘yxatini yuklashda xatolik"
    });
  }
});

// Bosqichni boshlash yoki davom ettirish
app.post("/api/tests/start", auth, only("student"), (req, res) => {
  try {
    const stageId = String(req.body.stageId || "");

    if (!["stage-1", "stage-2", "stage-3"].includes(stageId)) {
      return res.status(400).json({
        error: "Test bosqichi noto‘g‘ri"
      });
    }

    const attempt = testEngine.createStageAttempt(
      req.db,
      req.user,
      stageId
    );

    const currentSegment = testEngine.publicSegment(attempt);

    if (!currentSegment) {
      return res.status(409).json({
        error: "Bu bosqich allaqachon yakunlangan"
      });
    }

    res.status(200).json({
      ok: true,
      attempt: currentSegment
    });
  } catch (error) {
    console.error("TEST START ERROR:", error);

    res.status(400).json({
      error: error.message || "Testni boshlashda xatolik"
    });
  }
});

// 20 ta savol javobini yuborish
app.post("/api/tests/submit", auth, only("student"), (req, res) => {
  try {
    const attemptId = String(req.body.attemptId || "");
    const segmentNumber = Number(req.body.segmentNumber);
    const answers = req.body.answers;

    const attempt = req.db.stageAttempts.find(item =>
      item.id === attemptId &&
      item.userId === req.user.id
    );

    if (!attempt) {
      return res.status(404).json({
        error: "Test urinish topilmadi"
      });
    }

    const submission = testEngine.submitStageSegment(
      attempt,
      segmentNumber,
      answers
    );

    // Hali bosqich tugamagan bo‘lsa
    if (!submission.finished) {
      return res.json({
        ok: true,
        finished: false,
        segmentResult: submission.segmentResult,
        attempt: submission.attempt
      });
    }

    // 10-qism tugadi — yakuniy natija
    const result = submission.result;
    let diploma = null;

    // 80% yoki undan yuqori natijada diplom beriladi
    if (result.passed) {
      const issued = certificates.issueStageCertificate(
        req.db,
        req.user,
        {
          id: attempt.stageId,
          title: attempt.title,
          gradeRange: attempt.gradeRange,
          score: result.score,
          correct: result.correct,
          total: result.total
        }
      );

      diploma = issued?.certificate || null;
    }

    res.json({
      ok: true,
      finished: true,
      result: {
        correct: result.correct,
        incorrect: result.incorrect,
        total: result.total,
        score: result.score,
        passed: result.passed,
        passScore: result.passScore,
        segmentResults: result.segmentResults
      },
      diploma
    });
  } catch (error) {
    console.error("TEST SUBMIT ERROR:", error);

    res.status(400).json({
      error: error.message || "Javoblarni tekshirishda xatolik"
    });
  }
});

// ===============================
// CERTIFICATES — DIPLOMS
// ===============================

// Foydalanuvchining diplomlari
app.get("/api/certificates/me", auth, (req, res) => {
  const db = req.db;

  const result = certificates.getUserCertificates(
    db,
    req.user.id
  );

  res.json(result);
});

// Qo'lda diplom yuborish
app.post("/api/certificates/manual", auth, only("student", "teacher"), (req, res) => {
  try {
    const { title, fileUrl, description } = req.body;

    if (!title || !fileUrl) {
      return res.status(400).json({
        error: "Diplom nomi va fayl manzili kerak"
      });
    }

    if (String(title).trim().length > 120) {
      return res.status(400).json({
        error: "Diplom nomi 120 belgidan oshmasin"
      });
    }

    let parsedUrl;

    try {
      parsedUrl = new URL(String(fileUrl));
    } catch {
      return res.status(400).json({
        error: "Fayl manzili noto'g'ri"
      });
    }

    if (parsedUrl.protocol !== "https:") {
      return res.status(400).json({
        error: "Fayl manzili HTTPS bo'lishi kerak"
      });
    }

    const certificate = certificates.submitManualCertificate(
      req.db,
      req.user,
      {
        title,
        fileUrl: parsedUrl.href,
        description
      }
    );

    res.status(201).json({
      ok: true,
      message: "Diplom tekshiruvga yuborildi",
      certificate
    });
} catch (error) {
  console.error("CERTIFICATE SUBMIT ERROR:", error);

  res.status(400).json({
    error: error.message || "Diplom yuborishda xatolik"
  });
}
});

// Diplomlar reytingi
app.get("/api/diploma-ranking", auth, (req, res) => {
  const role = String(req.query.role || "student");

  if (!["student", "teacher"].includes(role)) {
    return res.status(400).json({
      error: "Hisob turi noto'g'ri"
    });
  }

  const ranking = certificates.getDiplomaRanking(
    req.db,
    role
  );

  res.json(ranking);
});

// Admin: tekshiruvdagi diplomlar
app.get("/api/admin/certificates", auth, only("admin"), (req, res) => {
  const result = certificates.getPendingCertificates(req.db);

  res.json(result);
});

// Admin: diplomni tasdiqlash yoki rad etish
app.patch("/api/admin/certificates/:id", auth, only("admin"), (req, res) => {
  try {
    const decision = String(req.body.status || "");
    const note = String(req.body.note || "");

    if (!["approved", "rejected"].includes(decision)) {
      return res.status(400).json({
        error: "Holat approved yoki rejected bo'lishi kerak"
      });
    }

    const certificate = certificates.reviewManualCertificate(
      req.db,
      req.params.id,
      req.user,
      decision,
      note
    );

    res.json({
      ok: true,
      message: decision === "approved"
        ? "Diplom tasdiqlandi"
        : "Diplom rad etildi",
      certificate
    });
  } catch (error) {
    res.status(400).json({
      error: error.message || "Diplomni tekshirishda xatolik"
    });
  }
});


// ===============================
// ADMIN USERS
// ===============================

app.get("/api/admin/users", auth, only("admin"), (req, res) => {
  res.json(req.db.users.map(publicUser));
});

app.patch("/api/admin/users/:id", auth, only("admin"), (req, res) => {
  const db = req.db;

  const user = db.users.find(
    u => u.id === req.params.id
  );

  if (!user) {
    return res.status(404).json({
      error: "Foydalanuvchi topilmadi"
    });
  }

  if (req.body.fullName !== undefined) {
    user.fullName = String(req.body.fullName).trim();
  }

  if (user.role === "teacher") {
if (
  req.body.subjects !== undefined ||
  req.body.subject !== undefined
) {
  const incoming = Array.isArray(req.body.subjects)
    ? req.body.subjects
    : req.body.subject
      ? [req.body.subject]
      : [];

  const selected = [...new Set(incoming)];

  if (
   selected.length < 1 ||
selected.length > 2 ||
selected.some(item => !SUBJECTS.includes(item))
  ) {
    return res.status(400).json({
      error: "Fanlar ro‘yxati noto‘g‘ri"
    });
  }

  user.subjects = selected;
  user.subject = selected[0];
}

    if (req.body.classes !== undefined) {
      const classes = Array.isArray(req.body.classes)
        ? req.body.classes
        : String(req.body.classes).split(",");

      user.classes = [
        ...new Set(
          classes.map(normalizeClass).filter(Boolean)
        )
      ];
    }
  }

  if (
    user.role === "student" &&
    req.body.className !== undefined
  ) {
    const normalized = normalizeClass(req.body.className);

    if (!normalized) {
      return res.status(400).json({
        error: "Sinf noto‘g‘ri"
      });
    }

    user.className = normalized;
  }

  res.json(publicUser(user));
});

app.delete("/api/admin/users/:id", auth, only("admin"), (req, res) => {
  if (req.params.id === req.user.id) {
    return res.status(400).json({
      error: "O‘zingizni o‘chira olmaysiz"
    });
  }

  const db = req.db;

  db.users = db.users.filter(
    u => u.id !== req.params.id
  );

  db.grades = db.grades.filter(
    g => g.studentId !== req.params.id
  );

  db.schedules = db.schedules.filter(
    s => s.teacherId !== req.params.id
  );

  res.json({ ok: true });
});

// ===============================
// CREATE ADMIN - ONLY ONCE
// ===============================

app.post("/api/setup-admin", async (req, res) => {
  if (
    !ADMIN_SETUP_KEY ||
    req.body.setupKey !== ADMIN_SETUP_KEY
  ) {
    return res.status(403).json({
      error: "Setup kaliti noto‘g‘ri"
    });
  }

  const db = req.db;

  if (db.users.some(u => u.role === "admin")) {
    return res.status(409).json({
      error: "Admin allaqachon mavjud"
    });
  }

  const username = String(req.body.username || "")
    .trim()
    .toLowerCase();

  const password = String(req.body.password || "");

  if (
    !/^[a-z0-9_.-]{3,30}$/.test(username) ||
    password.length < 8
  ) {
    return res.status(400).json({
      error: "Login yoki parol talabga mos emas"
    });
  }

  const user = {
    id: "admin_" + Date.now(),
    username,
    password: await bcrypt.hash(password, 12),
    role: "admin",
    fullName: String(
      req.body.fullName || "Maktab administratori"
    ),
    avatar: "",
    classes: [],
    createdAt: new Date().toISOString(),
    lastSeen: Date.now()
  };

  db.users.push(user);

  res.json({
    ok: true,
    message: "Admin yaratildi. Endi kirishingiz mumkin."
  });
});

// ===============================
// SAFE STATIC FALLBACK
// ===============================

app.use((req, res) => {
  if (req.method !== "GET") {
    return res.status(404).json({
      error: "API topilmadi"
    });
  }

  res.sendFile(
    path.join(__dirname, "public", "index.html")
  );
});

// ===============================
// START
// ===============================

app.listen(PORT, () => {
  console.log(`33-maktab server: http://localhost:${PORT}`);
});

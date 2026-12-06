
const crypto = require("crypto");

const PASS_PERCENT = 80;

function ensureCertificates(db) {
  if (!Array.isArray(db.certificates)) {
    db.certificates = [];
  }
}

function createSerial() {
  return "33M-" + crypto.randomBytes(5).toString("hex").toUpperCase();
}

// TEST DIPLOMI
function issueTestCertificate(db, user, test) {
  ensureCertificates(db);

  if (!user || !user.id || !test || !test.id) {
    throw new Error("Foydalanuvchi yoki test ma'lumoti topilmadi");
  }

  if (user.role !== "student") {
    throw new Error("Test diplomi faqat o‘quvchilarga beriladi");
  }

  const score = Number(test.score);

  if (!Number.isFinite(score) || score < PASS_PERCENT || score > 100) {
    throw new Error("Testdan o‘tish bali yetarli emas");
  }

  const grade = Number(test.grade);

  if (!Number.isInteger(grade) || grade < 1 || grade > 11) {
    throw new Error("Test sinfi noto‘g‘ri");
  }

  const subject = String(test.subject || "").trim();

  if (!["Rus tili", "Ingliz tili"].includes(subject)) {
    throw new Error("Diplom uchun fan noto‘g‘ri");
  }

  // Bir foydalanuvchi bir test versiyasi uchun faqat bitta diplom oladi.
  const uniqueKey = `${user.id}:${test.id}`;

  const existing = db.certificates.find(
    item =>
      item.source === "test" &&
      item.uniqueKey === uniqueKey
  );

  if (existing) {
    return {
      created: false,
      certificate: existing
    };
  }

  const now = new Date().toISOString();

  const certificate = {
    id: crypto.randomUUID(),
    serial: createSerial(),
    uniqueKey,
    userId: user.id,
    fullName: user.fullName || user.username,
    username: user.username,
    role: "student",
    className: user.className || "",
    source: "test",
    testId: test.id,
    subject,
    grade,
    score,
    status: "approved",
    title: test.title || `${grade}-sinf ${subject} diplomi`,
    createdAt: now,
    reviewedAt: now,
    reviewedBy: "system"
  };

  db.certificates.push(certificate);

  return {
    created: true,
    certificate
  };
}

// 3 BOSQICHLI TEST DIPLOMI
function issueStageCertificate(db, user, stage) {
  ensureCertificates(db);

  if (!user || !user.id || user.role !== "student") {
    throw new Error("Bosqich diplomi faqat o‘quvchilarga beriladi");
  }

  if (!stage || !["stage-1", "stage-2", "stage-3"].includes(stage.id)) {
    throw new Error("Test bosqichi noto‘g‘ri");
  }

  const score = Number(stage.score);

  if (!Number.isFinite(score) || score < PASS_PERCENT || score > 100) {
    throw new Error("Diplom olish uchun kamida 80% natija kerak");
  }

  const stageInfo = {
    "stage-1": {
      gradeRange: "1–4",
      grade: 1,
      title: "1–4-sinflar bosqichi diplomi"
    },
    "stage-2": {
      gradeRange: "5–8",
      grade: 5,
      title: "5–8-sinflar bosqichi diplomi"
    },
    "stage-3": {
      gradeRange: "9–11",
      grade: 9,
      title: "9–11-sinflar bosqichi diplomi"
    }
  };

  const info = stageInfo[stage.id];
  const uniqueKey = `${user.id}:${stage.id}:33maktab-stages-v2`;

  const existing = db.certificates.find(item =>
    item.source === "stage-test" &&
    item.uniqueKey === uniqueKey
  );

  if (existing) {
    return {
      created: false,
      certificate: existing
    };
  }

  const now = new Date().toISOString();

  const certificate = {
    id: crypto.randomUUID(),
    serial: createSerial(),
    uniqueKey,
    userId: user.id,
    fullName: user.fullName || user.username,
    username: user.username,
    role: "student",
    className: user.className || "",
    source: "stage-test",
    testId: stage.id,
    stageId: stage.id,
    gradeRange: info.gradeRange,
    subject: "Rus tili va Ingliz tili",
    grade: info.grade,
    score,
    correct: Number(stage.correct) || 0,
    total: Number(stage.total) || 200,
    status: "approved",
    title: info.title,
    createdAt: now,
    reviewedAt: now,
    reviewedBy: "system"
  };

  db.certificates.push(certificate);

  return {
    created: true,
    certificate
  };
}


// QO‘LDA DIPLOM YUBORISH
function submitManualCertificate(db, user, data) {
  ensureCertificates(db);

  if (
    !user ||
    !user.id ||
    !["student", "teacher"].includes(user.role)
  ) {
    throw new Error("Foydalanuvchi aniqlanmadi");
  }

  const title = String(data.title || "").trim();
  const fileUrl = String(data.fileUrl || "").trim();
  const description = String(data.description || "").trim();

  if (!title || !fileUrl) {
    throw new Error("Diplom nomi va fayl manzili kerak");
  }

  if (title.length > 120) {
    throw new Error("Diplom nomi 120 belgidan oshmasin");
  }

  if (description.length > 500) {
    throw new Error("Tavsif 500 belgidan oshmasin");
  }

  let parsedUrl;

  try {
    parsedUrl = new URL(fileUrl);
  } catch {
    throw new Error("Fayl manzili noto‘g‘ri");
  }

  if (parsedUrl.protocol !== "https:") {
    throw new Error("Fayl manzili HTTPS bo‘lishi kerak");
  }

  // Bir xil faylni qayta-qayta yuborishni cheklash.
  const duplicate = db.certificates.find(item =>
    item.userId === user.id &&
    item.source === "manual" &&
    item.fileUrl === parsedUrl.href &&
    ["pending", "approved"].includes(item.status)
  );

  if (duplicate) {
    throw new Error("Bu diplom avval yuborilgan");
  }

  const certificate = {
    id: crypto.randomUUID(),
    serial: createSerial(),
    uniqueKey: null,
    userId: user.id,
    fullName: user.fullName || user.username,
    username: user.username,
    role: user.role,
    className: user.className || "",
    source: "manual",
    title,
    fileUrl: parsedUrl.href,
    description,
    status: "pending",
    createdAt: new Date().toISOString(),
    reviewedAt: null,
    reviewedBy: null,
    reviewNote: ""
  };

  db.certificates.push(certificate);

  return certificate;
}

// ADMIN DIPLOMNI TEKSHIRISHI
function reviewManualCertificate(
  db,
  certificateId,
  admin,
  decision,
  note = ""
) {
  ensureCertificates(db);

  if (!admin || admin.role !== "admin") {
    throw new Error("Faqat admin diplomni tekshirishi mumkin");
  }

  if (!["approved", "rejected"].includes(decision)) {
    throw new Error("Noto‘g‘ri qaror");
  }

  const certificate = db.certificates.find(
    item => item.id === certificateId
  );

  if (!certificate) {
    throw new Error("Diplom topilmadi");
  }

  if (certificate.source !== "manual") {
    throw new Error("Test diplomini o‘zgartirib bo‘lmaydi");
  }

  if (certificate.status !== "pending") {
    throw new Error("Bu diplom avval tekshirilgan");
  }

  certificate.status = decision;
  certificate.reviewedAt = new Date().toISOString();
  certificate.reviewedBy = admin.username || admin.id;
  certificate.reviewNote = String(note || "").trim().slice(0, 500);

  return certificate;
}

// FOYDALANUVCHINING DIPLOMLARI
function getUserCertificates(db, userId) {
  ensureCertificates(db);

  return db.certificates
    .filter(item => item.userId === userId)
    .sort(
      (a, b) =>
        new Date(b.createdAt) - new Date(a.createdAt)
    );
}

// DIPLOM REYTINGI
function getDiplomaRanking(db, role = "student") {
  ensureCertificates(db);

  if (!["student", "teacher"].includes(role)) {
    return [];
  }

  const users = new Map();

  // Faqat bazada mavjud foydalanuvchilarni hisoblash.
  const existingUsers = new Map(
    db.users.map(user => [user.id, user])
  );

  for (const certificate of db.certificates) {
    if (certificate.status !== "approved") continue;
    if (certificate.role !== role) continue;

    const user = existingUsers.get(certificate.userId);

    if (!user || user.role !== role) continue;

    const current = users.get(user.id) || {
      userId: user.id,
      fullName: user.fullName || user.username,
      username: user.username,
      role: user.role,
      className: user.className || "",
      diplomaCount: 0
    };

    // Bitta test diplomi ikki marta hisoblanmaydi.
  const certificateKey =
  ["test", "stage-test"].includes(certificate.source)
    ? certificate.uniqueKey
    : certificate.id;
    if (!current._counted) {
      current._counted = new Set();
    }

    if (current._counted.has(certificateKey)) continue;

    current._counted.add(certificateKey);
    current.diplomaCount++;

    users.set(user.id, current);
  }

  return [...users.values()]
    .map(item => {
      const { _counted, ...publicItem } = item;
      return publicItem;
    })
    .sort(
      (a, b) =>
        b.diplomaCount - a.diplomaCount ||
        a.fullName.localeCompare(b.fullName)
    )
    .map((item, index) => ({
      ...item,
      position: index + 1
    }));
}

// ADMIN UCHUN KUTILAYOTGAN DIPLOMLAR
function getPendingCertificates(db) {
  ensureCertificates(db);

  return db.certificates
    .filter(
      item =>
        item.source === "manual" &&
        item.status === "pending"
    )
    .sort(
      (a, b) =>
        new Date(a.createdAt) - new Date(b.createdAt)
    );
}


module.exports = {
  ensureCertificates,
  issueTestCertificate,
  issueStageCertificate,
  submitManualCertificate,
  reviewManualCertificate,
  getUserCertificates,
  getDiplomaRanking,
  getPendingCertificates
};


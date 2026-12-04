
const crypto = require("crypto");

function ensureCertificates(db) {
  if (!Array.isArray(db.certificates)) {
    db.certificates = [];
  }
}

function createSerial() {
  return "33M-" + crypto.randomBytes(5).toString("hex").toUpperCase();
}

function issueTestCertificate(db, user, test) {
  ensureCertificates(db);

  if (!user || !user.id || !test || !test.id) {
    throw new Error("Foydalanuvchi yoki test ma'lumoti topilmadi");
  }

  const uniqueKey = `${user.id}:${test.id}`;

  const existing = db.certificates.find(
    item => item.uniqueKey === uniqueKey
  );

  if (existing) {
    return {
      created: false,
      certificate: existing
    };
  }

  const certificate = {
    id: crypto.randomUUID(),
    serial: createSerial(),
    uniqueKey,
    userId: user.id,
    fullName: user.fullName || user.username,
    username: user.username,
    role: user.role,
    className: user.className || "",
    source: "test",
    testId: test.id,
    subject: test.subject || "",
    grade: test.grade || "",
    score: Number(test.score || 0),
    status: "approved",
    title: test.title || `${test.subject || "Fan"} testi diplomi`,
    createdAt: new Date().toISOString(),
    reviewedAt: new Date().toISOString(),
    reviewedBy: "system"
  };

  db.certificates.push(certificate);

  return {
    created: true,
    certificate
  };
}

function submitManualCertificate(db, user, data) {
  ensureCertificates(db);

  if (!user || !user.id) {
    throw new Error("Foydalanuvchi aniqlanmadi");
  }

  const title = String(data.title || "").trim();
  const fileUrl = String(data.fileUrl || "").trim();

  if (!title || !fileUrl) {
    throw new Error("Diplom nomi va fayl manzili kerak");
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
    fileUrl,
    description: String(data.description || "").trim(),
    status: "pending",
    createdAt: new Date().toISOString(),
    reviewedAt: null,
    reviewedBy: null,
    reviewNote: ""
  };

  db.certificates.push(certificate);

  return certificate;
}

function reviewManualCertificate(db, certificateId, admin, decision, note = "") {
  ensureCertificates(db);

  if (!admin || admin.role !== "admin") {
    throw new Error("Faqat admin diplomni tekshirishi mumkin");
  }

  if (!["approved", "rejected"].includes(decision)) {
    throw new Error("Noto'g'ri qaror");
  }

  const certificate = db.certificates.find(
    item => item.id === certificateId
  );

  if (!certificate) {
    throw new Error("Diplom topilmadi");
  }

  if (certificate.source !== "manual") {
    throw new Error("Test diplomini bu bo'limdan o'zgartirib bo'lmaydi");
  }

  certificate.status = decision;
  certificate.reviewedAt = new Date().toISOString();
  certificate.reviewedBy = admin.username || admin.id;
  certificate.reviewNote = String(note).trim();

  return certificate;
}

function getUserCertificates(db, userId) {
  ensureCertificates(db);

  return db.certificates
    .filter(item => item.userId === userId)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

function getDiplomaRanking(db, role = "student") {
  ensureCertificates(db);

  const users = new Map();

  for (const certificate of db.certificates) {
    if (certificate.status !== "approved") continue;
    if (certificate.role !== role) continue;

    const current = users.get(certificate.userId) || {
      userId: certificate.userId,
      fullName: certificate.fullName,
      username: certificate.username,
      role: certificate.role,
      className: certificate.className,
      diplomaCount: 0
    };

    current.diplomaCount += 1;
    users.set(certificate.userId, current);
  }

  return [...users.values()].sort(
    (a, b) =>
      b.diplomaCount - a.diplomaCount ||
      a.fullName.localeCompare(b.fullName)
  );
}

function getPendingCertificates(db) {
  ensureCertificates(db);

  return db.certificates
    .filter(item => item.source === "manual" && item.status === "pending")
    .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
}

module.exports = {
  ensureCertificates,
  issueTestCertificate,
  submitManualCertificate,
  reviewManualCertificate,
  getUserCertificates,
  getDiplomaRanking,
  getPendingCertificates
};

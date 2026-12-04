
const crypto = require("crypto");
const grade1Reading = require("./grade-1-reading");

const BANK_VERSION = "v3";
const QUESTION_COUNT = 20;
const PASS_SCORE = 80;
const TEST_DURATION = 30 * 60 * 1000;

const PRIMARY_SUBJECTS = [
  "O‘qish",
  "Ona tili",
  "Rus tili",
  "Ingliz tili",
  "Matematika",
  "Informatika",
  "Tabiiy fanlar",
  "Tarbiya"
];

const SECONDARY_SUBJECTS = [
  "Informatika",
  "Adabiyot",
  "Rus tili",
  "Ona tili",
  "Biologiya",
  "Algebra",
  "Geometriya",
  "Ingliz tili"
];

const BANK = {};

for (let grade = 1; grade <= 11; grade++) {
  BANK[grade] = {};
  const subjects = grade <= 4
    ? PRIMARY_SUBJECTS
    : SECONDARY_SUBJECTS;

  for (const subject of subjects) {
    BANK[grade][subject] = [];
  }
}

// 1-sinf O‘qish fanining 200 ta savoli
BANK[1]["O‘qish"] = grade1Reading.map((item, index) => ({
  id: `g1-reading-${index + 1}`,
  question: item.q,
  options: item.a,
  correctIndex: item.c
}));

function randomId() {
  return crypto.randomBytes(16).toString("hex");
}

function shuffle(items) {
  const result = [...items];

  for (let i = result.length - 1; i > 0; i--) {
    const j = crypto.randomInt(i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

function validateGrade(grade) {
  const value = Number(grade);

  if (!Number.isInteger(value) || value < 1 || value > 11) {
    throw new Error("Sinf 1 dan 11 gacha bo‘lishi kerak.");
  }

  return value;
}

function getSubjects(grade) {
  const value = validateGrade(grade);
  return Object.keys(BANK[value]);
}

function getBand(grade) {
  const value = validateGrade(grade);
  return value <= 4 ? "primary" : "secondary";
}

function getQuestionCount(grade, subject) {
  const value = validateGrade(grade);
  return (BANK[value][subject] || []).length;
}

function validateQuestion(question, index) {
  if (
    !question ||
    typeof question.question !== "string" ||
    !question.question.trim()
  ) {
    throw new Error(`Savol ${index + 1}: savol matni noto‘g‘ri.`);
  }

  if (
    !Array.isArray(question.options) ||
    question.options.length !== 4 ||
    question.options.some(
      option => typeof option !== "string" || !option.trim()
    )
  ) {
    throw new Error(`Savol ${index + 1}: aynan 4 ta variant kerak.`);
  }

  if (
    !Number.isInteger(question.correctIndex) ||
    question.correctIndex < 0 ||
    question.correctIndex > 3
  ) {
    throw new Error(`Savol ${index + 1}: to‘g‘ri javob noto‘g‘ri.`);
  }
}

function getTest(grade, subject) {
  const value = validateGrade(grade);
  const questions = BANK[value][subject];

  if (!questions) {
    throw new Error("Bu fan tanlangan sinf uchun mavjud emas.");
  }

  if (questions.length < QUESTION_COUNT) {
    throw new Error(
      `${value}-sinf ${subject} fanida hozircha ${questions.length} ta savol bor. Test uchun kamida 20 ta kerak.`
    );
  }

  questions.forEach(validateQuestion);

  const selected = shuffle(questions).slice(0, QUESTION_COUNT);

  return {
    id: randomId(),
    grade: value,
    subject,
    version: BANK_VERSION,
    duration: TEST_DURATION,
    questions: selected.map(question => {
      const indexes = shuffle([0, 1, 2, 3]);

      return {
        id: question.id,
        question: question.question,
        options: indexes.map(index => question.options[index]),
        correctIndex: indexes.indexOf(question.correctIndex)
      };
    })
  };
}

// Faqat brauzerga yuboriladigan savollar.
// correctIndex bu yerda hech qachon yuborilmaydi.
function publicTest(test) {
  return {
    id: test.id,
    grade: test.grade,
    subject: test.subject,
    version: test.version,
    duration: test.duration,
    questions: test.questions.map(question => ({
      id: question.id,
      question: question.question,
      options: question.options
    }))
  };
}

function createTest(grade, subject) {
  const test = getTest(grade, subject);

  return {
    test: publicTest(test),
    answerKey: Object.fromEntries(
      test.questions.map(question => [
        question.id,
        question.correctIndex
      ])
    )
  };
}

function createAttempt(userId, grade, subject) {
  const test = getTest(grade, subject);

  return {
    id: randomId(),
    userId: String(userId),
    grade: test.grade,
    subject: test.subject,
    version: test.version,
    startedAt: Date.now(),
    expiresAt: Date.now() + TEST_DURATION,
    submitted: false,
    questions: test.questions
  };
}

function publicAttempt(attempt) {
  return {
    id: attempt.id,
    grade: attempt.grade,
    subject: attempt.subject,
    startedAt: attempt.startedAt,
    expiresAt: attempt.expiresAt,
    questions: attempt.questions.map(question => ({
      id: question.id,
      question: question.question,
      options: question.options
    }))
  };
}

function checkAttempt(attempt, answers) {
  if (!attempt || !Array.isArray(attempt.questions)) {
    throw new Error("Test urinish topilmadi.");
  }

  if (attempt.submitted) {
    throw new Error("Bu test avval topshirilgan.");
  }

  if (Date.now() > attempt.expiresAt) {
    throw new Error("Test vaqti tugagan.");
  }

  if (!answers || typeof answers !== "object" || Array.isArray(answers)) {
    throw new Error("Javoblar noto‘g‘ri yuborildi.");
  }

  let correct = 0;

  for (const question of attempt.questions) {
    const answer = answers[question.id];

    if (
      Number.isInteger(answer) &&
      answer === question.correctIndex
    ) {
      correct++;
    }
  }

  const total = attempt.questions.length;
  const percent = Math.round((correct / total) * 100);
  const passed = percent >= PASS_SCORE;

  attempt.submitted = true;

  return {
    correct,
    total,
    percent,
    passed,
    grade: attempt.grade,
    subject: attempt.subject,
    version: attempt.version
  };
}

function checkTest(attempt, answers) {
  return checkAttempt(attempt, answers);
}

module.exports = {
  BANK_VERSION,
  QUESTION_COUNT,
  PASS_SCORE,
  TEST_DURATION,
  BANK,
  getBand,
  getSubjects,
  getQuestionCount,
  getTest,
  publicTest,
  createTest,
  createAttempt,
  publicAttempt,
  checkAttempt,
  checkTest
};


const crypto = require("crypto");

const SUBJECTS = ["Rus tili", "Ingliz tili"];
const GRADES = Array.from({ length: 11 }, (_, i) => i + 1);

const QUESTIONS_PER_SUBJECT = 200;
const QUESTIONS_PER_TEST = 20;
const PASS_PERCENT = 80;
const BANK_VERSION = "33maktab-v1";

const SUBJECTS_BY_GRADE = Object.fromEntries(
  GRADES.map(grade => [grade, [...SUBJECTS]])
);

// all-tests.js bazasini yuklash
function getBank() {
  try {
    const filePath = require.resolve("./all-tests");
    delete require.cache[filePath];
    return require(filePath);
  } catch (error) {
    throw new Error(
      "all-tests.js topilmadi yoki yuklanmadi: " + error.message
    );
  }
}

function validateQuestion(question) {
  return Boolean(
    question &&
    typeof question.q === "string" &&
    question.q.trim() &&
    Array.isArray(question.a) &&
    question.a.length === 4 &&
    question.a.every(
      answer => typeof answer === "string" && answer.trim()
    ) &&
    new Set(question.a.map(answer => answer.trim())).size === 4 &&
    Number.isInteger(question.c) &&
    question.c >= 0 &&
    question.c <= 3
  );
}

function shuffle(array) {
  const result = [...array];

  for (let i = result.length - 1; i > 0; i--) {
    const j = crypto.randomInt(i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

// 1–11-sinf, 2 fan, har birida 200 tadan
function validateAllTests() {
  const bank = getBank();
  const errors = [];
  let total = 0;
  let validCount = 0;

  for (const grade of GRADES) {
    const gradeBank = bank[grade];

    if (!gradeBank || typeof gradeBank !== "object") {
      errors.push(`${grade}-sinf: baza topilmadi`);
      continue;
    }

    for (const subject of SUBJECTS) {
      const questions = gradeBank[subject];

      if (!Array.isArray(questions)) {
        errors.push(`${grade}-sinf / ${subject}: fan bazasi yo‘q`);
        continue;
      }

      if (questions.length !== QUESTIONS_PER_SUBJECT) {
        errors.push(
          `${grade}-sinf / ${subject}: ${questions.length}/200 ta savol`
        );
      }

      const seen = new Set();

      questions.forEach((question, index) => {
        total++;

        if (!validateQuestion(question)) {
          errors.push(
            `${grade}-sinf / ${subject} / ${index + 1}: format xato`
          );
          return;
        }

        validCount++;

        const normalized = question.q.trim().toLocaleLowerCase();

        if (seen.has(normalized)) {
          errors.push(
            `${grade}-sinf / ${subject} / ${index + 1}: takroriy savol`
          );
        }

        seen.add(normalized);
      });
    }
  }

  return {
    valid: errors.length === 0 && total === 4400,
    total,
    validCount,
    expected: 4400,
    errors
  };
}

// Test uchun savollar tanlash
function createTest(grade, subject, count = QUESTIONS_PER_TEST) {
  const bank = getBank();
  const gradeNumber = Number(grade);

  if (!SUBJECTS_BY_GRADE[gradeNumber]) {
    throw new Error("Sinf 1 dan 11 gacha bo‘lishi kerak.");
  }

  if (!SUBJECTS.includes(subject)) {
    throw new Error("Faqat Rus tili yoki Ingliz tili tanlanadi.");
  }

  if (!Number.isInteger(count) || count < 1 || count > 200) {
    throw new Error("Savollar soni 1 dan 200 gacha bo‘lishi kerak.");
  }

  const questions = bank[gradeNumber]?.[subject];

  if (!Array.isArray(questions) || questions.length !== 200) {
    throw new Error(
      `${gradeNumber}-sinf ${subject} fanida 200 ta savol bo‘lishi kerak.`
    );
  }

  if (!questions.every(validateQuestion)) {
    throw new Error("Test bazasida noto‘g‘ri savol bor.");
  }

  const selected = shuffle(
    questions.map((question, index) => ({ question, index }))
  ).slice(0, count);

  const answerKey = {};

  const publicQuestions = selected.map(
    ({ question, index }, position) => {
      const id = `q${position + 1}_${index}`;

      const options = shuffle(
        question.a.map((value, originalIndex) => ({
          value,
          correct: originalIndex === question.c
        }))
      );

      answerKey[id] = options.findIndex(option => option.correct);

      return {
        id,
        q: question.q,
        a: options.map(option => option.value)
      };
    }
  );

  return {
    id: crypto.randomUUID(),
    grade: gradeNumber,
    subject,
    total: count,
    questions: publicQuestions,
    answerKey,
    createdAt: Date.now()
  };
}

// server.js uchun urinish yaratish
function createAttempt(user, grade, subject) {
  const test = createTest(grade, subject, QUESTIONS_PER_TEST);

  return {
    id: crypto.randomUUID(),
    testId: `${BANK_VERSION}-grade-${Number(grade)}-${subject}`,
    userId: user.id,
    title: `${grade}-sinf — ${subject}`,
    grade: Number(grade),
    subject,
    total: test.total,
    questions: test.questions,
    answerKey: test.answerKey,
    createdAt: Date.now(),
    submitted: false
  };
}

// O‘quvchiga faqat savollarni yuborish
function publicAttempt(attempt) {
  return {
    id: attempt.id,
    title: attempt.title,
    grade: attempt.grade,
    subject: attempt.subject,
    total: attempt.total,
    questions: attempt.questions,
    createdAt: attempt.createdAt
  };
}

// Javoblarni serverda tekshirish
function checkTest(test, answers) {
  if (
    !test ||
    !test.answerKey ||
    !answers ||
    typeof answers !== "object" ||
    Array.isArray(answers)
  ) {
    throw new Error("Test yoki javoblar noto‘g‘ri.");
  }

  const questionIds = Object.keys(test.answerKey);

  if (!questionIds.length) {
    throw new Error("Testda savollar yo‘q.");
  }

  const allowed = new Set(questionIds);

  for (const key of Object.keys(answers)) {
    if (!allowed.has(key)) {
      throw new Error("Noma’lum savol javobi yuborildi.");
    }
  }

  let correct = 0;

  for (const id of questionIds) {
    const selected = answers[id];

    if (
      Number.isInteger(selected) &&
      selected === test.answerKey[id]
    ) {
      correct++;
    }
  }

  const total = questionIds.length;
  const percent = Math.round((correct / total) * 100);

  return {
    correct,
    incorrect: total - correct,
    total,
    percent,
    passed: percent >= PASS_PERCENT,
    diplomaEligible: percent >= PASS_PERCENT
  };
}

// server.js uchun natijani moslashtirish
function checkAttempt(attempt, answers) {
  const result = checkTest(attempt, answers);

  return {
    correct: result.correct,
    incorrect: result.incorrect,
    total: result.total,
    score: result.percent,
    passed: result.passed,
    diplomaEligible: result.diplomaEligible
  };
}

module.exports = {
  SUBJECTS,
  GRADES,
  SUBJECTS_BY_GRADE,
  QUESTIONS_PER_SUBJECT,
  QUESTIONS_PER_TEST,
  PASS_PERCENT,
  validateQuestion,
  validateAllTests,
  createTest,
  checkTest,
  createAttempt,
  publicAttempt,
  checkAttempt
};


const crypto = require("crypto");

const SUBJECTS = ["Rus tili", "Ingliz tili"];
const GRADES = Array.from({ length: 11 }, (_, i) => i + 1);

const QUESTIONS_PER_SUBJECT = 200;
const QUESTIONS_PER_TEST = 20;
const PASS_PERCENT = 80;
const EXPECTED_TOTAL = 4400;

const SUBJECTS_BY_GRADE = Object.fromEntries(
  GRADES.map(grade => [grade, [...SUBJECTS]])
);

// Test bazasini yuklash
function getBank() {
  try {
    const filePath = require.resolve("./all-tests");
    delete require.cache[filePath];

    const bank = require(filePath);

    if (!bank || typeof bank !== "object") {
      throw new Error("Test bazasi noto‘g‘ri formatda.");
    }

    return bank;
  } catch (error) {
    throw new Error(
      "all-tests.js topilmadi yoki yuklanmadi: " + error.message
    );
  }
}

// Savol formatini tekshirish
function validateQuestion(question) {
  return Boolean(
    question &&
    typeof question.q === "string" &&
    question.q.trim().length > 0 &&
    Array.isArray(question.a) &&
    question.a.length === 4 &&
    question.a.every(
      answer =>
        typeof answer === "string" &&
        answer.trim().length > 0
    ) &&
    new Set(
      question.a.map(answer => answer.trim().toLowerCase())
    ).size === 4 &&
    Number.isInteger(question.c) &&
    question.c >= 0 &&
    question.c <= 3
  );
}

// Tasodifiy aralashtirish
function shuffle(array) {
  const result = [...array];

  for (let i = result.length - 1; i > 0; i--) {
    const j = crypto.randomInt(i + 1);

    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

// Barcha 4400 ta savolni tekshirish
function validateAllTests() {
  const bank = getBank();

  const errors = [];
  let total = 0;
  let validCount = 0;

  for (const grade of GRADES) {
    const gradeBank = bank[grade];

    if (!gradeBank || typeof gradeBank !== "object") {
      errors.push(`${grade}-sinf: test bazasi topilmadi`);
      continue;
    }

    for (const subject of SUBJECTS) {
      const questions = gradeBank[subject];

      if (!Array.isArray(questions)) {
        errors.push(
          `${grade}-sinf / ${subject}: fan bazasi topilmadi`
        );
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
            `${grade}-sinf / ${subject} / ${index + 1}: noto‘g‘ri format`
          );
          return;
        }

        validCount++;

        const normalized = question.q
          .trim()
          .toLocaleLowerCase();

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
    valid: errors.length === 0 && total === EXPECTED_TOTAL,
    total,
    validCount,
    expected: EXPECTED_TOTAL,
    errors
  };
}

// Yangi test yaratish
function createTest(
  grade,
  subject,
  count = QUESTIONS_PER_TEST
) {
  const bank = getBank();
  const gradeNumber = Number(grade);

  if (!SUBJECTS_BY_GRADE[gradeNumber]) {
    throw new Error("Sinf 1 dan 11 gacha bo‘lishi kerak.");
  }

  if (!SUBJECTS.includes(subject)) {
    throw new Error("Fan noto‘g‘ri.");
  }

  if (
    !Number.isInteger(count) ||
    count < 1 ||
    count > QUESTIONS_PER_SUBJECT
  ) {
    throw new Error("Savollar soni 1 dan 200 gacha bo‘lishi kerak.");
  }

  const questions = bank[gradeNumber]?.[subject];

  if (
    !Array.isArray(questions) ||
    questions.length !== QUESTIONS_PER_SUBJECT
  ) {
    throw new Error(
      `${gradeNumber}-sinf ${subject} fanida 200 ta savol bo‘lishi kerak.`
    );
  }

  if (!questions.every(validateQuestion)) {
    throw new Error("Test bazasida xato savollar mavjud.");
  }

  const selected = shuffle(
    questions.map((question, index) => ({
      question,
      index
    }))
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

      answerKey[id] = options.findIndex(
        option => option.correct
      );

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

    // MUHIM: answerKey faqat serverda saqlanadi.
    answerKey,

    createdAt: Date.now()
  };
}

// Brauzerga yuborish uchun xavfsiz test nusxasi
function getPublicTest(test) {
  if (!test) {
    throw new Error("Test topilmadi.");
  }

  return {
    id: test.id,
    grade: test.grade,
    subject: test.subject,
    total: test.total,
    questions: test.questions,
    createdAt: test.createdAt
  };
}

// Test javoblarini tekshirish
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
    throw new Error("Testda savollar mavjud emas.");
  }

  const allowed = new Set(questionIds);

  for (const key of Object.keys(answers)) {
    if (!allowed.has(key)) {
      throw new Error("Noma'lum savol javobi yuborildi.");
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
  const passed = percent >= PASS_PERCENT;

  return {
    correct,
    incorrect: total - correct,
    total,
    percent,
    passed,
    diplomaEligible: passed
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
  getPublicTest,
  checkTest
};

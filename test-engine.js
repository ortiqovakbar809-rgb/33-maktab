const crypto = require("crypto");

const SUBJECTS = ["Rus tili", "Ingliz tili"];
const QUESTIONS_PER_SUBJECT = 100;
const QUESTIONS_PER_SEGMENT = 20;
const SEGMENTS_PER_STAGE = 10;
const QUESTIONS_PER_STAGE = 200;
const PASS_PERCENT = 80;
const BANK_VERSION = "33maktab-stages-v2";

const STAGE_3_EXTRA_PAIRS = {
  "Rus tili": [
    ["atrof-muhit", "окружающая среда"],
    ["mas’uliyat", "ответственность"],
    ["yutuq", "достижение"],
    ["imkoniyat", "возможность"],
    ["dalil", "доказательство"],
    ["tadqiqot", "исследование"],
    ["rivojlanish", "развитие"],
    ["jamiyat", "общество"],
    ["hukumat", "правительство"],
    ["ta’lim", "образование"],
    ["sog‘liq", "здоровье"],
    ["iqlim", "климат"],
    ["ifloslanish", "загрязнение"],
    ["qayta tiklanuvchi energiya", "возобновляемая энергия"],
    ["qaror", "решение"],
    ["takomillashuv", "совершенствование"]
  ],
  "Ingliz tili": [
    ["atrof-muhit", "environment"],
    ["mas’uliyat", "responsibility"],
    ["yutuq", "achievement"],
    ["imkoniyat", "opportunity"],
    ["dalil", "evidence"],
    ["tadqiqot", "research"],
    ["rivojlanish", "development"],
    ["jamiyat", "society"],
    ["hukumat", "government"],
    ["ta’lim", "education"],
    ["sog‘liq", "health"],
    ["iqlim", "climate"],
    ["ifloslanish", "pollution"],
    ["qayta tiklanuvchi energiya", "renewable energy"],
    ["qaror", "decision"],
    ["takomillashuv", "improvement"]
  ]
};

const STAGES = [
  { id: "stage-1", title: "1–4-sinflar", gradeRange: "1–4", grades: [1, 2, 3, 4], order: 1 },
  { id: "stage-2", title: "5–8-sinflar", gradeRange: "5–8", grades: [5, 6, 7, 8], order: 2 },
  { id: "stage-3", title: "9–11-sinflar", gradeRange: "9–11", grades: [9, 10, 11], order: 3 }
];

function getBank() {
  try {
    const filePath = require.resolve("./all-tests");
    delete require.cache[filePath];
    return require(filePath);
  } catch (error) {
    throw new Error("all-tests.js topilmadi yoki yuklanmadi: " + error.message);
  }
}

function shuffle(array) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = crypto.randomInt(i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function normalize(value) {
  return String(value || "").trim().toLocaleLowerCase("uz-UZ");
}

function extractPairs(grade, subject, bank) {
  const questions = bank?.[grade]?.[subject];
  if (!Array.isArray(questions) || questions.length < 4) {
    throw new Error(`${grade}-sinf ${subject} savollari topilmadi.`);
  }

  const pairs = [];
  for (let i = 0; i + 2 < questions.length; i += 4) {
    const targetQuestion = questions[i];
    const nativeQuestion = questions[i + 2];
    const target = targetQuestion?.a?.[targetQuestion?.c];
    const uzbek = nativeQuestion?.a?.[nativeQuestion?.c];

    if (typeof target === "string" && target.trim() &&
        typeof uzbek === "string" && uzbek.trim()) {
      pairs.push({ uzbek: uzbek.trim(), target: target.trim(), grade });
    }
  }
  return pairs;
}

function interleave(lists) {
  const result = [];
  const max = Math.max(...lists.map(list => list.length));
  for (let i = 0; i < max; i++) {
    for (const list of lists) if (list[i]) result.push(list[i]);
  }
  return result;
}

function buildPairsForStage(stage, subject) {
  const bank = getBank();
  const byGrade = stage.grades.map(grade => extractPairs(grade, subject, bank));
  const extraPairs = stage.id === "stage-3"
    ? STAGE_3_EXTRA_PAIRS[subject].map(([uzbek, target]) => ({ uzbek, target, grade: 11 }))
    : [];
  const candidates = [...interleave(byGrade), ...extraPairs];
  const selected = [];
  const seen = new Set();

  for (const pair of candidates) {
    const key = `${normalize(pair.uzbek)}|${normalize(pair.target)}`;
    if (seen.has(key)) continue;
    seen.add(key);
    selected.push(pair);
    if (selected.length === QUESTIONS_PER_SUBJECT) break;
  }

  // Ayrim yuqori sinf banklarida 100 tadan kam noyob so‘z jufti bor.
  // Yetishmagan savollar qarama-qarshi tarjima yo‘nalishida tuziladi.
  if (selected.length < QUESTIONS_PER_SUBJECT) {
    const extras = candidates.filter(pair => !selected.includes(pair));
    for (const pair of extras) {
      selected.push({ ...pair, reverseVariant: true, promptVariant: 1 });
      if (selected.length === QUESTIONS_PER_SUBJECT) break;
    }
  }

  if (selected.length !== QUESTIONS_PER_SUBJECT) {
    throw new Error(`${stage.title} / ${subject}: 100 ta savol tayyorlab bo‘lmadi.`);
  }

  return selected;
}

function makeQuestion(pair, subject, index, pool) {
  const reverse = Boolean(pair.reverseVariant) || index % 2 === 1;
  const correct = reverse ? pair.uzbek : pair.target;
  const source = reverse ? pair.target : pair.uzbek;
  const distractorPool = pool
    .map(item => reverse ? item.uzbek : item.target)
    .filter(value => normalize(value) !== normalize(correct));
  const distractors = [];
  for (const option of shuffle([...new Set(distractorPool)])) {
    if (!distractors.some(value => normalize(value) === normalize(option))) {
      distractors.push(option);
    }
    if (distractors.length === 3) break;
  }
  if (distractors.length !== 3) throw new Error("Javob variantlari yetarli emas.");

  const language = subject === "Rus tili" ? "rus" : "ingliz";
  const forwardPrompts = [
    `“${source}” so‘zining ${language} tilidagi tarjimasini belgilang.`,
    `${language} tilida “${source}” qanday aytiladi?`,
    `“${source}” so‘ziga mos ${language}cha variantni tanlang.`,
    `To‘g‘ri tarjimani toping: “${source}” — ?`
  ];
  const reversePrompts = [
    `“${source}” so‘zining o‘zbekcha ma’nosini toping.`,
    `“${source}” so‘zi o‘zbek tilida nimani anglatadi?`,
    `“${source}” uchun mos o‘zbekcha tarjimani belgilang.`,
    `Ma’nosini aniqlang: “${source}” — ?`
  ];
  const variants = reverse ? reversePrompts : forwardPrompts;
  const prompt = variants[Number(pair.promptVariant || 0) % variants.length];
  const options = shuffle([correct, ...distractors]);
  return {
    id: crypto.randomUUID(),
    subject,
    q: prompt,
    a: options,
    correctIndex: options.findIndex(value => normalize(value) === normalize(correct))
  };
}

function buildStageQuestions(stage) {
  const pools = {};
  for (const subject of SUBJECTS) {
    pools[subject] = buildPairsForStage(stage, subject);
  }
  const questions = [];
  for (const subject of SUBJECTS) {
    pools[subject].forEach((pair, index) => {
      questions.push(makeQuestion(pair, subject, index, pools[subject]));
    });
  }
  return questions;
}

function publicSegment(attempt) {
  if (!attempt || attempt.completed) return null;
  const questions = attempt.segments[attempt.segmentIndex] || [];
  return {
    id: attempt.id,
    stageId: attempt.stageId,
    title: attempt.title,
    gradeRange: attempt.gradeRange,
    segmentNumber: attempt.segmentIndex + 1,
    segmentTotal: SEGMENTS_PER_STAGE,
    totalStageQuestions: QUESTIONS_PER_STAGE,
    answeredBefore: attempt.segmentIndex * QUESTIONS_PER_SEGMENT,
    progressPercent: Math.round((attempt.segmentIndex / SEGMENTS_PER_STAGE) * 100),
    questions: questions.map(({ id, subject, q, a }) => ({ id, subject, q, a }))
  };
}

function getStageCatalog(db, userId) {
  db.stageAttempts ||= [];
  return STAGES.map(stage => {
    const attempts = db.stageAttempts
      .filter(item => item.userId === userId && item.stageId === stage.id)
      .sort((a, b) => Number(b.createdAt) - Number(a.createdAt));
    const latest = attempts[0] || null;
const previous = stage.order === 1
  ? true
  : db.stageAttempts.some(item =>
      item.userId === userId &&
      item.stageId === STAGES[stage.order - 2].id &&
      item.completed === true &&
      item.passed === true
    );    const active = attempts.find(item => !item.completed) || null;
    return {
      id: stage.id,
      title: stage.title,
      gradeRange: stage.gradeRange,
      order: stage.order,
      unlocked: previous,
      inProgress: Boolean(active),
      completed: Boolean(latest?.completed),
      passed: Boolean(latest?.passed),
      score: latest?.result?.score ?? null,
      segmentNumber: active ? active.segmentIndex + 1 : null,
      canRetry: Boolean(latest?.completed && !latest?.passed)
    };
  });
}

function createStageAttempt(db, user, stageId) {
  const stage = STAGES.find(item => item.id === stageId);
  if (!stage) throw new Error("Test bosqichi topilmadi.");
  db.stageAttempts ||= [];

  const catalog = getStageCatalog(db, user.id);
  const stageInfo = catalog.find(item => item.id === stageId);
  if (!stageInfo.unlocked) throw new Error("Avval oldingi bosqichni to‘liq yakunlang.");
  if (stageInfo.passed) throw new Error("Bu bosqichdan muvaffaqiyatli o‘tgansiz.");

  const active = db.stageAttempts.find(item =>
    item.userId === user.id && item.stageId === stageId && !item.completed
  );
  if (active) return active;

  const builtQuestions = buildStageQuestions(stage);
  const bySubject = {};
  for (const subject of SUBJECTS) {
    bySubject[subject] = shuffle(builtQuestions.filter(q => q.subject === subject));
  }

  const segments = [];
  for (let i = 0; i < 10; i++) {
    segments.push(shuffle([
      ...bySubject["Rus tili"].slice(i * 10, i * 10 + 10),
      ...bySubject["Ingliz tili"].slice(i * 10, i * 10 + 10)
    ]));
  }

  const answerKey = {};
  for (const segment of segments) {
    for (const question of segment) answerKey[question.id] = question.correctIndex;
  }

  const attempt = {
    id: crypto.randomUUID(),
    testId: `${BANK_VERSION}:${stage.id}`,
    userId: user.id,
    stageId: stage.id,
    title: `${stage.title} bosqichi`,
    gradeRange: stage.gradeRange,
    segments,
    answerKey,
    segmentIndex: 0,
    segmentResults: [],
    completed: false,
    passed: false,
    createdAt: Date.now()
  };
  db.stageAttempts.push(attempt);
  return attempt;
}

function submitStageSegment(attempt, segmentIndex, answers) {
  if (!attempt || attempt.completed) throw new Error("Bu bosqich allaqachon yakunlangan.");
  if (Number(segmentIndex) !== attempt.segmentIndex + 1) {
    throw new Error("Bu qism avval yuborilgan yoki tartib noto‘g‘ri. Sahifani yangilang.");
  }
  if (!answers || typeof answers !== "object" || Array.isArray(answers)) {
    throw new Error("Javoblar formati noto‘g‘ri.");
  }

  const questions = attempt.segments[attempt.segmentIndex] || [];
  const expectedIds = new Set(questions.map(question => question.id));
  const answerIds = Object.keys(answers);
  if (answerIds.length !== questions.length || answerIds.some(id => !expectedIds.has(id))) {
    throw new Error("Joriy qismdagi barcha 20 ta savolga javob bering.");
  }

  let correct = 0;
  for (const question of questions) {
    const value = answers[question.id];
    if (!Number.isInteger(value) || value < 0 || value > 3) {
      throw new Error("Javob variantlaridan birini tanlang.");
    }
    if (value === attempt.answerKey[question.id]) correct++;
  }

  const result = {
    segmentNumber: attempt.segmentIndex + 1,
    correct,
    incorrect: questions.length - correct,
    total: questions.length,
    score: Math.round((correct / questions.length) * 100),
    submittedAt: new Date().toISOString()
  };
  attempt.segmentResults.push(result);
  attempt.segmentIndex++;

  if (attempt.segmentIndex < SEGMENTS_PER_STAGE) {
    return { finished: false, segmentResult: result, attempt: publicSegment(attempt) };
  }

  const totalCorrect = attempt.segmentResults.reduce((sum, item) => sum + item.correct, 0);
  const total = attempt.segmentResults.reduce((sum, item) => sum + item.total, 0);
  const score = Number(((totalCorrect / total) * 100).toFixed(1));
  const finalResult = {
    correct: totalCorrect,
    incorrect: total - totalCorrect,
    total,
    score,
    passed: total > 0 && (totalCorrect * 100) >= (total * PASS_PERCENT),
    passScore: PASS_PERCENT,
    segmentResults: attempt.segmentResults
  };
  attempt.completed = true;
  attempt.passed = finalResult.passed;
  attempt.completedAt = new Date().toISOString();
  attempt.result = finalResult;
  return { finished: true, result: finalResult };
}

module.exports = {
  SUBJECTS,
  QUESTIONS_PER_SUBJECT,
  QUESTIONS_PER_SEGMENT,
  SEGMENTS_PER_STAGE,
  QUESTIONS_PER_STAGE,
  PASS_PERCENT,
  BANK_VERSION,
  STAGES,

  getStageCatalog,
  createStageAttempt,
  publicSegment,
  submitStageSegment,
  buildStageQuestions
};

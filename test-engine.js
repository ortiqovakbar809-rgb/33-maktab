
const crypto = require("crypto");

const BANK_VERSION = "v1";

const BANK = {
  primary: {
    "Algebra": [
      { q: "x + 3 = 8. x nechaga teng?", a: ["3", "5", "8", "11"], c: 1 },
      { q: "a = 4 bo‘lsa, a + 6 nechaga teng?", a: ["8", "9", "10", "12"], c: 2 }
    ],
    "Geometriya": [
      { q: "Uchburchakning nechta tomoni bor?", a: ["2", "3", "4", "5"], c: 1 },
      { q: "Kvadratning nechta burchagi bor?", a: ["2", "3", "4", "5"], c: 2 }
    ],
    "Ona tili": [
      { q: "Qaysi so‘z ot turkumiga kiradi?", a: ["Yugurdi", "Kitob", "Chiroyli", "Tez"], c: 1 },
      { q: "Gapning oxiriga darak gapda qaysi tinish belgisi qo‘yiladi?", a: ["Nuqta", "Vergul", "Ikki nuqta", "So‘roq"], c: 0 }
    ],
    "Adabiyot": [
      { q: "She’r yozadigan ijodkor kim?", a: ["Shoir", "Rassom", "Muhandis", "Shifokor"], c: 0 },
      { q: "Ertaklarda ko‘pincha nima tasvirlanadi?", a: ["Faqat formulalar", "Xayoliy va ibratli voqealar", "Faqat xaritalar", "Faqat sport"], c: 1 }
    ],
    "Biologiya": [
      { q: "O‘simlik o‘sishi uchun nimalar kerak?", a: ["Suv va yorug‘lik", "Faqat tosh", "Faqat qum", "Faqat qorong‘ilik"], c: 0 },
      { q: "Inson nafas olish uchun qaysi gazdan foydalanadi?", a: ["Azot", "Kislorod", "Geliy", "Vodorod"], c: 1 }
    ],
    "Iqtisodiyot": [
      { q: "Pul nima uchun ishlatiladi?", a: ["Tovar va xizmatlarni ayirboshlash uchun", "Faqat bezak uchun", "Faqat o‘yin uchun", "Faqat yozish uchun"], c: 0 },
      { q: "Tejash nimani anglatadi?", a: ["Pulni reja bilan ishlatish", "Barcha pulni sarflash", "Pulni yo‘qotish", "Keraksiz xarid qilish"], c: 0 }
    ],
    "Geografiya": [
      { q: "Yerning modeli nima deb ataladi?", a: ["Globus", "Kompas", "Termometr", "Soat"], c: 0 },
      { q: "Quyosh qaysi tomondan chiqadi?", a: ["G‘arb", "Shimol", "Sharq", "Janub"], c: 2 }
    ],
    "Chizmachilik": [
      { q: "Chizmachilikda to‘g‘ri chiziq chizish uchun qaysi asbob ishlatiladi?", a: ["Chizg‘ich", "Qoshiq", "Termometr", "Kompas"], c: 0 },
      { q: "Chizmada o‘lchamlar nimani bildiradi?", a: ["Buyumning kattaligini", "Rangini", "Hidini", "Ovozini"], c: 0 }
    ],
    "Rasm": [
      { q: "Qizil va sariq rang aralashsa qanday rang hosil bo‘ladi?", a: ["Yashil", "To‘q sariq", "Ko‘k", "Binafsha"], c: 1 },
      { q: "Rasm chizishda qaysi asbobdan foydalaniladi?", a: ["Mo‘yqalam", "Bolg‘a", "Kalit", "Qaychi"], c: 0 }
    ],
    "Ingliz tili": [
      { q: "'Book' so‘zining tarjimasi qaysi?", a: ["Daftar", "Kitob", "Qalam", "Stol"], c: 1 },
      { q: "'Good morning' nimani anglatadi?", a: ["Xayrli tong", "Xayrli tun", "Rahmat", "Xayr"], c: 0 }
    ],
    "Rus tili": [
      { q: "'Книга' so‘zining tarjimasi qaysi?", a: ["Qalam", "Kitob", "Daftar", "Maktab"], c: 1 },
      { q: "'Здравствуйте' qanday salomlashish?", a: ["Xayr", "Rahmat", "Assalomu alaykum", "Iltimos"], c: 2 }
    ],
    "Matematika": [
      { q: "25 + 17 nechaga teng?", a: ["32", "40", "42", "45"], c: 2 },
      { q: "6 × 7 nechaga teng?", a: ["36", "40", "42", "48"], c: 2 }
    ]
  },

  secondary: {
    "Algebra": [
      { q: "2x + 6 = 16 tenglamada x ni toping.", a: ["4", "5", "6", "8"], c: 1 },
      { q: "(a + b)² formulasi qaysi?", a: ["a² + b²", "a² + 2ab + b²", "a² - b²", "2a + 2b"], c: 1 }
    ],
    "Geometriya": [
      { q: "Uchburchak ichki burchaklari yig‘indisi necha gradus?", a: ["90°", "180°", "270°", "360°"], c: 1 },
      { q: "Radiusi 3 bo‘lgan aylananing diametri qancha?", a: ["3", "6", "9", "12"], c: 1 }
    ],
    "Ona tili": [
      { q: "Qaysi qatorda sifat berilgan?", a: ["Kitob", "Yugurmoq", "Go‘zal", "Besh"], c: 2 },
      { q: "Uyushiq bo‘laklar orasida ko‘pincha qaysi belgi ishlatiladi?", a: ["Vergul", "Qavs", "Tire har doim", "Nuqtali vergul har doim"], c: 0 }
    ],
    "Adabiyot": [
      { q: "G‘azal qaysi adabiy janrga mansub?", a: ["Lirik janr", "Dramatik janr", "Ilmiy maqola", "Xabar"], c: 0 },
      { q: "Badiiy asarda qahramon xarakterini ochishga nima yordam beradi?", a: ["Xatti-harakat va nutq", "Faqat sahifa raqami", "Faqat muqova", "Faqat shrift"], c: 0 }
    ],
    "Biologiya": [
      { q: "Fotosintez jarayoni asosan qaysi organoidda kechadi?", a: ["Mitoxondriya", "Xloroplast", "Ribosoma", "Yadro"], c: 1 },
      { q: "Irsiy axborotning asosiy tashuvchisi nima?", a: ["DNK", "Suv", "Kraxmal", "Yog‘"], c: 0 }
    ],
    "Iqtisodiyot": [
      { q: "Talab qonuniga ko‘ra, boshqa shartlar teng bo‘lsa, narx oshganda talab odatda qanday o‘zgaradi?", a: ["Oshadi", "Kamayadi", "O‘zgarmaydi", "Yo‘qoladi"], c: 1 },
      { q: "Budjet nima?", a: ["Daromad va xarajatlar rejasi", "Faqat qarz", "Faqat soliq", "Faqat mahsulot"], c: 0 }
    ],
    "Geografiya": [
      { q: "Atmosferaning ob-havo hodisalari yuz beradigan quyi qatlami qaysi?", a: ["Stratosfera", "Troposfera", "Mezosfera", "Termosfera"], c: 1 },
      { q: "Dunyoning eng katta okeani qaysi?", a: ["Atlantika", "Hind", "Tinch", "Shimoliy Muz"], c: 2 }
    ],
    "Chizmachilik": [
      { q: "Ortogonal proyeksiyalashda buyum tasviri qanday olinadi?", a: ["O‘zaro perpendikulyar tekisliklarda", "Faqat egri chiziqlarda", "Faqat rang bilan", "Faqat soyada"], c: 0 },
      { q: "Masshtab 1:2 nimani anglatadi?", a: ["Tasvir ikki baravar katta", "Tasvir ikki baravar kichik", "Haqiqiy o‘lcham", "Tasvir to‘rt baravar katta"], c: 1 }
    ],
    "Rasm": [
      { q: "Ranglar doirasida komplementar ranglar qanday joylashadi?", a: ["Yonma-yon", "Bir-biriga qarama-qarshi", "Faqat oq rangda", "Faqat qora rangda"], c: 1 },
      { q: "Perspektiva tasvirda nimani ifodalaydi?", a: ["Fazoviy chuqurlikni", "Faqat rang nomini", "Qog‘oz turini", "Chiziq qalinligini"], c: 0 }
    ],
    "Ingliz tili": [
      { q: "Choose the correct form: 'She ___ to school every day.'", a: ["go", "goes", "going", "gone"], c: 1 },
      { q: "What is the past form of 'write'?", a: ["Writed", "Written", "Wrote", "Writing"], c: 2 }
    ],
    "Rus tili": [
      { q: "Какое слово является глаголом?", a: ["Красивый", "Бежать", "Книга", "Быстро"], c: 1 },
      { q: "Выберите правильное окончание: 'Я читаю интересн... книгу'.", a: ["-ый", "-ая", "-ую", "-ое"], c: 2 }
    ],
    "Matematika": [
      { q: "240 sonining 15 foizi qancha?", a: ["24", "30", "36", "40"], c: 2 },
      { q: "5, 8, 11, 14 ketma-ketlikning keyingi hadi qaysi?", a: ["15", "16", "17", "18"], c: 2 }
    ]
  }
};

function getBand(grade) {
  return grade >= 1 && grade <= 4 ? "primary" : "secondary";
}

function getTest(grade, subject) {
  const band = getBand(grade);
  const questions = BANK[band]?.[subject];

  if (!questions || !questions.length) {
    throw new Error("Bu fan uchun test topilmadi");
  }

  return {
    id: `grade-${grade}-${subject}-${BANK_VERSION}`,
    title: `${grade}-sinf — ${subject}`,
    grade,
    subject,
    version: BANK_VERSION,
    questions: questions.map((item, index) => ({
      id: `${subject}-${band}-${index + 1}`,
      text: item.q,
      options: item.a,
      correctIndex: item.c
    }))
  };
}

function createAttempt(user, grade, subject) {
  const test = getTest(grade, subject);

  return {
    id: crypto.randomUUID(),
    userId: user.id,
    testId: test.id,
    title: test.title,
    grade,
    subject,
    questions: test.questions,
    createdAt: Date.now(),
    submitted: false
  };
}

function publicAttempt(attempt) {
  return {
    attemptId: attempt.id,
    testId: attempt.testId,
    title: attempt.title,
    grade: attempt.grade,
    subject: attempt.subject,
    questions: attempt.questions.map(question => ({
      id: question.id,
      text: question.text,
      options: question.options
    }))
  };
}

function checkAttempt(attempt, answers) {
  if (!Array.isArray(answers)) {
    throw new Error("Javoblar noto‘g‘ri yuborildi");
  }

  const answerMap = new Map();

  for (const answer of answers) {
    if (
      answer &&
      typeof answer.questionId === "string" &&
      Number.isInteger(Number(answer.answerIndex))
    ) {
      answerMap.set(answer.questionId, Number(answer.answerIndex));
    }
  }

  let correct = 0;

  for (const question of attempt.questions) {
    if (answerMap.get(question.id) === question.correctIndex) {
      correct++;
    }
  }

  const total = attempt.questions.length;
  const score = total ? Math.round((correct / total) * 100) : 0;

  return {
    correct,
    total,
    score,
    passed: score >= 80
  };
}

module.exports = {
  BANK_VERSION,
  BANK,
  getTest,
  createAttempt,
  publicAttempt,
  checkAttempt
};

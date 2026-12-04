
const crypto = require("crypto");
const grade1Reading = require("./grade-1-reading");

const BANK_VERSION = "v2";
const QUESTION_COUNT = 20;
const PASS_SCORE = 80;
const TEST_DURATION = 30 * 60 * 1000;

const BANK = {
  primary: {
    "Algebra": [
      { q: "x + 3 = 8. x nechaga teng?", a: ["3", "5", "8", "11"], c: 1 },
      { q: "a = 4 bo‘lsa, a + 6 nechaga teng?", a: ["8", "9", "10", "12"], c: 2 },
      { q: "12 - 5 nechaga teng?", a: ["5", "6", "7", "8"], c: 2 },
      { q: "3 × 4 nechaga teng?", a: ["7", "10", "12", "14"], c: 2 },
      { q: "20 : 4 nechaga teng?", a: ["4", "5", "6", "8"], c: 1 }
    ],

    "Geometriya": [
      { q: "Uchburchakning nechta tomoni bor?", a: ["2", "3", "4", "5"], c: 1 },
      { q: "Kvadratning nechta burchagi bor?", a: ["2", "3", "4", "5"], c: 2 },
      { q: "To‘g‘ri to‘rtburchakning qarama-qarshi tomonlari qanday?", a: ["Teng", "Har xil", "Egri", "Yo‘q"], c: 0 },
      { q: "Aylananing markazidan chetigacha bo‘lgan masofa nima?", a: ["Diametr", "Radius", "Perimetr", "Burchak"], c: 1 },
      { q: "Kubning nechta yog‘i bor?", a: ["4", "5", "6", "8"], c: 2 }
    ],

    "Ona tili": [
      { q: "Qaysi so‘z ot turkumiga kiradi?", a: ["Yugurdi", "Kitob", "Chiroyli", "Tez"], c: 1 },
      { q: "Darak gap oxiriga qaysi belgi qo‘yiladi?", a: ["Nuqta", "Vergul", "Ikki nuqta", "So‘roq"], c: 0 },
      { q: "Qaysi so‘z fe’l hisoblanadi?", a: ["Olma", "Yugurdi", "Chiroyli", "Besh"], c: 1 },
      { q: "O‘zbek tilida nechta unli harf bor?", a: ["4", "5", "6", "7"], c: 2 },
      { q: "So‘roq gap oxiriga qaysi belgi qo‘yiladi?", a: ["Nuqta", "Vergul", "So‘roq belgisi", "Tire"], c: 2 }
    ],

    "Adabiyot": [
      { q: "She’r yozadigan ijodkor kim?", a: ["Shoir", "Rassom", "Muhandis", "Shifokor"], c: 0 },
      { q: "Ertaklarda ko‘pincha nima tasvirlanadi?", a: ["Formulalar", "Xayoliy va ibratli voqealar", "Xaritalar", "Sport"], c: 1 },
      { q: "Maqol qanday mazmunni ifodalaydi?", a: ["Hayotiy hikmat", "Faqat raqamlar", "Faqat yangilik", "Faqat qo‘shiq"], c: 0 },
      { q: "Alisher Navoiy kim bo‘lgan?", a: ["Shoir va mutafakkir", "Sportchi", "Astronavt", "Me’mor"], c: 0 },
      { q: "Hikoya qanday asar turiga kiradi?", a: ["Nasriy", "Musiqiy", "Ilmiy formula", "Chizma"], c: 0 }
    ],

    "Biologiya": [
      { q: "O‘simlik o‘sishi uchun nimalar kerak?", a: ["Suv va yorug‘lik", "Faqat tosh", "Faqat qum", "Qorong‘ilik"], c: 0 },
      { q: "Inson nafas olish uchun qaysi gazdan foydalanadi?", a: ["Azot", "Kislorod", "Geliy", "Vodorod"], c: 1 },
      { q: "O‘simlikning suv shimadigan qismi qaysi?", a: ["Gul", "Ildiz", "Meva", "Barg"], c: 1 },
      { q: "Inson tanasida qonni qaysi a’zo haydaydi?", a: ["O‘pka", "Yurak", "Oshqozon", "Jigar"], c: 1 },
      { q: "Qaysi hayvon sutemizuvchi hisoblanadi?", a: ["Baliq", "Baqa", "Mushuk", "Ilon"], c: 2 }
    ],

    "Iqtisodiyot": [
      { q: "Pul nima uchun ishlatiladi?", a: ["Tovar va xizmatlarni ayirboshlash uchun", "Bezak uchun", "Faqat o‘yin uchun", "Yozish uchun"], c: 0 },
      { q: "Tejash nimani anglatadi?", a: ["Pulni reja bilan ishlatish", "Barcha pulni sarflash", "Pulni yo‘qotish", "Keraksiz xarid"], c: 0 },
      { q: "Daromad nima?", a: ["Olingan mablag‘", "Faqat qarz", "Faqat xarajat", "Jarima"], c: 0 },
      { q: "Mahsulot sotib olishda nima to‘lanadi?", a: ["Narx", "Harorat", "Masofa", "Vaqt"], c: 0 },
      { q: "Oilaviy budjet nima?", a: ["Daromad va xarajatlar rejasi", "Faqat o‘yin", "Faqat qarz", "Faqat sovg‘a"], c: 0 }
    ],

    "Geografiya": [
      { q: "Yerning modeli nima deb ataladi?", a: ["Globus", "Kompas", "Termometr", "Soat"], c: 0 },
      { q: "Quyosh qaysi tomondan chiqadi?", a: ["G‘arb", "Shimol", "Sharq", "Janub"], c: 2 },
      { q: "Yer yuzasining katta suv havzasi nima?", a: ["Okean", "Cho‘l", "Tog‘", "Vodiy"], c: 0 },
      { q: "Xaritada shimol odatda qayerda ko‘rsatiladi?", a: ["Pastda", "Yuqorida", "O‘ngda", "Chapda"], c: 1 },
      { q: "O‘zbekiston qaysi qit’ada joylashgan?", a: ["Afrika", "Osiyo", "Yevropa", "Avstraliya"], c: 1 }
    ],

    "Chizmachilik": [
      { q: "To‘g‘ri chiziq chizish uchun qaysi asbob ishlatiladi?", a: ["Chizg‘ich", "Qoshiq", "Termometr", "Soat"], c: 0 },
      { q: "Chizmada o‘lchamlar nimani bildiradi?", a: ["Buyum kattaligini", "Rangini", "Hidini", "Ovozini"], c: 0 },
      { q: "Aylana chizish uchun qaysi asbob kerak?", a: ["Sirkul", "Chizg‘ich", "Transportir", "O‘chirg‘ich"], c: 0 },
      { q: "Chizmadagi ingichka chiziq nima uchun ishlatiladi?", a: ["Yordamchi chiziqlar uchun", "Faqat bezak", "Rang berish", "O‘lchash"], c: 0 },
      { q: "Transportir nima o‘lchaydi?", a: ["Burchakni", "Massani", "Haroratni", "Vaqtni"], c: 0 }
    ],

    "Rasm": [
      { q: "Qizil va sariq rang aralashsa qanday rang hosil bo‘ladi?", a: ["Yashil", "To‘q sariq", "Ko‘k", "Binafsha"], c: 1 },
      { q: "Rasm chizishda qaysi asbobdan foydalaniladi?", a: ["Mo‘yqalam", "Bolg‘a", "Kalit", "Qaychi"], c: 0 },
      { q: "Oq va qora rang aralashmasidan nima hosil bo‘ladi?", a: ["Yashil", "Kulrang", "Qizil", "Sariq"], c: 1 },
      { q: "Rangtasvirda suv bo‘yoq qanday ataladi?", a: ["Akvarel", "Marmar", "Grafit", "Gips"], c: 0 },
      { q: "Rasmda yorug‘lik va soya nima beradi?", a: ["Hajm tasavvurini", "Faqat tovushni", "Hidni", "Haroratni"], c: 0 }
    ],

    "Ingliz tili": [
      { q: "'Book' so‘zining tarjimasi qaysi?", a: ["Daftar", "Kitob", "Qalam", "Stol"], c: 1 },
      { q: "'Good morning' nimani anglatadi?", a: ["Xayrli tong", "Xayrli tun", "Rahmat", "Xayr"], c: 0 },
      { q: "'Apple' so‘zining tarjimasi qaysi?", a: ["Olma", "Nok", "Uzum", "Anor"], c: 0 },
      { q: "'Cat' qanday hayvon?", a: ["It", "Mushuk", "Ot", "Sigir"], c: 1 },
      { q: "'Thank you' nimani anglatadi?", a: ["Iltimos", "Rahmat", "Salom", "Xayr"], c: 1 }
    ],

    "Rus tili": [
      { q: "'Книга' so‘zining tarjimasi qaysi?", a: ["Qalam", "Kitob", "Daftar", "Maktab"], c: 1 },
      { q: "'Здравствуйте' qanday salomlashish?", a: ["Xayr", "Rahmat", "Assalomu alaykum", "Iltimos"], c: 2 },
      { q: "'Дом' so‘zining tarjimasi qaysi?", a: ["Uy", "Daraxt", "Kitob", "Suv"], c: 0 },
      { q: "'Школа' nimani anglatadi?", a: ["Maktab", "Do‘kon", "Bog‘", "Ko‘cha"], c: 0 },
      { q: "'Спасибо' so‘zining ma’nosi qaysi?", a: ["Salom", "Rahmat", "Xayr", "Iltimos"], c: 1 }
    ],

    "Matematika": [
      { q: "25 + 17 nechaga teng?", a: ["32", "40", "42", "45"], c: 2 },
      { q: "6 × 7 nechaga teng?", a: ["36", "40", "42", "48"], c: 2 },
      { q: "100 - 37 nechaga teng?", a: ["53", "63", "73", "67"], c: 1 },
      { q: "9 × 8 nechaga teng?", a: ["64", "72", "81", "69"], c: 1 },
      { q: "144 : 12 nechaga teng?", a: ["10", "11", "12", "14"], c: 2 }
    ]
  },

  secondary: {
    "Algebra": [
      { q: "2x + 6 = 16 tenglamada x ni toping.", a: ["4", "5", "6", "8"], c: 1 },
      { q: "(a + b)² formulasi qaysi?", a: ["a² + b²", "a² + 2ab + b²", "a² - b²", "2a + 2b"], c: 1 },
      { q: "3x - 9 = 0 tenglamaning yechimi qaysi?", a: ["2", "3", "4", "9"], c: 1 },
      { q: "x² - 9 ifodani ko‘paytuvchilarga ajrating.", a: ["(x-3)(x+3)", "(x-9)(x+1)", "(x-3)²", "x(x-9)"], c: 0 },
      { q: "2⁵ qiymatini toping.", a: ["16", "24", "32", "64"], c: 2 }
    ],

    "Geometriya": [
      { q: "Uchburchak ichki burchaklari yig‘indisi necha gradus?", a: ["90°", "180°", "270°", "360°"], c: 1 },
      { q: "Radiusi 3 bo‘lgan aylananing diametri qancha?", a: ["3", "6", "9", "12"], c: 1 },
      { q: "Tomoni 5 sm bo‘lgan kvadrat yuzi qancha?", a: ["10", "20", "25", "30"], c: 2 },
      { q: "To‘g‘ri burchak necha gradus?", a: ["45°", "60°", "90°", "180°"], c: 2 },
      { q: "Pifagor teoremasi qaysi uchburchakka tegishli?", a: ["Teng tomonli", "To‘g‘ri burchakli", "O‘tmas burchakli", "Ixtiyoriy"], c: 1 }
    ],

    "Ona tili": [
      { q: "Qaysi qatorda sifat berilgan?", a: ["Kitob", "Yugurmoq", "Go‘zal", "Besh"], c: 2 },
      { q: "Uyushiq bo‘laklar orasida ko‘pincha qaysi belgi ishlatiladi?", a: ["Vergul", "Qavs", "Tire har doim", "Nuqtali vergul har doim"], c: 0 },
      { q: "Fe’l nimani bildiradi?", a: ["Predmet nomini", "Harakat yoki holatni", "Belgini", "Miqdorni"], c: 1 },
      { q: "Qaysi so‘z ravish hisoblanadi?", a: ["Tez", "Daraxt", "Yashil", "O‘quvchi"], c: 0 },
      { q: "Ega gapning qaysi bo‘lagi?", a: ["Ikkinchi darajali", "Bosh bo‘lak", "Undalma", "Kirish so‘z"], c: 1 }
    ],

    "Adabiyot": [
      { q: "G‘azal qaysi adabiy janrga mansub?", a: ["Lirik janr", "Dramatik janr", "Ilmiy maqola", "Xabar"], c: 0 },
      { q: "Badiiy asarda qahramon xarakterini ochishga nima yordam beradi?", a: ["Xatti-harakat va nutq", "Sahifa raqami", "Muqova", "Shrift"], c: 0 },
      { q: "Alisher Navoiyning mashhur dostoni qaysi?", a: ["Xamsa", "O‘tkan kunlar", "Mehrobdan chayon", "Shum bola"], c: 0 },
      { q: "Roman qanday asar turi?", a: ["Yirik epik asar", "Faqat she’r", "Maqol", "Topishmoq"], c: 0 },
      { q: "Tashbeh badiiy san’ati nimaga asoslanadi?", a: ["O‘xshatishga", "Qarama-qarshilikka", "Takrorlashga", "Savolga"], c: 0 }
    ],

    "Biologiya": [
      { q: "Fotosintez jarayoni asosan qaysi organoidda kechadi?", a: ["Mitoxondriya", "Xloroplast", "Ribosoma", "Yadro"], c: 1 },
      { q: "Irsiy axborotning asosiy tashuvchisi nima?", a: ["DNK", "Suv", "Kraxmal", "Yog‘"], c: 0 },
      { q: "Hujayraning boshqaruv markazi qaysi?", a: ["Yadro", "Membrana", "Vakuola", "Sitoplazma"], c: 0 },
      { q: "Odamda qon aylanish tizimining asosiy markazi qaysi?", a: ["Yurak", "O‘pka", "Buyrak", "Jigar"], c: 0 },
      { q: "Oqsil sintezi qaysi organoidda amalga oshadi?", a: ["Ribosoma", "Lizosoma", "Vakuola", "Sentriola"], c: 0 }
    ],

    "Iqtisodiyot": [
      { q: "Talab qonuniga ko‘ra narx oshganda talab odatda qanday o‘zgaradi?", a: ["Oshadi", "Kamayadi", "O‘zgarmaydi", "Yo‘qoladi"], c: 1 },
      { q: "Budjet nima?", a: ["Daromad va xarajatlar rejasi", "Faqat qarz", "Faqat soliq", "Faqat mahsulot"], c: 0 },
      { q: "Inflyatsiya nimani anglatadi?", a: ["Narxlar umumiy darajasining oshishi", "Narxlarning doimiy tushishi", "Ishlab chiqarish to‘xtashi", "Soliq bekor qilinishi"], c: 0 },
      { q: "Taklif qonuniga ko‘ra narx oshsa, taklif odatda qanday o‘zgaradi?", a: ["Kamayadi", "Oshadi", "Yo‘qoladi", "O‘zgarmaydi"], c: 1 },
      { q: "Tadbirkorlikning asosiy maqsadlaridan biri nima?", a: ["Qiymat yaratish va daromad olish", "Faqat xarajat qilish", "Ishlab chiqarishni to‘xtatish", "Mahsulotni yo‘qotish"], c: 0 }
    ],

    "Geografiya": [
      { q: "Atmosferaning ob-havo hodisalari yuz beradigan quyi qatlami qaysi?", a: ["Stratosfera", "Troposfera", "Mezosfera", "Termosfera"], c: 1 },
      { q: "Dunyoning eng katta okeani qaysi?", a: ["Atlantika", "Hind", "Tinch", "Shimoliy Muz"], c: 2 },
      { q: "Yerning eng katta materigi qaysi?", a: ["Afrika", "Yevrosiyo", "Avstraliya", "Antarktida"], c: 1 },
      { q: "Ekvator Yer sharini qaysi qismlarga ajratadi?", a: ["Sharq va g‘arb", "Shimol va janub", "Quruqlik va suv", "Tog‘ va tekislik"], c: 1 },
      { q: "Dunyoning eng baland tog‘ cho‘qqisi qaysi?", a: ["Everest", "Elbrus", "Kilimanjaro", "Mont-Blan"], c: 0 }
    ],

    "Chizmachilik": [
      { q: "Ortogonal proyeksiyalashda buyum tasviri qanday olinadi?", a: ["Perpendikulyar tekisliklarda", "Faqat egri chiziqlarda", "Faqat rang bilan", "Faqat soyada"], c: 0 },
      { q: "Masshtab 1:2 nimani anglatadi?", a: ["Tasvir ikki baravar katta", "Tasvir ikki baravar kichik", "Haqiqiy o‘lcham", "To‘rt baravar katta"], c: 1 },
      { q: "A3 formatining o‘lchami qaysi?", a: ["210×297 mm", "297×420 mm", "420×594 mm", "148×210 mm"], c: 1 },
      { q: "Kesim chizmada nimani ko‘rsatadi?", a: ["Kesuvchi tekislikdagi shaklni", "Faqat tashqi rangni", "Buyum og‘irligini", "Material narxini"], c: 0 },
      { q: "Izometrik proyeksiyada o‘qlar orasidagi burchak necha gradus?", a: ["90°", "120°", "180°", "45°"], c: 1 }
    ],

    "Rasm": [
      { q: "Komplementar ranglar qanday joylashadi?", a: ["Yonma-yon", "Bir-biriga qarama-qarshi", "Faqat oq rangda", "Faqat qora rangda"], c: 1 },
      { q: "Perspektiva tasvirda nimani ifodalaydi?", a: ["Fazoviy chuqurlikni", "Rang nomini", "Qog‘oz turini", "Chiziq qalinligini"], c: 0 },
      { q: "Rangtasvirda kolorit nima?", a: ["Asardagi ranglar uyg‘unligi", "Qog‘oz o‘lchami", "Chiziq turi", "Rasm nomi"], c: 0 },
      { q: "Natyurmortda odatda nima tasvirlanadi?", a: ["Jonsiz buyumlar", "Faqat tog‘lar", "Faqat odamlar", "Faqat hayvonlar"], c: 0 },
      { q: "Akademik rasmda proporsiya nimani anglatadi?", a: ["Qismlarning o‘zaro nisbatini", "Faqat rangni", "Yorug‘likni", "Qog‘oz qalinligini"], c: 0 }
    ],

    "Ingliz tili": [
      { q: "She ___ to school every day.", a: ["go", "goes", "going", "gone"], c: 1 },
      { q: "What is the past form of 'write'?", a: ["Writed", "Written", "Wrote", "Writing"], c: 2 },
      { q: "Choose the correct sentence.", a: ["He don't play", "He doesn't play", "He not play", "He isn't play"], c: 1 },
      { q: "What is the comparative form of 'good'?", a: ["Gooder", "Best", "Better", "More good"], c: 2 },
      { q: "Choose the correct passive form: 'The letter ___ yesterday.'", a: ["sent", "was sent", "is send", "sending"], c: 1 }
    ],

    "Rus tili": [
      { q: "Какое слово является глаголом?", a: ["Красивый", "Бежать", "Книга", "Быстро"], c: 1 },
      { q: "Я читаю интересн... книгу.", a: ["-ый", "-ая", "-ую", "-ое"], c: 2 },
      { q: "Какой частью речи является слово «быстро»?", a: ["Существительное", "Глагол", "Наречие", "Прилагательное"], c: 2 },
      { q: "Выберите правильное множественное число слова «ученик».", a: ["Ученики", "Ученикы", "Ученика", "Учениковы"], c: 0 },
      { q: "Как называется главная часть грамматической основы, отвечающая на вопрос «что делает?»", a: ["Подлежащее", "Сказуемое", "Дополнение", "Определение"], c: 1 }
    ],

    "Matematika": [
      { q: "240 sonining 15 foizi qancha?", a: ["24", "30", "36", "40"], c: 2 },
      { q: "5, 8, 11, 14 ketma-ketlikning keyingi hadi qaysi?", a: ["15", "16", "17", "18"], c: 2 },
      { q: "√144 qiymatini toping.", a: ["10", "11", "12", "14"], c: 2 },
      { q: "3/4 + 1/4 yig‘indisi qancha?", a: ["1/2", "1", "3/8", "2"], c: 1 },
      { q: "Agar 2x = 18 bo‘lsa, x nechaga teng?", a: ["6", "8", "9", "12"], c: 2 }
    ]
  }
};

function shuffle(items) {
  const result = [...items];

  for (let i = result.length - 1; i > 0; i--) {
    const j = crypto.randomInt(i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

function getBand(grade) {
  grade = Number(grade);

  if (!Number.isInteger(grade) || grade < 1 || grade > 11) {
    throw new Error("Sinf 1 dan 11 gacha bo‘lishi kerak");
  }

  return grade <= 4 ? "primary" : "secondary";
}

function validateQuestion(question) {
  if (
    !question ||
    typeof question.q !== "string" ||
    !Array.isArray(question.a) ||
    question.a.length !== 4 ||
    !Number.isInteger(question.c) ||
    question.c < 0 ||
    question.c > 3
  ) {
    throw new Error("Savol formati noto‘g‘ri: har savolda 4 ta variant bo‘lishi shart");
  }
}

function getTest(grade, subject) {
  grade = Number(grade);
  const band = getBand(grade);
  const questions = BANK[band]?.[subject];

  if (!questions || questions.length === 0) {
    throw new Error("Bu fan uchun test topilmadi");
  }

  questions.forEach(validateQuestion);

  const selected = shuffle(questions).slice(
    0,
    Math.min(QUESTION_COUNT, questions.length)
  );

  const testQuestions = selected.map(item => {
    const mixed = shuffle(
      item.a.map((value, index) => ({
        value,
        originalIndex: index
      }))
    );

    return {
      id: crypto.randomUUID(),
      text: item.q,
      options: mixed.map(option => option.value),
      correctIndex: mixed.findIndex(option => option.originalIndex === item.c)
    };
  });

  return {
    id: `grade-${grade}-${subject}-${BANK_VERSION}`,
    title: `${grade}-sinf — ${subject}`,
    grade,
    subject,
    version: BANK_VERSION,
    questions: testQuestions
  };
}

function createTest(grade, subject) {
  const test = getTest(grade, subject);
  const answerKey = {};

  const questions = test.questions.map(question => {
    answerKey[question.id] = question.correctIndex;

    return {
      id: question.id,
      text: question.text,
      options: question.options
    };
  });

  return {
    id: test.id,
    title: test.title,
    grade: test.grade,
    subject: test.subject,
    version: test.version,
    questions,
    answerKey
  };
}

function createAttempt(user, grade, subject) {
  const test = getTest(grade, subject);

  return {
    id: crypto.randomUUID(),
    userId: user.id,
    testId: test.id,
    title: test.title,
    grade: test.grade,
    subject: test.subject,
    version: test.version,
    questions: test.questions,
    createdAt: Date.now(),
    expiresAt: Date.now() + TEST_DURATION,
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
  if (!attempt || !Array.isArray(answers)) {
    throw new Error("Test yoki javoblar noto‘g‘ri");
  }

  if (attempt.submitted) {
    throw new Error("Bu test avval topshirilgan");
  }

  if (attempt.expiresAt && Date.now() > attempt.expiresAt) {
    throw new Error("Test vaqti tugagan");
  }

  const validIds = new Set(attempt.questions.map(q => q.id));
  const answerMap = new Map();

  for (const answer of answers) {
    if (
      answer &&
      typeof answer.questionId === "string" &&
      validIds.has(answer.questionId) &&
      Number.isInteger(Number(answer.answerIndex)) &&
      Number(answer.answerIndex) >= 0 &&
      Number(answer.answerIndex) <= 3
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
    passed: score >= PASS_SCORE
  };
}

function checkTest(test, answers) {
  if (!test || !test.answerKey || !Array.isArray(test.questions)) {
    throw new Error("Test ma’lumotlari noto‘g‘ri");
  }

  const attempt = {
    submitted: false,
    questions: test.questions.map(question => ({
      ...question,
      correctIndex: test.answerKey[question.id]
    }))
  };

  return checkAttempt(attempt, answers);
}

module.exports = {
  BANK_VERSION,
  BANK,
  QUESTION_COUNT,
  PASS_SCORE,
  TEST_DURATION,
  getBand,
  getTest,
  createTest,
  createAttempt,
  publicAttempt,
  checkAttempt,
  checkTest
};

// all-tests.js
// 33-maktab: 1–11-sinflar, Rus tili va Ingliz tili.
// Har bir sinf/fan uchun 200 ta noyob savol avtomatik tuziladi.
// Format: { q: "Savol", a: ["A", "B", "C", "D"], c: 0 }

const RU_WORDS = [
  ["дом","uy"],["книга","kitob"],["школа","maktab"],["вода","suv"],["солнце","quyosh"],
  ["луна","oy"],["дерево","daraxt"],["цветок","gul"],["окно","deraza"],["дверь","eshik"],
  ["стол","stol"],["стул","stul"],["ручка","ruchka"],["карандаш","qalam"],["тетрадь","daftar"],
  ["учитель","o‘qituvchi"],["ученик","o‘quvchi"],["друг","do‘st"],["семья","oila"],["мама","ona"],
  ["папа","ota"],["брат","aka yoki uka"],["сестра","opa yoki singil"],["город","shahar"],["улица","ko‘cha"],
  ["машина","mashina"],["автобус","avtobus"],["поезд","poyezd"],["самолёт","samolyot"],["кошка","mushuk"],
  ["собака","it"],["птица","qush"],["лошадь","ot"],["корова","sigir"],["молоко","sut"],
  ["хлеб","non"],["яблоко","olma"],["вишня","olcha"],["снег","qor"],["дождь","yomg‘ir"],
  ["ветер","shamol"],["море","dengiz"],["река","daryo"],["гора","tog‘"],["лес","o‘rmon"],
  ["красный","qizil"],["синий","ko‘k"],["зелёный","yashil"],["белый","oq"],["чёрный","qora"],
  ["большой","katta"],["маленький","kichik"],["быстрый","tez"],["медленный","sekin"],["добрый","mehribon"],
  ["читать","o‘qimoq"],["писать","yozmoq"],["говорить","gapirmoq"],["слушать","tinglamoq"],["смотреть","tomosha qilmoq"],
  ["работать","ishlamoq"],["учиться","tahsil olmoq"],["играть","o‘ynamoq"],["бежать","yugurmoq"],["петь","kuylamoq"],
  ["понедельник","dushanba"],["вторник","seshanba"],["среда","chorshanba"],["четверг","payshanba"],["пятница","juma"],
  ["суббота","shanba"],["воскресенье","yakshanba"],["зима","qish"],["весна","bahor"],["лето","yoz"],
  ["осень","kuz"],["январь","yanvar"],["февраль","fevral"],["март","mart"],["апрель","aprel"],
  ["май","may"],["июнь","iyun"],["июль","iyul"],["август","avgust"],["сентябрь","sentabr"],
  ["октябрь","oktabr"],["ноябрь","noyabr"],["декабрь","dekabr"],["один","bir"],["два","ikki"],
  ["три","uch"],["четыре","to‘rt"],["пять","besh"],["шесть","olti"],["семь","yetti"],
  ["восемь","sakkiz"],["девять","to‘qqiz"],["десять","o‘n"],["двадцать","yigirma"],["сто","yuz"]
];

const EN_WORDS = [
  ["apple","olma"],["book","kitob"],["school","maktab"],["water","suv"],["sun","quyosh"],
  ["moon","oy"],["tree","daraxt"],["flower","gul"],["window","deraza"],["door","eshik"],
  ["table","stol"],["chair","stul"],["pen","ruchka"],["pencil","qalam"],["notebook","daftar"],
  ["teacher","o‘qituvchi"],["student","o‘quvchi"],["friend","do‘st"],["family","oila"],["mother","ona"],
  ["father","ota"],["brother","aka yoki uka"],["sister","opa yoki singil"],["city","shahar"],["street","ko‘cha"],
  ["car","mashina"],["bus","avtobus"],["train","poyezd"],["airplane","samolyot"],["cat","mushuk"],
  ["dog","it"],["bird","qush"],["horse","ot"],["cow","sigir"],["milk","sut"],
  ["bread","non"],["cherry","olcha"],["snow","qor"],["rain","yomg‘ir"],["wind","shamol"],
  ["sea","dengiz"],["river","daryo"],["mountain","tog‘"],["forest","o‘rmon"],["red","qizil"],
  ["blue","ko‘k"],["green","yashil"],["white","oq"],["black","qora"],["big","katta"],
  ["small","kichik"],["fast","tez"],["slow","sekin"],["kind","mehribon"],["read","o‘qimoq"],
  ["write","yozmoq"],["speak","gapirmoq"],["listen","tinglamoq"],["watch","tomosha qilmoq"],["work","ishlamoq"],
  ["study","tahsil olmoq"],["play","o‘ynamoq"],["run","yugurmoq"],["sing","kuylamoq"],["Monday","dushanba"],
  ["Tuesday","seshanba"],["Wednesday","chorshanba"],["Thursday","payshanba"],["Friday","juma"],["Saturday","shanba"],
  ["Sunday","yakshanba"],["winter","qish"],["spring","bahor"],["summer","yoz"],["autumn","kuz"],
  ["January","yanvar"],["February","fevral"],["March","mart"],["April","aprel"],["May","may"],
  ["June","iyun"],["July","iyul"],["August","avgust"],["September","sentabr"],["October","oktabr"],
  ["November","noyabr"],["December","dekabr"],["one","bir"],["two","ikki"],["three","uch"],
  ["four","to‘rt"],["five","besh"],["six","olti"],["seven","yetti"],["eight","sakkiz"],
  ["nine","to‘qqiz"],["ten","o‘n"],["twenty","yigirma"],["hundred","yuz"], ["orange","apelsin"]
];

function makeQuestions(words, language, grade) {
  const result = [];
  const languageName = language === "ru" ? "rus tilidagi" : "ingliz tilidagi";
  const direction1 = language === "ru" ? "Ruscha" : "Inglizcha";
  const direction2 = language === "ru" ? "Rus tilida" : "Ingliz tilida";

  // So‘zlarni tarjima qilish bo‘yicha 100 ta savol.
  for (let i = 0; i < words.length; i++) {
    const [foreign, uzbek] = words[i];
    const distractors = words
      .filter((_, index) => index !== i)
      .slice((i * 7) % Math.max(1, words.length - 3), (i * 7) % Math.max(1, words.length - 3) + 3)
      .map(item => item[1]);
    while (distractors.length < 3) distractors.push(words[(i + distractors.length + 1) % words.length][1]);
    result.push({
      q: `${direction1} "${foreign}" so‘zining o‘zbekcha ma’nosini toping.`,
      a: [uzbek, ...distractors],
      c: 0
    });
  }

  // O‘zbekchadan chet tiliga tarjima: yana 100 ta noyob savol.
  for (let i = 0; i < words.length; i++) {
    const [foreign, uzbek] = words[i];
    const distractors = words
      .filter((_, index) => index !== i)
      .slice((i * 11) % Math.max(1, words.length - 3), (i * 11) % Math.max(1, words.length - 3) + 3)
      .map(item => item[0]);
    while (distractors.length < 3) distractors.push(words[(i + distractors.length + 2) % words.length][0]);
    result.push({
      q: `"${uzbek}" so‘zining ${languageName} tarjimasini toping.`,
      a: [foreign, ...distractors],
      c: 0
    });
  }

  // Javob o‘rinlarini aralashtirish; to‘g‘ri javob indeksi ham birga ko‘chadi.
  return result.map((item, index) => {
    const options = item.a.map((value, optionIndex) => ({ value, correct: optionIndex === item.c }));
    // Deterministik, lekin turli savollarda turlicha tartib.
    const shift = (index * 3 + grade * 5) % 4;
    const ordered = options.map((_, n) => options[(n + shift) % 4]);
    return {
      q: `${item.q} ( ${grade}-sinf )`,
      a: ordered.map(option => option.value),
      c: ordered.findIndex(option => option.correct)
    };
  });
}

const ALL_TESTS = {};
for (let grade = 1; grade <= 11; grade++) {
  ALL_TESTS[grade] = {
    "Rus tili": makeQuestions(RU_WORDS, "ru", grade),
    "Ingliz tili": makeQuestions(EN_WORDS, "en", grade)
  };
}

module.exports = ALL_TESTS;

// 33-maktab: 1–11-sinflar, rus va ingliz tili. 200 savol/fan/sinf.
// Savollar va javob kalitlari faqat server tomonda saqlanishi kerak.
const ALL_TESTS = {
  "1": {
    "Rus tili": [
      {
        "q": "“salom” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "спасибо",
          "до свидания",
          "пожалуйста",
          "привет"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “salom” ma’nosini bildiradi?",
        "a": [
          "привет",
          "сумка",
          "ручка",
          "карандаш"
        ],
        "c": 0
      },
      {
        "q": "“привет” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "друг",
          "salom",
          "мама",
          "семья"
        ],
        "c": 1
      },
      {
        "q": "“salom” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "младшая сестра",
          "дом",
          "привет",
          "комната"
        ],
        "c": 2
      },
      {
        "q": "“xayr” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "да",
          "спасибо",
          "до свидания",
          "пожалуйста"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “xayr” ma’nosini bildiradi?",
        "a": [
          "ручка",
          "школа",
          "сумка",
          "до свидания"
        ],
        "c": 3
      },
      {
        "q": "“до свидания” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "мама",
          "папа",
          "семья",
          "xayr"
        ],
        "c": 3
      },
      {
        "q": "“xayr” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "до свидания",
          "дверь",
          "дом",
          "комната"
        ],
        "c": 0
      },
      {
        "q": "“rahmat” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "да",
          "пожалуйста",
          "нет",
          "спасибо"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “rahmat” ma’nosini bildiradi?",
        "a": [
          "сумка",
          "класс",
          "спасибо",
          "школа"
        ],
        "c": 2
      },
      {
        "q": "“спасибо” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "rahmat",
          "мама",
          "старший брат",
          "папа"
        ],
        "c": 0
      },
      {
        "q": "“rahmat” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "окно",
          "комната",
          "спасибо",
          "дверь"
        ],
        "c": 2
      },
      {
        "q": "“iltimos” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "книга",
          "нет",
          "пожалуйста",
          "да"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “iltimos” ma’nosini bildiradi?",
        "a": [
          "пожалуйста",
          "класс",
          "школа",
          "учитель"
        ],
        "c": 0
      },
      {
        "q": "“пожалуйста” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "iltimos",
          "папа",
          "старший брат",
          "старшая сестра"
        ],
        "c": 0
      },
      {
        "q": "“iltimos” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "дверь",
          "стол",
          "пожалуйста",
          "окно"
        ],
        "c": 2
      },
      {
        "q": "“ha” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "да",
          "книга",
          "тетрадь",
          "нет"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “ha” ma’nosini bildiradi?",
        "a": [
          "да",
          "класс",
          "ученик",
          "учитель"
        ],
        "c": 0
      },
      {
        "q": "“да” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "ha",
          "старший брат",
          "младший брат",
          "старшая сестра"
        ],
        "c": 0
      },
      {
        "q": "“ha” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "стол",
          "окно",
          "да",
          "стул"
        ],
        "c": 2
      },
      {
        "q": "“yo‘q” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "карандаш",
          "нет",
          "тетрадь",
          "книга"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “yo‘q” ma’nosini bildiradi?",
        "a": [
          "нет",
          "ученик",
          "друг",
          "учитель"
        ],
        "c": 0
      },
      {
        "q": "“нет” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "старшая сестра",
          "младшая сестра",
          "yo‘q",
          "младший брат"
        ],
        "c": 2
      },
      {
        "q": "“yo‘q” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "стул",
          "нет",
          "кровать",
          "стол"
        ],
        "c": 1
      },
      {
        "q": "“kitob” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "тетрадь",
          "книга",
          "ручка",
          "карандаш"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “kitob” ma’nosini bildiradi?",
        "a": [
          "книга",
          "друг",
          "семья",
          "ученик"
        ],
        "c": 0
      },
      {
        "q": "“книга” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "младшая сестра",
          "дом",
          "kitob",
          "младший брат"
        ],
        "c": 2
      },
      {
        "q": "“kitob” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "книга",
          "вода",
          "стул",
          "кровать"
        ],
        "c": 0
      },
      {
        "q": "“daftar” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "карандаш",
          "тетрадь",
          "ручка",
          "сумка"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “daftar” ma’nosini bildiradi?",
        "a": [
          "мама",
          "друг",
          "семья",
          "тетрадь"
        ],
        "c": 3
      },
      {
        "q": "“тетрадь” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "младшая сестра",
          "комната",
          "дом",
          "daftar"
        ],
        "c": 3
      },
      {
        "q": "“daftar” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "кровать",
          "тетрадь",
          "вода",
          "хлеб"
        ],
        "c": 1
      },
      {
        "q": "“qalam” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "сумка",
          "ручка",
          "карандаш",
          "школа"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “qalam” ma’nosini bildiradi?",
        "a": [
          "папа",
          "мама",
          "карандаш",
          "семья"
        ],
        "c": 2
      },
      {
        "q": "“карандаш” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "дверь",
          "комната",
          "qalam",
          "дом"
        ],
        "c": 2
      },
      {
        "q": "“qalam” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "хлеб",
          "карандаш",
          "молоко",
          "вода"
        ],
        "c": 1
      },
      {
        "q": "“ruchka” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "ручка",
          "школа",
          "класс",
          "сумка"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “ruchka” ma’nosini bildiradi?",
        "a": [
          "папа",
          "ручка",
          "мама",
          "старший брат"
        ],
        "c": 1
      },
      {
        "q": "“ручка” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "окно",
          "ruchka",
          "комната",
          "дверь"
        ],
        "c": 1
      },
      {
        "q": "“ruchka” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "яблоко",
          "хлеб",
          "молоко",
          "ручка"
        ],
        "c": 3
      },
      {
        "q": "“sumka” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "класс",
          "сумка",
          "школа",
          "учитель"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “sumka” ma’nosini bildiradi?",
        "a": [
          "старшая сестра",
          "сумка",
          "папа",
          "старший брат"
        ],
        "c": 1
      },
      {
        "q": "“сумка” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "sumka",
          "окно",
          "стол",
          "дверь"
        ],
        "c": 0
      },
      {
        "q": "“sumka” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "сумка",
          "яблоко",
          "молоко",
          "банан"
        ],
        "c": 0
      },
      {
        "q": "“maktab” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "учитель",
          "класс",
          "ученик",
          "школа"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “maktab” ma’nosini bildiradi?",
        "a": [
          "школа",
          "старший брат",
          "младший брат",
          "старшая сестра"
        ],
        "c": 0
      },
      {
        "q": "“школа” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "maktab",
          "стул",
          "стол",
          "окно"
        ],
        "c": 0
      },
      {
        "q": "“maktab” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "школа",
          "виноград",
          "яблоко",
          "банан"
        ],
        "c": 0
      },
      {
        "q": "“sinf” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "друг",
          "учитель",
          "класс",
          "ученик"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “sinf” ma’nosini bildiradi?",
        "a": [
          "младшая сестра",
          "старшая сестра",
          "младший брат",
          "класс"
        ],
        "c": 3
      },
      {
        "q": "“класс” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "стол",
          "кровать",
          "стул",
          "sinf"
        ],
        "c": 3
      },
      {
        "q": "“sinf” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "класс",
          "банан",
          "виноград",
          "морковь"
        ],
        "c": 0
      },
      {
        "q": "“o‘qituvchi” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "семья",
          "ученик",
          "друг",
          "учитель"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “o‘qituvchi” ma’nosini bildiradi?",
        "a": [
          "дом",
          "учитель",
          "младший брат",
          "младшая сестра"
        ],
        "c": 1
      },
      {
        "q": "“учитель” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "o‘qituvchi",
          "вода",
          "кровать",
          "стул"
        ],
        "c": 0
      },
      {
        "q": "“o‘qituvchi” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "виноград",
          "морковь",
          "учитель",
          "картофель"
        ],
        "c": 2
      },
      {
        "q": "“o‘quvchi” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "друг",
          "ученик",
          "семья",
          "мама"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “o‘quvchi” ma’nosini bildiradi?",
        "a": [
          "комната",
          "дом",
          "младшая сестра",
          "ученик"
        ],
        "c": 3
      },
      {
        "q": "“ученик” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "o‘quvchi",
          "вода",
          "хлеб",
          "кровать"
        ],
        "c": 0
      },
      {
        "q": "“o‘quvchi” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "картофель",
          "плов",
          "ученик",
          "морковь"
        ],
        "c": 2
      },
      {
        "q": "“do‘st” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "мама",
          "друг",
          "папа",
          "семья"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “do‘st” ma’nosini bildiradi?",
        "a": [
          "дом",
          "друг",
          "дверь",
          "комната"
        ],
        "c": 1
      },
      {
        "q": "“друг” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "молоко",
          "хлеб",
          "do‘st",
          "вода"
        ],
        "c": 2
      },
      {
        "q": "“do‘st” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "плов",
          "друг",
          "картофель",
          "чай"
        ],
        "c": 1
      },
      {
        "q": "“oila” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "старший брат",
          "семья",
          "папа",
          "мама"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “oila” ma’nosini bildiradi?",
        "a": [
          "окно",
          "комната",
          "дверь",
          "семья"
        ],
        "c": 3
      },
      {
        "q": "“семья” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "oila",
          "яблоко",
          "молоко",
          "хлеб"
        ],
        "c": 0
      },
      {
        "q": "“oila” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "семья",
          "сок",
          "плов",
          "чай"
        ],
        "c": 0
      },
      {
        "q": "“ona” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "папа",
          "мама",
          "старший брат",
          "старшая сестра"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “ona” ma’nosini bildiradi?",
        "a": [
          "стол",
          "дверь",
          "мама",
          "окно"
        ],
        "c": 2
      },
      {
        "q": "“мама” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "банан",
          "ona",
          "молоко",
          "яблоко"
        ],
        "c": 1
      },
      {
        "q": "“ona” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "чай",
          "день",
          "сок",
          "мама"
        ],
        "c": 3
      },
      {
        "q": "“ota” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "старший брат",
          "старшая сестра",
          "младший брат",
          "папа"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “ota” ma’nosini bildiradi?",
        "a": [
          "папа",
          "стол",
          "окно",
          "стул"
        ],
        "c": 0
      },
      {
        "q": "“папа” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "ota",
          "банан",
          "виноград",
          "яблоко"
        ],
        "c": 0
      },
      {
        "q": "“ota” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "сок",
          "день",
          "папа",
          "ночь"
        ],
        "c": 2
      },
      {
        "q": "“aka” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "младший брат",
          "старший брат",
          "младшая сестра",
          "старшая сестра"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “aka” ma’nosini bildiradi?",
        "a": [
          "стул",
          "стол",
          "кровать",
          "старший брат"
        ],
        "c": 3
      },
      {
        "q": "“старший брат” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "aka",
          "виноград",
          "банан",
          "морковь"
        ],
        "c": 0
      },
      {
        "q": "“aka” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "день",
          "ночь",
          "старший брат",
          "утро"
        ],
        "c": 2
      },
      {
        "q": "“opa” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "дом",
          "старшая сестра",
          "младшая сестра",
          "младший брат"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “opa” ma’nosini bildiradi?",
        "a": [
          "кровать",
          "старшая сестра",
          "вода",
          "стул"
        ],
        "c": 1
      },
      {
        "q": "“старшая сестра” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "картофель",
          "opa",
          "виноград",
          "морковь"
        ],
        "c": 1
      },
      {
        "q": "“opa” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "старшая сестра",
          "утро",
          "ночь",
          "вечер"
        ],
        "c": 0
      },
      {
        "q": "“uka” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "комната",
          "младший брат",
          "младшая сестра",
          "дом"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “uka” ma’nosini bildiradi?",
        "a": [
          "вода",
          "кровать",
          "младший брат",
          "хлеб"
        ],
        "c": 2
      },
      {
        "q": "“младший брат” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "картофель",
          "морковь",
          "плов",
          "uka"
        ],
        "c": 3
      },
      {
        "q": "“uka” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "сегодня",
          "младший брат",
          "вечер",
          "утро"
        ],
        "c": 1
      },
      {
        "q": "“singil” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "дверь",
          "младшая сестра",
          "дом",
          "комната"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “singil” ma’nosini bildiradi?",
        "a": [
          "младшая сестра",
          "молоко",
          "вода",
          "хлеб"
        ],
        "c": 0
      },
      {
        "q": "“младшая сестра” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "singil",
          "чай",
          "плов",
          "картофель"
        ],
        "c": 0
      },
      {
        "q": "“singil” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "вечер",
          "завтра",
          "сегодня",
          "младшая сестра"
        ],
        "c": 3
      },
      {
        "q": "“uy” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "комната",
          "окно",
          "дом",
          "дверь"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “uy” ma’nosini bildiradi?",
        "a": [
          "хлеб",
          "молоко",
          "дом",
          "яблоко"
        ],
        "c": 2
      },
      {
        "q": "“дом” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "плов",
          "сок",
          "чай",
          "uy"
        ],
        "c": 3
      },
      {
        "q": "“uy” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "дом",
          "сегодня",
          "завтра",
          "вчера"
        ],
        "c": 0
      },
      {
        "q": "“xona” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "стол",
          "комната",
          "окно",
          "дверь"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “xona” ma’nosini bildiradi?",
        "a": [
          "яблоко",
          "банан",
          "комната",
          "молоко"
        ],
        "c": 2
      },
      {
        "q": "“комната” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "чай",
          "день",
          "сок",
          "xona"
        ],
        "c": 3
      },
      {
        "q": "“xona” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "завтра",
          "один",
          "вчера",
          "комната"
        ],
        "c": 3
      },
      {
        "q": "“eshik” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "окно",
          "стул",
          "стол",
          "дверь"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “eshik” ma’nosini bildiradi?",
        "a": [
          "дверь",
          "виноград",
          "банан",
          "яблоко"
        ],
        "c": 0
      },
      {
        "q": "“дверь” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "ночь",
          "сок",
          "eshik",
          "день"
        ],
        "c": 2
      },
      {
        "q": "“eshik” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "два",
          "дверь",
          "вчера",
          "один"
        ],
        "c": 1
      },
      {
        "q": "“deraza” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "окно",
          "стул",
          "стол",
          "кровать"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “deraza” ma’nosini bildiradi?",
        "a": [
          "виноград",
          "окно",
          "банан",
          "морковь"
        ],
        "c": 1
      },
      {
        "q": "“окно” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "утро",
          "ночь",
          "deraza",
          "день"
        ],
        "c": 2
      },
      {
        "q": "“deraza” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "окно",
          "два",
          "привет",
          "один"
        ],
        "c": 0
      },
      {
        "q": "“stol” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "стол",
          "вода",
          "стул",
          "кровать"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “stol” ma’nosini bildiradi?",
        "a": [
          "виноград",
          "морковь",
          "картофель",
          "стол"
        ],
        "c": 3
      },
      {
        "q": "“стол” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "stol",
          "утро",
          "ночь",
          "вечер"
        ],
        "c": 0
      },
      {
        "q": "“stol” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "два",
          "стол",
          "до свидания",
          "привет"
        ],
        "c": 1
      },
      {
        "q": "“stul” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "кровать",
          "хлеб",
          "стул",
          "вода"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “stul” ma’nosini bildiradi?",
        "a": [
          "морковь",
          "плов",
          "картофель",
          "стул"
        ],
        "c": 3
      },
      {
        "q": "“стул” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "утро",
          "сегодня",
          "stul",
          "вечер"
        ],
        "c": 2
      },
      {
        "q": "“stul” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "спасибо",
          "до свидания",
          "стул",
          "привет"
        ],
        "c": 2
      },
      {
        "q": "“karavot” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "молоко",
          "вода",
          "кровать",
          "хлеб"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “karavot” ma’nosini bildiradi?",
        "a": [
          "чай",
          "плов",
          "картофель",
          "кровать"
        ],
        "c": 3
      },
      {
        "q": "“кровать” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "karavot",
          "вечер",
          "завтра",
          "сегодня"
        ],
        "c": 0
      },
      {
        "q": "“karavot” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "пожалуйста",
          "до свидания",
          "кровать",
          "спасибо"
        ],
        "c": 2
      },
      {
        "q": "“suv” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "яблоко",
          "вода",
          "молоко",
          "хлеб"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “suv” ma’nosini bildiradi?",
        "a": [
          "плов",
          "чай",
          "вода",
          "сок"
        ],
        "c": 2
      },
      {
        "q": "“вода” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "завтра",
          "вчера",
          "suv",
          "сегодня"
        ],
        "c": 2
      },
      {
        "q": "“suv” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "вода",
          "спасибо",
          "да",
          "пожалуйста"
        ],
        "c": 0
      },
      {
        "q": "“non” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "банан",
          "молоко",
          "яблоко",
          "хлеб"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “non” ma’nosini bildiradi?",
        "a": [
          "сок",
          "чай",
          "день",
          "хлеб"
        ],
        "c": 3
      },
      {
        "q": "“хлеб” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "вчера",
          "один",
          "завтра",
          "non"
        ],
        "c": 3
      },
      {
        "q": "“non” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "хлеб",
          "пожалуйста",
          "да",
          "нет"
        ],
        "c": 0
      },
      {
        "q": "“sut” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "молоко",
          "виноград",
          "яблоко",
          "банан"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “sut” ma’nosini bildiradi?",
        "a": [
          "сок",
          "ночь",
          "день",
          "молоко"
        ],
        "c": 3
      },
      {
        "q": "“молоко” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "sut",
          "два",
          "вчера",
          "один"
        ],
        "c": 0
      },
      {
        "q": "“sut” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "молоко",
          "нет",
          "да",
          "книга"
        ],
        "c": 0
      },
      {
        "q": "“olma” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "банан",
          "яблоко",
          "морковь",
          "виноград"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “olma” ma’nosini bildiradi?",
        "a": [
          "день",
          "утро",
          "яблоко",
          "ночь"
        ],
        "c": 2
      },
      {
        "q": "“яблоко” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "один",
          "olma",
          "два",
          "привет"
        ],
        "c": 1
      },
      {
        "q": "“olma” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "тетрадь",
          "нет",
          "яблоко",
          "книга"
        ],
        "c": 2
      },
      {
        "q": "“banan” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "банан",
          "морковь",
          "картофель",
          "виноград"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “banan” ma’nosini bildiradi?",
        "a": [
          "вечер",
          "ночь",
          "утро",
          "банан"
        ],
        "c": 3
      },
      {
        "q": "“банан” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "banan",
          "до свидания",
          "два",
          "привет"
        ],
        "c": 0
      },
      {
        "q": "“banan” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "банан",
          "книга",
          "тетрадь",
          "карандаш"
        ],
        "c": 0
      },
      {
        "q": "“uzum” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "плов",
          "виноград",
          "морковь",
          "картофель"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “uzum” ma’nosini bildiradi?",
        "a": [
          "утро",
          "сегодня",
          "виноград",
          "вечер"
        ],
        "c": 2
      },
      {
        "q": "“виноград” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "привет",
          "спасибо",
          "uzum",
          "до свидания"
        ],
        "c": 2
      },
      {
        "q": "“uzum” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "ручка",
          "карандаш",
          "тетрадь",
          "виноград"
        ],
        "c": 3
      },
      {
        "q": "“sabzi” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "морковь",
          "плов",
          "картофель",
          "чай"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “sabzi” ma’nosini bildiradi?",
        "a": [
          "сегодня",
          "завтра",
          "морковь",
          "вечер"
        ],
        "c": 2
      },
      {
        "q": "“морковь” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "sabzi",
          "спасибо",
          "пожалуйста",
          "до свидания"
        ],
        "c": 0
      },
      {
        "q": "“sabzi” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "морковь",
          "карандаш",
          "ручка",
          "сумка"
        ],
        "c": 0
      },
      {
        "q": "“kartoshka” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "чай",
          "плов",
          "картофель",
          "сок"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “kartoshka” ma’nosini bildiradi?",
        "a": [
          "завтра",
          "картофель",
          "сегодня",
          "вчера"
        ],
        "c": 1
      },
      {
        "q": "“картофель” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "kartoshka",
          "спасибо",
          "да",
          "пожалуйста"
        ],
        "c": 0
      },
      {
        "q": "“kartoshka” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "школа",
          "картофель",
          "ручка",
          "сумка"
        ],
        "c": 1
      },
      {
        "q": "“osh” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "плов",
          "день",
          "чай",
          "сок"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “osh” ma’nosini bildiradi?",
        "a": [
          "один",
          "плов",
          "завтра",
          "вчера"
        ],
        "c": 1
      },
      {
        "q": "“плов” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "osh",
          "пожалуйста",
          "нет",
          "да"
        ],
        "c": 0
      },
      {
        "q": "“osh” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "класс",
          "плов",
          "школа",
          "сумка"
        ],
        "c": 1
      },
      {
        "q": "“choy” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "день",
          "сок",
          "ночь",
          "чай"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “choy” ma’nosini bildiradi?",
        "a": [
          "один",
          "два",
          "вчера",
          "чай"
        ],
        "c": 3
      },
      {
        "q": "“чай” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "нет",
          "да",
          "choy",
          "книга"
        ],
        "c": 2
      },
      {
        "q": "“choy” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "класс",
          "учитель",
          "чай",
          "школа"
        ],
        "c": 2
      },
      {
        "q": "“sharbat” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "утро",
          "сок",
          "ночь",
          "день"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “sharbat” ma’nosini bildiradi?",
        "a": [
          "привет",
          "один",
          "сок",
          "два"
        ],
        "c": 2
      },
      {
        "q": "“сок” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "тетрадь",
          "нет",
          "sharbat",
          "книга"
        ],
        "c": 2
      },
      {
        "q": "“sharbat” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "сок",
          "учитель",
          "ученик",
          "класс"
        ],
        "c": 0
      },
      {
        "q": "“kun” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "ночь",
          "утро",
          "день",
          "вечер"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “kun” ma’nosini bildiradi?",
        "a": [
          "до свидания",
          "два",
          "день",
          "привет"
        ],
        "c": 2
      },
      {
        "q": "“день” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "карандаш",
          "книга",
          "тетрадь",
          "kun"
        ],
        "c": 3
      },
      {
        "q": "“kun” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "день",
          "ученик",
          "учитель",
          "друг"
        ],
        "c": 0
      },
      {
        "q": "“tun” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "сегодня",
          "утро",
          "ночь",
          "вечер"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “tun” ma’nosini bildiradi?",
        "a": [
          "привет",
          "спасибо",
          "до свидания",
          "ночь"
        ],
        "c": 3
      },
      {
        "q": "“ночь” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "ручка",
          "tun",
          "карандаш",
          "тетрадь"
        ],
        "c": 1
      },
      {
        "q": "“tun” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "ночь",
          "ученик",
          "семья",
          "друг"
        ],
        "c": 0
      },
      {
        "q": "“ertalab” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "сегодня",
          "вечер",
          "утро",
          "завтра"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “ertalab” ma’nosini bildiradi?",
        "a": [
          "пожалуйста",
          "до свидания",
          "спасибо",
          "утро"
        ],
        "c": 3
      },
      {
        "q": "“утро” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "ertalab",
          "сумка",
          "карандаш",
          "ручка"
        ],
        "c": 0
      },
      {
        "q": "“ertalab” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "утро",
          "мама",
          "семья",
          "друг"
        ],
        "c": 0
      },
      {
        "q": "“kechqurun” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "завтра",
          "вчера",
          "вечер",
          "сегодня"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “kechqurun” ma’nosini bildiradi?",
        "a": [
          "спасибо",
          "да",
          "вечер",
          "пожалуйста"
        ],
        "c": 2
      },
      {
        "q": "“вечер” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "ручка",
          "школа",
          "kechqurun",
          "сумка"
        ],
        "c": 2
      },
      {
        "q": "“kechqurun” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "вечер",
          "папа",
          "мама",
          "семья"
        ],
        "c": 0
      },
      {
        "q": "“bugun” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "сегодня",
          "завтра",
          "один",
          "вчера"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “bugun” ma’nosini bildiradi?",
        "a": [
          "пожалуйста",
          "нет",
          "сегодня",
          "да"
        ],
        "c": 2
      },
      {
        "q": "“сегодня” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "bugun",
          "класс",
          "школа",
          "сумка"
        ],
        "c": 0
      },
      {
        "q": "“bugun” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "сегодня",
          "папа",
          "старший брат",
          "мама"
        ],
        "c": 0
      },
      {
        "q": "“ertaga” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "завтра",
          "два",
          "один",
          "вчера"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “ertaga” ma’nosini bildiradi?",
        "a": [
          "завтра",
          "книга",
          "да",
          "нет"
        ],
        "c": 0
      },
      {
        "q": "“завтра” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "ertaga",
          "класс",
          "школа",
          "учитель"
        ],
        "c": 0
      },
      {
        "q": "“ertaga” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "старший брат",
          "папа",
          "завтра",
          "старшая сестра"
        ],
        "c": 2
      },
      {
        "q": "“kecha” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "вчера",
          "два",
          "привет",
          "один"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “kecha” ma’nosini bildiradi?",
        "a": [
          "нет",
          "книга",
          "вчера",
          "тетрадь"
        ],
        "c": 2
      },
      {
        "q": "“вчера” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "kecha",
          "ученик",
          "учитель",
          "класс"
        ],
        "c": 0
      },
      {
        "q": "“kecha” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "старший брат",
          "младший брат",
          "старшая сестра",
          "вчера"
        ],
        "c": 3
      },
      {
        "q": "“bir” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "привет",
          "до свидания",
          "один",
          "два"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “bir” ma’nosini bildiradi?",
        "a": [
          "один",
          "книга",
          "тетрадь",
          "карандаш"
        ],
        "c": 0
      },
      {
        "q": "“один” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "учитель",
          "bir",
          "друг",
          "ученик"
        ],
        "c": 1
      },
      {
        "q": "“bir” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "младшая сестра",
          "один",
          "старшая сестра",
          "младший брат"
        ],
        "c": 1
      },
      {
        "q": "“ikki” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "спасибо",
          "до свидания",
          "два",
          "привет"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “ikki” ma’nosini bildiradi?",
        "a": [
          "карандаш",
          "ручка",
          "тетрадь",
          "два"
        ],
        "c": 3
      },
      {
        "q": "“два” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "семья",
          "друг",
          "ikki",
          "ученик"
        ],
        "c": 2
      },
      {
        "q": "“ikki” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "младшая сестра",
          "два",
          "дом",
          "младший брат"
        ],
        "c": 1
      }
    ],
    "Ingliz tili": [
      {
        "q": "“salom” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "please",
          "goodbye",
          "thank you",
          "hello"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “salom” ma’nosini bildiradi?",
        "a": [
          "bag",
          "hello",
          "pen",
          "pencil"
        ],
        "c": 1
      },
      {
        "q": "“hello” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "salom",
          "friend",
          "mother",
          "family"
        ],
        "c": 0
      },
      {
        "q": "“salom” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "house",
          "room",
          "younger sister",
          "hello"
        ],
        "c": 3
      },
      {
        "q": "“xayr” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "please",
          "thank you",
          "yes",
          "goodbye"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “xayr” ma’nosini bildiradi?",
        "a": [
          "goodbye",
          "school",
          "bag",
          "pen"
        ],
        "c": 0
      },
      {
        "q": "“goodbye” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "father",
          "xayr",
          "family",
          "mother"
        ],
        "c": 1
      },
      {
        "q": "“xayr” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "house",
          "goodbye",
          "door",
          "room"
        ],
        "c": 1
      },
      {
        "q": "“rahmat” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "please",
          "yes",
          "thank you",
          "no"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “rahmat” ma’nosini bildiradi?",
        "a": [
          "school",
          "bag",
          "classroom",
          "thank you"
        ],
        "c": 3
      },
      {
        "q": "“thank you” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "father",
          "rahmat",
          "mother",
          "older brother"
        ],
        "c": 1
      },
      {
        "q": "“rahmat” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "room",
          "thank you",
          "window",
          "door"
        ],
        "c": 1
      },
      {
        "q": "“iltimos” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "book",
          "please",
          "no",
          "yes"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “iltimos” ma’nosini bildiradi?",
        "a": [
          "please",
          "teacher",
          "classroom",
          "school"
        ],
        "c": 0
      },
      {
        "q": "“please” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "older brother",
          "iltimos",
          "older sister",
          "father"
        ],
        "c": 1
      },
      {
        "q": "“iltimos” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "please",
          "door",
          "table",
          "window"
        ],
        "c": 0
      },
      {
        "q": "“ha” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "book",
          "yes",
          "notebook",
          "no"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “ha” ma’nosini bildiradi?",
        "a": [
          "yes",
          "teacher",
          "classroom",
          "student"
        ],
        "c": 0
      },
      {
        "q": "“yes” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "older brother",
          "older sister",
          "ha",
          "younger brother"
        ],
        "c": 2
      },
      {
        "q": "“ha” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "table",
          "chair",
          "yes",
          "window"
        ],
        "c": 2
      },
      {
        "q": "“yo‘q” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "book",
          "no",
          "notebook",
          "pencil"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “yo‘q” ma’nosini bildiradi?",
        "a": [
          "teacher",
          "no",
          "student",
          "friend"
        ],
        "c": 1
      },
      {
        "q": "“no” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "younger sister",
          "yo‘q",
          "younger brother",
          "older sister"
        ],
        "c": 1
      },
      {
        "q": "“yo‘q” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "no",
          "chair",
          "bed",
          "table"
        ],
        "c": 0
      },
      {
        "q": "“kitob” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "pen",
          "book",
          "pencil",
          "notebook"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “kitob” ma’nosini bildiradi?",
        "a": [
          "book",
          "family",
          "student",
          "friend"
        ],
        "c": 0
      },
      {
        "q": "“book” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "younger sister",
          "house",
          "younger brother",
          "kitob"
        ],
        "c": 3
      },
      {
        "q": "“kitob” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "chair",
          "bed",
          "book",
          "water"
        ],
        "c": 2
      },
      {
        "q": "“daftar” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "pen",
          "pencil",
          "bag",
          "notebook"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “daftar” ma’nosini bildiradi?",
        "a": [
          "family",
          "notebook",
          "mother",
          "friend"
        ],
        "c": 1
      },
      {
        "q": "“notebook” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "room",
          "daftar",
          "house",
          "younger sister"
        ],
        "c": 1
      },
      {
        "q": "“daftar” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "notebook",
          "water",
          "bed",
          "bread"
        ],
        "c": 0
      },
      {
        "q": "“qalam” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "pen",
          "bag",
          "pencil",
          "school"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “qalam” ma’nosini bildiradi?",
        "a": [
          "family",
          "father",
          "mother",
          "pencil"
        ],
        "c": 3
      },
      {
        "q": "“pencil” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "door",
          "room",
          "qalam",
          "house"
        ],
        "c": 2
      },
      {
        "q": "“qalam” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "pencil",
          "bread",
          "milk",
          "water"
        ],
        "c": 0
      },
      {
        "q": "“ruchka” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "school",
          "pen",
          "classroom",
          "bag"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “ruchka” ma’nosini bildiradi?",
        "a": [
          "mother",
          "pen",
          "father",
          "older brother"
        ],
        "c": 1
      },
      {
        "q": "“pen” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "window",
          "room",
          "door",
          "ruchka"
        ],
        "c": 3
      },
      {
        "q": "“ruchka” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "milk",
          "pen",
          "bread",
          "apple"
        ],
        "c": 1
      },
      {
        "q": "“sumka” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "teacher",
          "school",
          "classroom",
          "bag"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “sumka” ma’nosini bildiradi?",
        "a": [
          "older sister",
          "father",
          "bag",
          "older brother"
        ],
        "c": 2
      },
      {
        "q": "“bag” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "window",
          "sumka",
          "door",
          "table"
        ],
        "c": 1
      },
      {
        "q": "“sumka” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "milk",
          "apple",
          "banana",
          "bag"
        ],
        "c": 3
      },
      {
        "q": "“maktab” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "school",
          "classroom",
          "student",
          "teacher"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “maktab” ma’nosini bildiradi?",
        "a": [
          "older brother",
          "older sister",
          "school",
          "younger brother"
        ],
        "c": 2
      },
      {
        "q": "“school” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "window",
          "maktab",
          "chair",
          "table"
        ],
        "c": 1
      },
      {
        "q": "“maktab” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "school",
          "apple",
          "grapes",
          "banana"
        ],
        "c": 0
      },
      {
        "q": "“sinf” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "teacher",
          "classroom",
          "student",
          "friend"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “sinf” ma’nosini bildiradi?",
        "a": [
          "younger sister",
          "classroom",
          "older sister",
          "younger brother"
        ],
        "c": 1
      },
      {
        "q": "“classroom” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "table",
          "bed",
          "chair",
          "sinf"
        ],
        "c": 3
      },
      {
        "q": "“sinf” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "banana",
          "classroom",
          "grapes",
          "carrot"
        ],
        "c": 1
      },
      {
        "q": "“o‘qituvchi” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "student",
          "friend",
          "family",
          "teacher"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “o‘qituvchi” ma’nosini bildiradi?",
        "a": [
          "younger brother",
          "teacher",
          "younger sister",
          "house"
        ],
        "c": 1
      },
      {
        "q": "“teacher” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "bed",
          "o‘qituvchi",
          "chair",
          "water"
        ],
        "c": 1
      },
      {
        "q": "“o‘qituvchi” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "carrot",
          "teacher",
          "potato",
          "grapes"
        ],
        "c": 1
      },
      {
        "q": "“o‘quvchi” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "friend",
          "mother",
          "family",
          "student"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “o‘quvchi” ma’nosini bildiradi?",
        "a": [
          "room",
          "house",
          "student",
          "younger sister"
        ],
        "c": 2
      },
      {
        "q": "“student” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "bed",
          "water",
          "bread",
          "o‘quvchi"
        ],
        "c": 3
      },
      {
        "q": "“o‘quvchi” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "student",
          "rice pilaf",
          "potato",
          "carrot"
        ],
        "c": 0
      },
      {
        "q": "“do‘st” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "family",
          "father",
          "mother",
          "friend"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “do‘st” ma’nosini bildiradi?",
        "a": [
          "house",
          "friend",
          "door",
          "room"
        ],
        "c": 1
      },
      {
        "q": "“friend” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "water",
          "do‘st",
          "milk",
          "bread"
        ],
        "c": 1
      },
      {
        "q": "“do‘st” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "rice pilaf",
          "tea",
          "friend",
          "potato"
        ],
        "c": 2
      },
      {
        "q": "“oila” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "older brother",
          "family",
          "mother",
          "father"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “oila” ma’nosini bildiradi?",
        "a": [
          "family",
          "window",
          "door",
          "room"
        ],
        "c": 0
      },
      {
        "q": "“family” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "bread",
          "apple",
          "milk",
          "oila"
        ],
        "c": 3
      },
      {
        "q": "“oila” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "juice",
          "tea",
          "family",
          "rice pilaf"
        ],
        "c": 2
      },
      {
        "q": "“ona” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "mother",
          "father",
          "older brother",
          "older sister"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “ona” ma’nosini bildiradi?",
        "a": [
          "window",
          "door",
          "mother",
          "table"
        ],
        "c": 2
      },
      {
        "q": "“mother” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "ona",
          "apple",
          "milk",
          "banana"
        ],
        "c": 0
      },
      {
        "q": "“ona” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "mother",
          "juice",
          "day",
          "tea"
        ],
        "c": 0
      },
      {
        "q": "“ota” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "father",
          "older sister",
          "older brother",
          "younger brother"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “ota” ma’nosini bildiradi?",
        "a": [
          "father",
          "table",
          "window",
          "chair"
        ],
        "c": 0
      },
      {
        "q": "“father” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "ota",
          "grapes",
          "banana",
          "apple"
        ],
        "c": 0
      },
      {
        "q": "“ota” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "juice",
          "father",
          "day",
          "night"
        ],
        "c": 1
      },
      {
        "q": "“aka” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "younger brother",
          "older brother",
          "younger sister",
          "older sister"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “aka” ma’nosini bildiradi?",
        "a": [
          "table",
          "chair",
          "older brother",
          "bed"
        ],
        "c": 2
      },
      {
        "q": "“older brother” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "banana",
          "grapes",
          "carrot",
          "aka"
        ],
        "c": 3
      },
      {
        "q": "“aka” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "day",
          "older brother",
          "morning",
          "night"
        ],
        "c": 1
      },
      {
        "q": "“opa” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "older sister",
          "younger brother",
          "house",
          "younger sister"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “opa” ma’nosini bildiradi?",
        "a": [
          "older sister",
          "chair",
          "bed",
          "water"
        ],
        "c": 0
      },
      {
        "q": "“older sister” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "carrot",
          "potato",
          "grapes",
          "opa"
        ],
        "c": 3
      },
      {
        "q": "“opa” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "morning",
          "night",
          "evening",
          "older sister"
        ],
        "c": 3
      },
      {
        "q": "“uka” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "room",
          "younger sister",
          "younger brother",
          "house"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “uka” ma’nosini bildiradi?",
        "a": [
          "water",
          "bread",
          "younger brother",
          "bed"
        ],
        "c": 2
      },
      {
        "q": "“younger brother” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "rice pilaf",
          "carrot",
          "uka",
          "potato"
        ],
        "c": 2
      },
      {
        "q": "“uka” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "evening",
          "younger brother",
          "today",
          "morning"
        ],
        "c": 1
      },
      {
        "q": "“singil” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "door",
          "younger sister",
          "house",
          "room"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “singil” ma’nosini bildiradi?",
        "a": [
          "bread",
          "water",
          "milk",
          "younger sister"
        ],
        "c": 3
      },
      {
        "q": "“younger sister” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "rice pilaf",
          "singil",
          "tea",
          "potato"
        ],
        "c": 1
      },
      {
        "q": "“singil” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "younger sister",
          "evening",
          "tomorrow",
          "today"
        ],
        "c": 0
      },
      {
        "q": "“uy” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "room",
          "house",
          "door",
          "window"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “uy” ma’nosini bildiradi?",
        "a": [
          "milk",
          "house",
          "bread",
          "apple"
        ],
        "c": 1
      },
      {
        "q": "“house” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "rice pilaf",
          "uy",
          "tea",
          "juice"
        ],
        "c": 1
      },
      {
        "q": "“uy” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "yesterday",
          "today",
          "house",
          "tomorrow"
        ],
        "c": 2
      },
      {
        "q": "“xona” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "table",
          "room",
          "door",
          "window"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “xona” ma’nosini bildiradi?",
        "a": [
          "banana",
          "milk",
          "apple",
          "room"
        ],
        "c": 3
      },
      {
        "q": "“room” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "day",
          "xona",
          "tea",
          "juice"
        ],
        "c": 1
      },
      {
        "q": "“xona” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "room",
          "yesterday",
          "tomorrow",
          "one"
        ],
        "c": 0
      },
      {
        "q": "“eshik” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "chair",
          "table",
          "window",
          "door"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “eshik” ma’nosini bildiradi?",
        "a": [
          "banana",
          "apple",
          "grapes",
          "door"
        ],
        "c": 3
      },
      {
        "q": "“door” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "night",
          "day",
          "juice",
          "eshik"
        ],
        "c": 3
      },
      {
        "q": "“eshik” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "two",
          "yesterday",
          "one",
          "door"
        ],
        "c": 3
      },
      {
        "q": "“deraza” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "bed",
          "window",
          "chair",
          "table"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “deraza” ma’nosini bildiradi?",
        "a": [
          "window",
          "carrot",
          "grapes",
          "banana"
        ],
        "c": 0
      },
      {
        "q": "“window” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "morning",
          "deraza",
          "day",
          "night"
        ],
        "c": 1
      },
      {
        "q": "“deraza” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "two",
          "hello",
          "one",
          "window"
        ],
        "c": 3
      },
      {
        "q": "“stol” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "bed",
          "water",
          "chair",
          "table"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “stol” ma’nosini bildiradi?",
        "a": [
          "grapes",
          "potato",
          "carrot",
          "table"
        ],
        "c": 3
      },
      {
        "q": "“table” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "evening",
          "morning",
          "stol",
          "night"
        ],
        "c": 2
      },
      {
        "q": "“stol” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "goodbye",
          "two",
          "table",
          "hello"
        ],
        "c": 2
      },
      {
        "q": "“stul” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "water",
          "bed",
          "chair",
          "bread"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “stul” ma’nosini bildiradi?",
        "a": [
          "rice pilaf",
          "carrot",
          "chair",
          "potato"
        ],
        "c": 2
      },
      {
        "q": "“chair” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "morning",
          "today",
          "evening",
          "stul"
        ],
        "c": 3
      },
      {
        "q": "“stul” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "goodbye",
          "thank you",
          "chair",
          "hello"
        ],
        "c": 2
      },
      {
        "q": "“karavot” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "bed",
          "water",
          "bread",
          "milk"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “karavot” ma’nosini bildiradi?",
        "a": [
          "tea",
          "potato",
          "rice pilaf",
          "bed"
        ],
        "c": 3
      },
      {
        "q": "“bed” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "tomorrow",
          "evening",
          "today",
          "karavot"
        ],
        "c": 3
      },
      {
        "q": "“karavot” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "please",
          "bed",
          "goodbye",
          "thank you"
        ],
        "c": 1
      },
      {
        "q": "“suv” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "milk",
          "bread",
          "water",
          "apple"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “suv” ma’nosini bildiradi?",
        "a": [
          "juice",
          "water",
          "tea",
          "rice pilaf"
        ],
        "c": 1
      },
      {
        "q": "“water” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "today",
          "suv",
          "tomorrow",
          "yesterday"
        ],
        "c": 1
      },
      {
        "q": "“suv” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "yes",
          "please",
          "thank you",
          "water"
        ],
        "c": 3
      },
      {
        "q": "“non” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "milk",
          "banana",
          "bread",
          "apple"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “non” ma’nosini bildiradi?",
        "a": [
          "day",
          "juice",
          "tea",
          "bread"
        ],
        "c": 3
      },
      {
        "q": "“bread” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "one",
          "tomorrow",
          "yesterday",
          "non"
        ],
        "c": 3
      },
      {
        "q": "“non” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "yes",
          "bread",
          "please",
          "no"
        ],
        "c": 1
      },
      {
        "q": "“sut” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "milk",
          "banana",
          "apple",
          "grapes"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “sut” ma’nosini bildiradi?",
        "a": [
          "juice",
          "milk",
          "night",
          "day"
        ],
        "c": 1
      },
      {
        "q": "“milk” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "sut",
          "one",
          "two",
          "yesterday"
        ],
        "c": 0
      },
      {
        "q": "“sut” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "yes",
          "book",
          "milk",
          "no"
        ],
        "c": 2
      },
      {
        "q": "“olma” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "apple",
          "banana",
          "grapes",
          "carrot"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “olma” ma’nosini bildiradi?",
        "a": [
          "apple",
          "night",
          "day",
          "morning"
        ],
        "c": 0
      },
      {
        "q": "“apple” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "two",
          "one",
          "olma",
          "hello"
        ],
        "c": 2
      },
      {
        "q": "“olma” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "apple",
          "no",
          "book",
          "notebook"
        ],
        "c": 0
      },
      {
        "q": "“banan” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "carrot",
          "banana",
          "grapes",
          "potato"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “banan” ma’nosini bildiradi?",
        "a": [
          "night",
          "banana",
          "morning",
          "evening"
        ],
        "c": 1
      },
      {
        "q": "“banana” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "banan",
          "two",
          "goodbye",
          "hello"
        ],
        "c": 0
      },
      {
        "q": "“banan” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "pencil",
          "notebook",
          "book",
          "banana"
        ],
        "c": 3
      },
      {
        "q": "“uzum” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "carrot",
          "grapes",
          "rice pilaf",
          "potato"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “uzum” ma’nosini bildiradi?",
        "a": [
          "evening",
          "today",
          "morning",
          "grapes"
        ],
        "c": 3
      },
      {
        "q": "“grapes” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "uzum",
          "goodbye",
          "thank you",
          "hello"
        ],
        "c": 0
      },
      {
        "q": "“uzum” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "pen",
          "notebook",
          "grapes",
          "pencil"
        ],
        "c": 2
      },
      {
        "q": "“sabzi” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "tea",
          "potato",
          "carrot",
          "rice pilaf"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “sabzi” ma’nosini bildiradi?",
        "a": [
          "today",
          "carrot",
          "tomorrow",
          "evening"
        ],
        "c": 1
      },
      {
        "q": "“carrot” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "goodbye",
          "please",
          "thank you",
          "sabzi"
        ],
        "c": 3
      },
      {
        "q": "“sabzi” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "carrot",
          "pen",
          "pencil",
          "bag"
        ],
        "c": 0
      },
      {
        "q": "“kartoshka” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "rice pilaf",
          "tea",
          "potato",
          "juice"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “kartoshka” ma’nosini bildiradi?",
        "a": [
          "yesterday",
          "tomorrow",
          "potato",
          "today"
        ],
        "c": 2
      },
      {
        "q": "“potato” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "yes",
          "please",
          "thank you",
          "kartoshka"
        ],
        "c": 3
      },
      {
        "q": "“kartoshka” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "bag",
          "potato",
          "pen",
          "school"
        ],
        "c": 1
      },
      {
        "q": "“osh” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "tea",
          "rice pilaf",
          "juice",
          "day"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “osh” ma’nosini bildiradi?",
        "a": [
          "rice pilaf",
          "yesterday",
          "one",
          "tomorrow"
        ],
        "c": 0
      },
      {
        "q": "“rice pilaf” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "osh",
          "yes",
          "no",
          "please"
        ],
        "c": 0
      },
      {
        "q": "“osh” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "rice pilaf",
          "classroom",
          "school",
          "bag"
        ],
        "c": 0
      },
      {
        "q": "“choy” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "night",
          "juice",
          "day",
          "tea"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “choy” ma’nosini bildiradi?",
        "a": [
          "yesterday",
          "tea",
          "one",
          "two"
        ],
        "c": 1
      },
      {
        "q": "“tea” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "choy",
          "book",
          "yes",
          "no"
        ],
        "c": 0
      },
      {
        "q": "“choy” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "tea",
          "teacher",
          "classroom",
          "school"
        ],
        "c": 0
      },
      {
        "q": "“sharbat” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "day",
          "juice",
          "night",
          "morning"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “sharbat” ma’nosini bildiradi?",
        "a": [
          "two",
          "one",
          "juice",
          "hello"
        ],
        "c": 2
      },
      {
        "q": "“juice” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "book",
          "sharbat",
          "no",
          "notebook"
        ],
        "c": 1
      },
      {
        "q": "“sharbat” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "juice",
          "classroom",
          "student",
          "teacher"
        ],
        "c": 0
      },
      {
        "q": "“kun” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "day",
          "night",
          "morning",
          "evening"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “kun” ma’nosini bildiradi?",
        "a": [
          "goodbye",
          "day",
          "two",
          "hello"
        ],
        "c": 1
      },
      {
        "q": "“day” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "book",
          "pencil",
          "kun",
          "notebook"
        ],
        "c": 2
      },
      {
        "q": "“kun” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "friend",
          "teacher",
          "student",
          "day"
        ],
        "c": 3
      },
      {
        "q": "“tun” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "morning",
          "night",
          "today",
          "evening"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “tun” ma’nosini bildiradi?",
        "a": [
          "hello",
          "goodbye",
          "night",
          "thank you"
        ],
        "c": 2
      },
      {
        "q": "“night” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "pen",
          "notebook",
          "tun",
          "pencil"
        ],
        "c": 2
      },
      {
        "q": "“tun” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "night",
          "family",
          "student",
          "friend"
        ],
        "c": 0
      },
      {
        "q": "“ertalab” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "evening",
          "morning",
          "tomorrow",
          "today"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “ertalab” ma’nosini bildiradi?",
        "a": [
          "morning",
          "goodbye",
          "thank you",
          "please"
        ],
        "c": 0
      },
      {
        "q": "“morning” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "ertalab",
          "bag",
          "pencil",
          "pen"
        ],
        "c": 0
      },
      {
        "q": "“ertalab” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "mother",
          "friend",
          "family",
          "morning"
        ],
        "c": 3
      },
      {
        "q": "“kechqurun” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "evening",
          "tomorrow",
          "yesterday",
          "today"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “kechqurun” ma’nosini bildiradi?",
        "a": [
          "please",
          "evening",
          "thank you",
          "yes"
        ],
        "c": 1
      },
      {
        "q": "“evening” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "school",
          "kechqurun",
          "bag",
          "pen"
        ],
        "c": 1
      },
      {
        "q": "“kechqurun” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "father",
          "evening",
          "family",
          "mother"
        ],
        "c": 1
      },
      {
        "q": "“bugun” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "yesterday",
          "tomorrow",
          "today",
          "one"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “bugun” ma’nosini bildiradi?",
        "a": [
          "no",
          "yes",
          "today",
          "please"
        ],
        "c": 2
      },
      {
        "q": "“today” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "classroom",
          "bugun",
          "bag",
          "school"
        ],
        "c": 1
      },
      {
        "q": "“bugun” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "father",
          "today",
          "older brother",
          "mother"
        ],
        "c": 1
      },
      {
        "q": "“ertaga” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "one",
          "tomorrow",
          "two",
          "yesterday"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “ertaga” ma’nosini bildiradi?",
        "a": [
          "yes",
          "book",
          "no",
          "tomorrow"
        ],
        "c": 3
      },
      {
        "q": "“tomorrow” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "teacher",
          "school",
          "classroom",
          "ertaga"
        ],
        "c": 3
      },
      {
        "q": "“ertaga” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "tomorrow",
          "older brother",
          "older sister",
          "father"
        ],
        "c": 0
      },
      {
        "q": "“kecha” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "hello",
          "yesterday",
          "one",
          "two"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “kecha” ma’nosini bildiradi?",
        "a": [
          "yesterday",
          "book",
          "no",
          "notebook"
        ],
        "c": 0
      },
      {
        "q": "“yesterday” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "kecha",
          "teacher",
          "classroom",
          "student"
        ],
        "c": 0
      },
      {
        "q": "“kecha” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "older sister",
          "yesterday",
          "younger brother",
          "older brother"
        ],
        "c": 1
      },
      {
        "q": "“bir” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "two",
          "goodbye",
          "one",
          "hello"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “bir” ma’nosini bildiradi?",
        "a": [
          "notebook",
          "book",
          "one",
          "pencil"
        ],
        "c": 2
      },
      {
        "q": "“one” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "friend",
          "bir",
          "teacher",
          "student"
        ],
        "c": 1
      },
      {
        "q": "“bir” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "one",
          "younger sister",
          "younger brother",
          "older sister"
        ],
        "c": 0
      },
      {
        "q": "“ikki” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "thank you",
          "goodbye",
          "two",
          "hello"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “ikki” ma’nosini bildiradi?",
        "a": [
          "notebook",
          "two",
          "pencil",
          "pen"
        ],
        "c": 1
      },
      {
        "q": "“two” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "friend",
          "ikki",
          "family",
          "student"
        ],
        "c": 1
      },
      {
        "q": "“ikki” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "younger brother",
          "younger sister",
          "house",
          "two"
        ],
        "c": 3
      }
    ]
  },
  "2": {
    "Rus tili": [
      {
        "q": "“ona” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "папа",
          "мама",
          "старшая сестра",
          "старший брат"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “ona” ma’nosini bildiradi?",
        "a": [
          "стол",
          "окно",
          "дверь",
          "мама"
        ],
        "c": 3
      },
      {
        "q": "“мама” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "яблоко",
          "молоко",
          "банан",
          "ona"
        ],
        "c": 3
      },
      {
        "q": "“ona” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "день",
          "мама",
          "сок",
          "чай"
        ],
        "c": 1
      },
      {
        "q": "“ota” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "папа",
          "младший брат",
          "старшая сестра",
          "старший брат"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “ota” ma’nosini bildiradi?",
        "a": [
          "окно",
          "стул",
          "папа",
          "стол"
        ],
        "c": 2
      },
      {
        "q": "“папа” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "яблоко",
          "банан",
          "ota",
          "виноград"
        ],
        "c": 2
      },
      {
        "q": "“ota” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "сок",
          "день",
          "ночь",
          "папа"
        ],
        "c": 3
      },
      {
        "q": "“aka” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "младший брат",
          "младшая сестра",
          "старшая сестра",
          "старший брат"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “aka” ma’nosini bildiradi?",
        "a": [
          "кровать",
          "стол",
          "старший брат",
          "стул"
        ],
        "c": 2
      },
      {
        "q": "“старший брат” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "морковь",
          "виноград",
          "aka",
          "банан"
        ],
        "c": 2
      },
      {
        "q": "“aka” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "утро",
          "старший брат",
          "день",
          "ночь"
        ],
        "c": 1
      },
      {
        "q": "“opa” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "дом",
          "старшая сестра",
          "младшая сестра",
          "младший брат"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “opa” ma’nosini bildiradi?",
        "a": [
          "старшая сестра",
          "вода",
          "кровать",
          "стул"
        ],
        "c": 0
      },
      {
        "q": "“старшая сестра” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "морковь",
          "картофель",
          "виноград",
          "opa"
        ],
        "c": 3
      },
      {
        "q": "“opa” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "старшая сестра",
          "утро",
          "вечер",
          "ночь"
        ],
        "c": 0
      },
      {
        "q": "“uka” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "комната",
          "дом",
          "младшая сестра",
          "младший брат"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “uka” ma’nosini bildiradi?",
        "a": [
          "вода",
          "кровать",
          "младший брат",
          "хлеб"
        ],
        "c": 2
      },
      {
        "q": "“младший брат” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "плов",
          "морковь",
          "картофель",
          "uka"
        ],
        "c": 3
      },
      {
        "q": "“uka” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "сегодня",
          "вечер",
          "младший брат",
          "утро"
        ],
        "c": 2
      },
      {
        "q": "“singil” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "дверь",
          "дом",
          "младшая сестра",
          "комната"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “singil” ma’nosini bildiradi?",
        "a": [
          "вода",
          "младшая сестра",
          "хлеб",
          "молоко"
        ],
        "c": 1
      },
      {
        "q": "“младшая сестра” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "плов",
          "чай",
          "картофель",
          "singil"
        ],
        "c": 3
      },
      {
        "q": "“singil” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "сегодня",
          "младшая сестра",
          "вечер",
          "завтра"
        ],
        "c": 1
      },
      {
        "q": "“uy” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "дом",
          "дверь",
          "комната",
          "окно"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “uy” ma’nosini bildiradi?",
        "a": [
          "молоко",
          "хлеб",
          "яблоко",
          "дом"
        ],
        "c": 3
      },
      {
        "q": "“дом” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "чай",
          "сок",
          "плов",
          "uy"
        ],
        "c": 3
      },
      {
        "q": "“uy” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "дом",
          "завтра",
          "вчера",
          "сегодня"
        ],
        "c": 0
      },
      {
        "q": "“xona” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "комната",
          "дверь",
          "окно",
          "стол"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “xona” ma’nosini bildiradi?",
        "a": [
          "комната",
          "банан",
          "молоко",
          "яблоко"
        ],
        "c": 0
      },
      {
        "q": "“комната” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "день",
          "xona",
          "чай",
          "сок"
        ],
        "c": 1
      },
      {
        "q": "“xona” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "комната",
          "один",
          "вчера",
          "завтра"
        ],
        "c": 0
      },
      {
        "q": "“eshik” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "стул",
          "окно",
          "стол",
          "дверь"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “eshik” ma’nosini bildiradi?",
        "a": [
          "виноград",
          "банан",
          "яблоко",
          "дверь"
        ],
        "c": 3
      },
      {
        "q": "“дверь” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "eshik",
          "ночь",
          "день",
          "сок"
        ],
        "c": 0
      },
      {
        "q": "“eshik” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "вчера",
          "два",
          "один",
          "дверь"
        ],
        "c": 3
      },
      {
        "q": "“deraza” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "кровать",
          "стол",
          "окно",
          "стул"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “deraza” ma’nosini bildiradi?",
        "a": [
          "банан",
          "морковь",
          "виноград",
          "окно"
        ],
        "c": 3
      },
      {
        "q": "“окно” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "утро",
          "день",
          "ночь",
          "deraza"
        ],
        "c": 3
      },
      {
        "q": "“deraza” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "три",
          "окно",
          "один",
          "два"
        ],
        "c": 1
      },
      {
        "q": "“stol” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "стол",
          "кровать",
          "стул",
          "вода"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “stol” ma’nosini bildiradi?",
        "a": [
          "виноград",
          "морковь",
          "стол",
          "картофель"
        ],
        "c": 2
      },
      {
        "q": "“стол” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "ночь",
          "утро",
          "вечер",
          "stol"
        ],
        "c": 3
      },
      {
        "q": "“stol” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "два",
          "стол",
          "четыре",
          "три"
        ],
        "c": 1
      },
      {
        "q": "“stul” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "вода",
          "кровать",
          "хлеб",
          "стул"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “stul” ma’nosini bildiradi?",
        "a": [
          "плов",
          "картофель",
          "стул",
          "морковь"
        ],
        "c": 2
      },
      {
        "q": "“стул” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "вечер",
          "stul",
          "утро",
          "сегодня"
        ],
        "c": 1
      },
      {
        "q": "“stul” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "пять",
          "три",
          "стул",
          "четыре"
        ],
        "c": 2
      },
      {
        "q": "“karavot” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "молоко",
          "хлеб",
          "вода",
          "кровать"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “karavot” ma’nosini bildiradi?",
        "a": [
          "плов",
          "картофель",
          "кровать",
          "чай"
        ],
        "c": 2
      },
      {
        "q": "“кровать” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "сегодня",
          "karavot",
          "вечер",
          "завтра"
        ],
        "c": 1
      },
      {
        "q": "“karavot” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "шесть",
          "кровать",
          "пять",
          "четыре"
        ],
        "c": 1
      },
      {
        "q": "“suv” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "яблоко",
          "хлеб",
          "вода",
          "молоко"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “suv” ma’nosini bildiradi?",
        "a": [
          "плов",
          "сок",
          "чай",
          "вода"
        ],
        "c": 3
      },
      {
        "q": "“вода” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "завтра",
          "suv",
          "вчера",
          "сегодня"
        ],
        "c": 1
      },
      {
        "q": "“suv” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "шесть",
          "семь",
          "вода",
          "пять"
        ],
        "c": 2
      },
      {
        "q": "“non” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "хлеб",
          "банан",
          "молоко",
          "яблоко"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “non” ma’nosini bildiradi?",
        "a": [
          "чай",
          "хлеб",
          "сок",
          "день"
        ],
        "c": 1
      },
      {
        "q": "“хлеб” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "non",
          "вчера",
          "один",
          "завтра"
        ],
        "c": 0
      },
      {
        "q": "“non” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "семь",
          "хлеб",
          "шесть",
          "восемь"
        ],
        "c": 1
      },
      {
        "q": "“sut” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "молоко",
          "яблоко",
          "банан",
          "виноград"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “sut” ma’nosini bildiradi?",
        "a": [
          "сок",
          "день",
          "ночь",
          "молоко"
        ],
        "c": 3
      },
      {
        "q": "“молоко” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "sut",
          "один",
          "два",
          "вчера"
        ],
        "c": 0
      },
      {
        "q": "“sut” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "семь",
          "молоко",
          "девять",
          "восемь"
        ],
        "c": 1
      },
      {
        "q": "“olma” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "банан",
          "яблоко",
          "виноград",
          "морковь"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “olma” ma’nosini bildiradi?",
        "a": [
          "ночь",
          "день",
          "утро",
          "яблоко"
        ],
        "c": 3
      },
      {
        "q": "“яблоко” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "три",
          "olma",
          "один",
          "два"
        ],
        "c": 1
      },
      {
        "q": "“olma” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "восемь",
          "десять",
          "яблоко",
          "девять"
        ],
        "c": 2
      },
      {
        "q": "“banan” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "картофель",
          "виноград",
          "морковь",
          "банан"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “banan” ma’nosini bildiradi?",
        "a": [
          "ночь",
          "вечер",
          "банан",
          "утро"
        ],
        "c": 2
      },
      {
        "q": "“банан” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "banan",
          "два",
          "три",
          "четыре"
        ],
        "c": 0
      },
      {
        "q": "“banan” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "банан",
          "красный",
          "десять",
          "девять"
        ],
        "c": 0
      },
      {
        "q": "“uzum” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "плов",
          "картофель",
          "виноград",
          "морковь"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “uzum” ma’nosini bildiradi?",
        "a": [
          "виноград",
          "утро",
          "вечер",
          "сегодня"
        ],
        "c": 0
      },
      {
        "q": "“виноград” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "четыре",
          "uzum",
          "три",
          "пять"
        ],
        "c": 1
      },
      {
        "q": "“uzum” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "красный",
          "виноград",
          "синий",
          "десять"
        ],
        "c": 1
      },
      {
        "q": "“sabzi” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "картофель",
          "морковь",
          "плов",
          "чай"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “sabzi” ma’nosini bildiradi?",
        "a": [
          "завтра",
          "сегодня",
          "вечер",
          "морковь"
        ],
        "c": 3
      },
      {
        "q": "“морковь” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "шесть",
          "sabzi",
          "пять",
          "четыре"
        ],
        "c": 1
      },
      {
        "q": "“sabzi” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "морковь",
          "красный",
          "зелёный",
          "синий"
        ],
        "c": 0
      },
      {
        "q": "“kartoshka” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "плов",
          "чай",
          "картофель",
          "сок"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “kartoshka” ma’nosini bildiradi?",
        "a": [
          "вчера",
          "картофель",
          "завтра",
          "сегодня"
        ],
        "c": 1
      },
      {
        "q": "“картофель” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "семь",
          "пять",
          "шесть",
          "kartoshka"
        ],
        "c": 3
      },
      {
        "q": "“kartoshka” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "картофель",
          "синий",
          "зелёный",
          "жёлтый"
        ],
        "c": 0
      },
      {
        "q": "“osh” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "сок",
          "день",
          "плов",
          "чай"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “osh” ma’nosini bildiradi?",
        "a": [
          "один",
          "завтра",
          "плов",
          "вчера"
        ],
        "c": 2
      },
      {
        "q": "“плов” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "шесть",
          "восемь",
          "osh",
          "семь"
        ],
        "c": 2
      },
      {
        "q": "“osh” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "жёлтый",
          "белый",
          "зелёный",
          "плов"
        ],
        "c": 3
      },
      {
        "q": "“choy” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "сок",
          "день",
          "чай",
          "ночь"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “choy” ma’nosini bildiradi?",
        "a": [
          "один",
          "чай",
          "два",
          "вчера"
        ],
        "c": 1
      },
      {
        "q": "“чай” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "девять",
          "семь",
          "choy",
          "восемь"
        ],
        "c": 2
      },
      {
        "q": "“choy” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "белый",
          "чёрный",
          "чай",
          "жёлтый"
        ],
        "c": 2
      },
      {
        "q": "“sharbat” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "сок",
          "ночь",
          "день",
          "утро"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “sharbat” ma’nosini bildiradi?",
        "a": [
          "один",
          "сок",
          "три",
          "два"
        ],
        "c": 1
      },
      {
        "q": "“сок” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "восемь",
          "девять",
          "sharbat",
          "десять"
        ],
        "c": 2
      },
      {
        "q": "“sharbat” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "сок",
          "большой",
          "чёрный",
          "белый"
        ],
        "c": 0
      },
      {
        "q": "“kun” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "вечер",
          "утро",
          "день",
          "ночь"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “kun” ma’nosini bildiradi?",
        "a": [
          "день",
          "два",
          "четыре",
          "три"
        ],
        "c": 0
      },
      {
        "q": "“день” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "красный",
          "десять",
          "kun",
          "девять"
        ],
        "c": 2
      },
      {
        "q": "“kun” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "день",
          "чёрный",
          "маленький",
          "большой"
        ],
        "c": 0
      },
      {
        "q": "“tun” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "вечер",
          "ночь",
          "утро",
          "сегодня"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “tun” ma’nosini bildiradi?",
        "a": [
          "четыре",
          "ночь",
          "пять",
          "три"
        ],
        "c": 1
      },
      {
        "q": "“ночь” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "красный",
          "синий",
          "tun",
          "десять"
        ],
        "c": 2
      },
      {
        "q": "“tun” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "большой",
          "маленький",
          "длинный",
          "ночь"
        ],
        "c": 3
      },
      {
        "q": "“ertalab” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "вечер",
          "утро",
          "сегодня",
          "завтра"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “ertalab” ma’nosini bildiradi?",
        "a": [
          "четыре",
          "шесть",
          "утро",
          "пять"
        ],
        "c": 2
      },
      {
        "q": "“утро” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "красный",
          "ertalab",
          "зелёный",
          "синий"
        ],
        "c": 1
      },
      {
        "q": "“ertalab” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "маленький",
          "мама",
          "длинный",
          "утро"
        ],
        "c": 3
      },
      {
        "q": "“kechqurun” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "вчера",
          "завтра",
          "сегодня",
          "вечер"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “kechqurun” ma’nosini bildiradi?",
        "a": [
          "семь",
          "вечер",
          "шесть",
          "пять"
        ],
        "c": 1
      },
      {
        "q": "“вечер” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "жёлтый",
          "синий",
          "зелёный",
          "kechqurun"
        ],
        "c": 3
      },
      {
        "q": "“kechqurun” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "вечер",
          "длинный",
          "мама",
          "папа"
        ],
        "c": 0
      },
      {
        "q": "“bugun” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "завтра",
          "вчера",
          "один",
          "сегодня"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “bugun” ma’nosini bildiradi?",
        "a": [
          "сегодня",
          "восемь",
          "семь",
          "шесть"
        ],
        "c": 0
      },
      {
        "q": "“сегодня” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "bugun",
          "жёлтый",
          "белый",
          "зелёный"
        ],
        "c": 0
      },
      {
        "q": "“bugun” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "папа",
          "сегодня",
          "старший брат",
          "мама"
        ],
        "c": 1
      },
      {
        "q": "“ertaga” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "один",
          "два",
          "вчера",
          "завтра"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “ertaga” ma’nosini bildiradi?",
        "a": [
          "завтра",
          "восемь",
          "семь",
          "девять"
        ],
        "c": 0
      },
      {
        "q": "“завтра” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "ertaga",
          "жёлтый",
          "белый",
          "чёрный"
        ],
        "c": 0
      },
      {
        "q": "“ertaga” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "старшая сестра",
          "папа",
          "завтра",
          "старший брат"
        ],
        "c": 2
      },
      {
        "q": "“kecha” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "два",
          "три",
          "вчера",
          "один"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “kecha” ma’nosini bildiradi?",
        "a": [
          "восемь",
          "вчера",
          "десять",
          "девять"
        ],
        "c": 1
      },
      {
        "q": "“вчера” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "чёрный",
          "белый",
          "kecha",
          "большой"
        ],
        "c": 2
      },
      {
        "q": "“kecha” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "старший брат",
          "старшая сестра",
          "младший брат",
          "вчера"
        ],
        "c": 3
      },
      {
        "q": "“bir” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "один",
          "четыре",
          "два",
          "три"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “bir” ma’nosini bildiradi?",
        "a": [
          "один",
          "девять",
          "красный",
          "десять"
        ],
        "c": 0
      },
      {
        "q": "“один” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "большой",
          "маленький",
          "чёрный",
          "bir"
        ],
        "c": 3
      },
      {
        "q": "“bir” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "младший брат",
          "один",
          "младшая сестра",
          "старшая сестра"
        ],
        "c": 1
      },
      {
        "q": "“ikki” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "четыре",
          "три",
          "два",
          "пять"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “ikki” ma’nosini bildiradi?",
        "a": [
          "красный",
          "десять",
          "два",
          "синий"
        ],
        "c": 2
      },
      {
        "q": "“два” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "ikki",
          "длинный",
          "маленький",
          "большой"
        ],
        "c": 0
      },
      {
        "q": "“ikki” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "два",
          "младший брат",
          "дом",
          "младшая сестра"
        ],
        "c": 0
      },
      {
        "q": "“uch” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "три",
          "четыре",
          "шесть",
          "пять"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “uch” ma’nosini bildiradi?",
        "a": [
          "три",
          "зелёный",
          "синий",
          "красный"
        ],
        "c": 0
      },
      {
        "q": "“три” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "uch",
          "маленький",
          "мама",
          "длинный"
        ],
        "c": 0
      },
      {
        "q": "“uch” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "дом",
          "три",
          "комната",
          "младшая сестра"
        ],
        "c": 1
      },
      {
        "q": "“to‘rt” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "шесть",
          "семь",
          "пять",
          "четыре"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “to‘rt” ma’nosini bildiradi?",
        "a": [
          "четыре",
          "зелёный",
          "синий",
          "жёлтый"
        ],
        "c": 0
      },
      {
        "q": "“четыре” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "длинный",
          "to‘rt",
          "мама",
          "папа"
        ],
        "c": 1
      },
      {
        "q": "“to‘rt” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "дверь",
          "комната",
          "четыре",
          "дом"
        ],
        "c": 2
      },
      {
        "q": "“besh” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "пять",
          "восемь",
          "семь",
          "шесть"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “besh” ma’nosini bildiradi?",
        "a": [
          "белый",
          "жёлтый",
          "зелёный",
          "пять"
        ],
        "c": 3
      },
      {
        "q": "“пять” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "besh",
          "мама",
          "старший брат",
          "папа"
        ],
        "c": 0
      },
      {
        "q": "“besh” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "окно",
          "комната",
          "пять",
          "дверь"
        ],
        "c": 2
      },
      {
        "q": "“olti” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "девять",
          "шесть",
          "восемь",
          "семь"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “olti” ma’nosini bildiradi?",
        "a": [
          "шесть",
          "жёлтый",
          "чёрный",
          "белый"
        ],
        "c": 0
      },
      {
        "q": "“шесть” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "старшая сестра",
          "olti",
          "папа",
          "старший брат"
        ],
        "c": 1
      },
      {
        "q": "“olti” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "дверь",
          "стол",
          "окно",
          "шесть"
        ],
        "c": 3
      },
      {
        "q": "“yetti” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "десять",
          "семь",
          "восемь",
          "девять"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “yetti” ma’nosini bildiradi?",
        "a": [
          "семь",
          "белый",
          "чёрный",
          "большой"
        ],
        "c": 0
      },
      {
        "q": "“семь” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "старшая сестра",
          "yetti",
          "старший брат",
          "младший брат"
        ],
        "c": 1
      },
      {
        "q": "“yetti” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "стол",
          "окно",
          "семь",
          "стул"
        ],
        "c": 2
      },
      {
        "q": "“sakkiz” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "девять",
          "десять",
          "восемь",
          "красный"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “sakkiz” ma’nosini bildiradi?",
        "a": [
          "маленький",
          "большой",
          "восемь",
          "чёрный"
        ],
        "c": 2
      },
      {
        "q": "“восемь” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "старшая сестра",
          "sakkiz",
          "младший брат",
          "младшая сестра"
        ],
        "c": 1
      },
      {
        "q": "“sakkiz” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "стол",
          "восемь",
          "стул",
          "кровать"
        ],
        "c": 1
      },
      {
        "q": "“to‘qqiz” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "десять",
          "красный",
          "девять",
          "синий"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “to‘qqiz” ma’nosini bildiradi?",
        "a": [
          "длинный",
          "большой",
          "маленький",
          "девять"
        ],
        "c": 3
      },
      {
        "q": "“девять” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to‘qqiz",
          "младший брат",
          "младшая сестра",
          "дом"
        ],
        "c": 0
      },
      {
        "q": "“to‘qqiz” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "стул",
          "вода",
          "кровать",
          "девять"
        ],
        "c": 3
      },
      {
        "q": "“o‘n” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "красный",
          "десять",
          "синий",
          "зелёный"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “o‘n” ma’nosini bildiradi?",
        "a": [
          "десять",
          "длинный",
          "маленький",
          "мама"
        ],
        "c": 0
      },
      {
        "q": "“десять” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "o‘n",
          "комната",
          "дом",
          "младшая сестра"
        ],
        "c": 0
      },
      {
        "q": "“o‘n” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "вода",
          "хлеб",
          "кровать",
          "десять"
        ],
        "c": 3
      },
      {
        "q": "“qizil” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "синий",
          "жёлтый",
          "зелёный",
          "красный"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “qizil” ma’nosini bildiradi?",
        "a": [
          "красный",
          "мама",
          "длинный",
          "папа"
        ],
        "c": 0
      },
      {
        "q": "“красный” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "qizil",
          "дом",
          "комната",
          "дверь"
        ],
        "c": 0
      },
      {
        "q": "“qizil” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "красный",
          "хлеб",
          "вода",
          "молоко"
        ],
        "c": 0
      },
      {
        "q": "“ko‘k” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "белый",
          "зелёный",
          "синий",
          "жёлтый"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “ko‘k” ma’nosini bildiradi?",
        "a": [
          "мама",
          "синий",
          "старший брат",
          "папа"
        ],
        "c": 1
      },
      {
        "q": "“синий” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "дверь",
          "ko‘k",
          "комната",
          "окно"
        ],
        "c": 1
      },
      {
        "q": "“ko‘k” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "яблоко",
          "хлеб",
          "синий",
          "молоко"
        ],
        "c": 2
      },
      {
        "q": "“yashil” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "зелёный",
          "чёрный",
          "жёлтый",
          "белый"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “yashil” ma’nosini bildiradi?",
        "a": [
          "папа",
          "старший брат",
          "зелёный",
          "старшая сестра"
        ],
        "c": 2
      },
      {
        "q": "“зелёный” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "yashil",
          "стол",
          "дверь",
          "окно"
        ],
        "c": 0
      },
      {
        "q": "“yashil” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "яблоко",
          "зелёный",
          "банан",
          "молоко"
        ],
        "c": 1
      },
      {
        "q": "“sariq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "чёрный",
          "большой",
          "белый",
          "жёлтый"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “sariq” ma’nosini bildiradi?",
        "a": [
          "старший брат",
          "младший брат",
          "жёлтый",
          "старшая сестра"
        ],
        "c": 2
      },
      {
        "q": "“жёлтый” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "sariq",
          "стул",
          "стол",
          "окно"
        ],
        "c": 0
      },
      {
        "q": "“sariq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "банан",
          "яблоко",
          "жёлтый",
          "виноград"
        ],
        "c": 2
      },
      {
        "q": "“oq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "чёрный",
          "большой",
          "маленький",
          "белый"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “oq” ma’nosini bildiradi?",
        "a": [
          "младшая сестра",
          "младший брат",
          "старшая сестра",
          "белый"
        ],
        "c": 3
      },
      {
        "q": "“белый” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "стул",
          "стол",
          "кровать",
          "oq"
        ],
        "c": 3
      },
      {
        "q": "“oq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "банан",
          "белый",
          "виноград",
          "морковь"
        ],
        "c": 1
      },
      {
        "q": "“qora” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "чёрный",
          "маленький",
          "большой",
          "длинный"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “qora” ma’nosini bildiradi?",
        "a": [
          "чёрный",
          "младший брат",
          "младшая сестра",
          "дом"
        ],
        "c": 0
      },
      {
        "q": "“чёрный” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "стул",
          "кровать",
          "qora",
          "вода"
        ],
        "c": 2
      },
      {
        "q": "“qora” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "морковь",
          "чёрный",
          "виноград",
          "картофель"
        ],
        "c": 1
      },
      {
        "q": "“katta” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "мама",
          "маленький",
          "длинный",
          "большой"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “katta” ma’nosini bildiradi?",
        "a": [
          "дом",
          "младшая сестра",
          "комната",
          "большой"
        ],
        "c": 3
      },
      {
        "q": "“большой” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "katta",
          "хлеб",
          "вода",
          "кровать"
        ],
        "c": 0
      },
      {
        "q": "“katta” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "морковь",
          "картофель",
          "плов",
          "большой"
        ],
        "c": 3
      },
      {
        "q": "“kichik” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "мама",
          "маленький",
          "папа",
          "длинный"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “kichik” ma’nosini bildiradi?",
        "a": [
          "комната",
          "дом",
          "маленький",
          "дверь"
        ],
        "c": 2
      },
      {
        "q": "“маленький” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "хлеб",
          "молоко",
          "вода",
          "kichik"
        ],
        "c": 3
      },
      {
        "q": "“kichik” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "плов",
          "картофель",
          "маленький",
          "чай"
        ],
        "c": 2
      },
      {
        "q": "“uzun” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "длинный",
          "мама",
          "старший брат",
          "папа"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “uzun” ma’nosini bildiradi?",
        "a": [
          "комната",
          "окно",
          "длинный",
          "дверь"
        ],
        "c": 2
      },
      {
        "q": "“длинный” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "uzun",
          "яблоко",
          "молоко",
          "хлеб"
        ],
        "c": 0
      },
      {
        "q": "“uzun” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "чай",
          "сок",
          "плов",
          "длинный"
        ],
        "c": 3
      }
    ],
    "Ingliz tili": [
      {
        "q": "“ona” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "father",
          "older sister",
          "older brother",
          "mother"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “ona” ma’nosini bildiradi?",
        "a": [
          "table",
          "door",
          "mother",
          "window"
        ],
        "c": 2
      },
      {
        "q": "“mother” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "milk",
          "banana",
          "ona",
          "apple"
        ],
        "c": 2
      },
      {
        "q": "“ona” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "day",
          "mother",
          "juice",
          "tea"
        ],
        "c": 1
      },
      {
        "q": "“ota” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "older brother",
          "older sister",
          "younger brother",
          "father"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “ota” ma’nosini bildiradi?",
        "a": [
          "chair",
          "table",
          "window",
          "father"
        ],
        "c": 3
      },
      {
        "q": "“father” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "apple",
          "grapes",
          "banana",
          "ota"
        ],
        "c": 3
      },
      {
        "q": "“ota” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "night",
          "father",
          "juice",
          "day"
        ],
        "c": 1
      },
      {
        "q": "“aka” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "younger sister",
          "older brother",
          "older sister",
          "younger brother"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “aka” ma’nosini bildiradi?",
        "a": [
          "table",
          "older brother",
          "bed",
          "chair"
        ],
        "c": 1
      },
      {
        "q": "“older brother” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "carrot",
          "grapes",
          "aka",
          "banana"
        ],
        "c": 2
      },
      {
        "q": "“aka” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "morning",
          "older brother",
          "day",
          "night"
        ],
        "c": 1
      },
      {
        "q": "“opa” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "house",
          "younger sister",
          "younger brother",
          "older sister"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “opa” ma’nosini bildiradi?",
        "a": [
          "bed",
          "older sister",
          "chair",
          "water"
        ],
        "c": 1
      },
      {
        "q": "“older sister” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "grapes",
          "carrot",
          "opa",
          "potato"
        ],
        "c": 2
      },
      {
        "q": "“opa” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "night",
          "older sister",
          "morning",
          "evening"
        ],
        "c": 1
      },
      {
        "q": "“uka” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "younger brother",
          "house",
          "room",
          "younger sister"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “uka” ma’nosini bildiradi?",
        "a": [
          "younger brother",
          "water",
          "bed",
          "bread"
        ],
        "c": 0
      },
      {
        "q": "“younger brother” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "rice pilaf",
          "potato",
          "uka",
          "carrot"
        ],
        "c": 2
      },
      {
        "q": "“uka” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "today",
          "evening",
          "morning",
          "younger brother"
        ],
        "c": 3
      },
      {
        "q": "“singil” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "house",
          "door",
          "younger sister",
          "room"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “singil” ma’nosini bildiradi?",
        "a": [
          "younger sister",
          "water",
          "bread",
          "milk"
        ],
        "c": 0
      },
      {
        "q": "“younger sister” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "tea",
          "rice pilaf",
          "singil",
          "potato"
        ],
        "c": 2
      },
      {
        "q": "“singil” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "tomorrow",
          "evening",
          "today",
          "younger sister"
        ],
        "c": 3
      },
      {
        "q": "“uy” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "door",
          "room",
          "window",
          "house"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “uy” ma’nosini bildiradi?",
        "a": [
          "house",
          "bread",
          "apple",
          "milk"
        ],
        "c": 0
      },
      {
        "q": "“house” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "tea",
          "uy",
          "rice pilaf",
          "juice"
        ],
        "c": 1
      },
      {
        "q": "“uy” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "today",
          "yesterday",
          "tomorrow",
          "house"
        ],
        "c": 3
      },
      {
        "q": "“xona” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "door",
          "room",
          "table",
          "window"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “xona” ma’nosini bildiradi?",
        "a": [
          "room",
          "banana",
          "milk",
          "apple"
        ],
        "c": 0
      },
      {
        "q": "“room” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "xona",
          "day",
          "tea",
          "juice"
        ],
        "c": 0
      },
      {
        "q": "“xona” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "room",
          "one",
          "tomorrow",
          "yesterday"
        ],
        "c": 0
      },
      {
        "q": "“eshik” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "window",
          "table",
          "chair",
          "door"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “eshik” ma’nosini bildiradi?",
        "a": [
          "banana",
          "grapes",
          "door",
          "apple"
        ],
        "c": 2
      },
      {
        "q": "“door” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "day",
          "night",
          "eshik",
          "juice"
        ],
        "c": 2
      },
      {
        "q": "“eshik” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "one",
          "yesterday",
          "door",
          "two"
        ],
        "c": 2
      },
      {
        "q": "“deraza” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "bed",
          "chair",
          "window",
          "table"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “deraza” ma’nosini bildiradi?",
        "a": [
          "carrot",
          "banana",
          "grapes",
          "window"
        ],
        "c": 3
      },
      {
        "q": "“window” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "morning",
          "day",
          "deraza",
          "night"
        ],
        "c": 2
      },
      {
        "q": "“deraza” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "one",
          "window",
          "three",
          "two"
        ],
        "c": 1
      },
      {
        "q": "“stol” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "bed",
          "table",
          "water",
          "chair"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “stol” ma’nosini bildiradi?",
        "a": [
          "carrot",
          "table",
          "potato",
          "grapes"
        ],
        "c": 1
      },
      {
        "q": "“table” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "night",
          "evening",
          "morning",
          "stol"
        ],
        "c": 3
      },
      {
        "q": "“stol” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "four",
          "table",
          "two",
          "three"
        ],
        "c": 1
      },
      {
        "q": "“stul” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "bread",
          "water",
          "chair",
          "bed"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “stul” ma’nosini bildiradi?",
        "a": [
          "carrot",
          "potato",
          "chair",
          "rice pilaf"
        ],
        "c": 2
      },
      {
        "q": "“chair” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "stul",
          "evening",
          "today",
          "morning"
        ],
        "c": 0
      },
      {
        "q": "“stul” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "three",
          "four",
          "five",
          "chair"
        ],
        "c": 3
      },
      {
        "q": "“karavot” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "water",
          "bed",
          "milk",
          "bread"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “karavot” ma’nosini bildiradi?",
        "a": [
          "tea",
          "bed",
          "rice pilaf",
          "potato"
        ],
        "c": 1
      },
      {
        "q": "“bed” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "karavot",
          "tomorrow",
          "evening",
          "today"
        ],
        "c": 0
      },
      {
        "q": "“karavot” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "bed",
          "five",
          "four",
          "six"
        ],
        "c": 0
      },
      {
        "q": "“suv” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "bread",
          "water",
          "milk",
          "apple"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “suv” ma’nosini bildiradi?",
        "a": [
          "juice",
          "tea",
          "rice pilaf",
          "water"
        ],
        "c": 3
      },
      {
        "q": "“water” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "tomorrow",
          "suv",
          "yesterday",
          "today"
        ],
        "c": 1
      },
      {
        "q": "“suv” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "water",
          "six",
          "five",
          "seven"
        ],
        "c": 0
      },
      {
        "q": "“non” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "apple",
          "bread",
          "milk",
          "banana"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “non” ma’nosini bildiradi?",
        "a": [
          "bread",
          "tea",
          "juice",
          "day"
        ],
        "c": 0
      },
      {
        "q": "“bread” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "non",
          "tomorrow",
          "yesterday",
          "one"
        ],
        "c": 0
      },
      {
        "q": "“non” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "seven",
          "six",
          "eight",
          "bread"
        ],
        "c": 3
      },
      {
        "q": "“sut” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "grapes",
          "milk",
          "apple",
          "banana"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “sut” ma’nosini bildiradi?",
        "a": [
          "milk",
          "day",
          "juice",
          "night"
        ],
        "c": 0
      },
      {
        "q": "“milk” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "sut",
          "one",
          "two",
          "yesterday"
        ],
        "c": 0
      },
      {
        "q": "“sut” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "eight",
          "seven",
          "nine",
          "milk"
        ],
        "c": 3
      },
      {
        "q": "“olma” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "carrot",
          "apple",
          "grapes",
          "banana"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “olma” ma’nosini bildiradi?",
        "a": [
          "night",
          "day",
          "apple",
          "morning"
        ],
        "c": 2
      },
      {
        "q": "“apple” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "two",
          "one",
          "olma",
          "three"
        ],
        "c": 2
      },
      {
        "q": "“olma” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "apple",
          "ten",
          "nine",
          "eight"
        ],
        "c": 0
      },
      {
        "q": "“banan” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "banana",
          "carrot",
          "grapes",
          "potato"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “banan” ma’nosini bildiradi?",
        "a": [
          "morning",
          "night",
          "banana",
          "evening"
        ],
        "c": 2
      },
      {
        "q": "“banana” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "three",
          "banan",
          "four",
          "two"
        ],
        "c": 1
      },
      {
        "q": "“banan” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "nine",
          "banana",
          "red",
          "ten"
        ],
        "c": 1
      },
      {
        "q": "“uzum” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "grapes",
          "potato",
          "carrot",
          "rice pilaf"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “uzum” ma’nosini bildiradi?",
        "a": [
          "grapes",
          "morning",
          "today",
          "evening"
        ],
        "c": 0
      },
      {
        "q": "“grapes” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "four",
          "uzum",
          "three",
          "five"
        ],
        "c": 1
      },
      {
        "q": "“uzum” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "blue",
          "grapes",
          "red",
          "ten"
        ],
        "c": 1
      },
      {
        "q": "“sabzi” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "tea",
          "rice pilaf",
          "carrot",
          "potato"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “sabzi” ma’nosini bildiradi?",
        "a": [
          "carrot",
          "today",
          "evening",
          "tomorrow"
        ],
        "c": 0
      },
      {
        "q": "“carrot” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "five",
          "sabzi",
          "six",
          "four"
        ],
        "c": 1
      },
      {
        "q": "“sabzi” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "green",
          "blue",
          "carrot",
          "red"
        ],
        "c": 2
      },
      {
        "q": "“kartoshka” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "rice pilaf",
          "potato",
          "juice",
          "tea"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “kartoshka” ma’nosini bildiradi?",
        "a": [
          "potato",
          "yesterday",
          "today",
          "tomorrow"
        ],
        "c": 0
      },
      {
        "q": "“potato” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "six",
          "kartoshka",
          "seven",
          "five"
        ],
        "c": 1
      },
      {
        "q": "“kartoshka” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "yellow",
          "green",
          "potato",
          "blue"
        ],
        "c": 2
      },
      {
        "q": "“osh” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "tea",
          "juice",
          "day",
          "rice pilaf"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “osh” ma’nosini bildiradi?",
        "a": [
          "one",
          "yesterday",
          "rice pilaf",
          "tomorrow"
        ],
        "c": 2
      },
      {
        "q": "“rice pilaf” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "eight",
          "six",
          "osh",
          "seven"
        ],
        "c": 2
      },
      {
        "q": "“osh” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "rice pilaf",
          "green",
          "white",
          "yellow"
        ],
        "c": 0
      },
      {
        "q": "“choy” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "day",
          "tea",
          "juice",
          "night"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “choy” ma’nosini bildiradi?",
        "a": [
          "yesterday",
          "tea",
          "one",
          "two"
        ],
        "c": 1
      },
      {
        "q": "“tea” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "eight",
          "seven",
          "choy",
          "nine"
        ],
        "c": 2
      },
      {
        "q": "“choy” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "tea",
          "yellow",
          "white",
          "black"
        ],
        "c": 0
      },
      {
        "q": "“sharbat” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "juice",
          "day",
          "night",
          "morning"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “sharbat” ma’nosini bildiradi?",
        "a": [
          "two",
          "three",
          "juice",
          "one"
        ],
        "c": 2
      },
      {
        "q": "“juice” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "nine",
          "sharbat",
          "eight",
          "ten"
        ],
        "c": 1
      },
      {
        "q": "“sharbat” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "black",
          "big",
          "juice",
          "white"
        ],
        "c": 2
      },
      {
        "q": "“kun” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "day",
          "night",
          "morning",
          "evening"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “kun” ma’nosini bildiradi?",
        "a": [
          "two",
          "four",
          "day",
          "three"
        ],
        "c": 2
      },
      {
        "q": "“day” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "ten",
          "kun",
          "nine",
          "red"
        ],
        "c": 1
      },
      {
        "q": "“kun” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "small",
          "day",
          "big",
          "black"
        ],
        "c": 1
      },
      {
        "q": "“tun” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "evening",
          "morning",
          "today",
          "night"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “tun” ma’nosini bildiradi?",
        "a": [
          "night",
          "five",
          "four",
          "three"
        ],
        "c": 0
      },
      {
        "q": "“night” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "ten",
          "red",
          "blue",
          "tun"
        ],
        "c": 3
      },
      {
        "q": "“tun” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "long",
          "small",
          "big",
          "night"
        ],
        "c": 3
      },
      {
        "q": "“ertalab” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "today",
          "morning",
          "tomorrow",
          "evening"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “ertalab” ma’nosini bildiradi?",
        "a": [
          "six",
          "five",
          "morning",
          "four"
        ],
        "c": 2
      },
      {
        "q": "“morning” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "ertalab",
          "green",
          "red",
          "blue"
        ],
        "c": 0
      },
      {
        "q": "“ertalab” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "morning",
          "small",
          "long",
          "mother"
        ],
        "c": 0
      },
      {
        "q": "“kechqurun” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "tomorrow",
          "today",
          "evening",
          "yesterday"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “kechqurun” ma’nosini bildiradi?",
        "a": [
          "five",
          "seven",
          "six",
          "evening"
        ],
        "c": 3
      },
      {
        "q": "“evening” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "green",
          "blue",
          "yellow",
          "kechqurun"
        ],
        "c": 3
      },
      {
        "q": "“kechqurun” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "father",
          "mother",
          "evening",
          "long"
        ],
        "c": 2
      },
      {
        "q": "“bugun” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "today",
          "one",
          "yesterday",
          "tomorrow"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “bugun” ma’nosini bildiradi?",
        "a": [
          "today",
          "seven",
          "eight",
          "six"
        ],
        "c": 0
      },
      {
        "q": "“today” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "yellow",
          "green",
          "white",
          "bugun"
        ],
        "c": 3
      },
      {
        "q": "“bugun” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "today",
          "older brother",
          "father",
          "mother"
        ],
        "c": 0
      },
      {
        "q": "“ertaga” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "two",
          "one",
          "yesterday",
          "tomorrow"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “ertaga” ma’nosini bildiradi?",
        "a": [
          "nine",
          "seven",
          "tomorrow",
          "eight"
        ],
        "c": 2
      },
      {
        "q": "“tomorrow” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "black",
          "yellow",
          "white",
          "ertaga"
        ],
        "c": 3
      },
      {
        "q": "“ertaga” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "older sister",
          "father",
          "tomorrow",
          "older brother"
        ],
        "c": 2
      },
      {
        "q": "“kecha” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "three",
          "two",
          "one",
          "yesterday"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “kecha” ma’nosini bildiradi?",
        "a": [
          "yesterday",
          "nine",
          "eight",
          "ten"
        ],
        "c": 0
      },
      {
        "q": "“yesterday” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "white",
          "black",
          "big",
          "kecha"
        ],
        "c": 3
      },
      {
        "q": "“kecha” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "yesterday",
          "older sister",
          "older brother",
          "younger brother"
        ],
        "c": 0
      },
      {
        "q": "“bir” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "four",
          "two",
          "one",
          "three"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “bir” ma’nosini bildiradi?",
        "a": [
          "one",
          "nine",
          "ten",
          "red"
        ],
        "c": 0
      },
      {
        "q": "“one” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "bir",
          "big",
          "small",
          "black"
        ],
        "c": 0
      },
      {
        "q": "“bir” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "younger brother",
          "younger sister",
          "older sister",
          "one"
        ],
        "c": 3
      },
      {
        "q": "“ikki” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "two",
          "four",
          "five",
          "three"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “ikki” ma’nosini bildiradi?",
        "a": [
          "ten",
          "red",
          "blue",
          "two"
        ],
        "c": 3
      },
      {
        "q": "“two” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "big",
          "ikki",
          "small",
          "long"
        ],
        "c": 1
      },
      {
        "q": "“ikki” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "house",
          "younger sister",
          "younger brother",
          "two"
        ],
        "c": 3
      },
      {
        "q": "“uch” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "five",
          "three",
          "six",
          "four"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “uch” ma’nosini bildiradi?",
        "a": [
          "green",
          "three",
          "red",
          "blue"
        ],
        "c": 1
      },
      {
        "q": "“three” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "long",
          "mother",
          "uch",
          "small"
        ],
        "c": 2
      },
      {
        "q": "“uch” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "house",
          "room",
          "three",
          "younger sister"
        ],
        "c": 2
      },
      {
        "q": "“to‘rt” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "five",
          "four",
          "seven",
          "six"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “to‘rt” ma’nosini bildiradi?",
        "a": [
          "blue",
          "four",
          "yellow",
          "green"
        ],
        "c": 1
      },
      {
        "q": "“four” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "mother",
          "father",
          "to‘rt",
          "long"
        ],
        "c": 2
      },
      {
        "q": "“to‘rt” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "house",
          "door",
          "room",
          "four"
        ],
        "c": 3
      },
      {
        "q": "“besh” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "five",
          "eight",
          "seven",
          "six"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “besh” ma’nosini bildiradi?",
        "a": [
          "yellow",
          "white",
          "five",
          "green"
        ],
        "c": 2
      },
      {
        "q": "“five” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "father",
          "besh",
          "mother",
          "older brother"
        ],
        "c": 1
      },
      {
        "q": "“besh” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "five",
          "door",
          "room",
          "window"
        ],
        "c": 0
      },
      {
        "q": "“olti” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "eight",
          "seven",
          "six",
          "nine"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “olti” ma’nosini bildiradi?",
        "a": [
          "yellow",
          "black",
          "white",
          "six"
        ],
        "c": 3
      },
      {
        "q": "“six” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "older sister",
          "father",
          "older brother",
          "olti"
        ],
        "c": 3
      },
      {
        "q": "“olti” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "table",
          "window",
          "door",
          "six"
        ],
        "c": 3
      },
      {
        "q": "“yetti” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "nine",
          "seven",
          "eight",
          "ten"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “yetti” ma’nosini bildiradi?",
        "a": [
          "big",
          "white",
          "seven",
          "black"
        ],
        "c": 2
      },
      {
        "q": "“seven” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "older brother",
          "younger brother",
          "older sister",
          "yetti"
        ],
        "c": 3
      },
      {
        "q": "“yetti” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "seven",
          "chair",
          "table",
          "window"
        ],
        "c": 0
      },
      {
        "q": "“sakkiz” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "red",
          "eight",
          "nine",
          "ten"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “sakkiz” ma’nosini bildiradi?",
        "a": [
          "small",
          "black",
          "eight",
          "big"
        ],
        "c": 2
      },
      {
        "q": "“eight” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "older sister",
          "younger sister",
          "younger brother",
          "sakkiz"
        ],
        "c": 3
      },
      {
        "q": "“sakkiz” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "bed",
          "chair",
          "eight",
          "table"
        ],
        "c": 2
      },
      {
        "q": "“to‘qqiz” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "red",
          "nine",
          "blue",
          "ten"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “to‘qqiz” ma’nosini bildiradi?",
        "a": [
          "big",
          "small",
          "long",
          "nine"
        ],
        "c": 3
      },
      {
        "q": "“nine” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "house",
          "younger brother",
          "to‘qqiz",
          "younger sister"
        ],
        "c": 2
      },
      {
        "q": "“to‘qqiz” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "bed",
          "chair",
          "nine",
          "water"
        ],
        "c": 2
      },
      {
        "q": "“o‘n” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "green",
          "red",
          "ten",
          "blue"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “o‘n” ma’nosini bildiradi?",
        "a": [
          "long",
          "ten",
          "mother",
          "small"
        ],
        "c": 1
      },
      {
        "q": "“ten” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "house",
          "o‘n",
          "room",
          "younger sister"
        ],
        "c": 1
      },
      {
        "q": "“o‘n” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "bread",
          "water",
          "bed",
          "ten"
        ],
        "c": 3
      },
      {
        "q": "“qizil” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "yellow",
          "green",
          "blue",
          "red"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “qizil” ma’nosini bildiradi?",
        "a": [
          "long",
          "father",
          "red",
          "mother"
        ],
        "c": 2
      },
      {
        "q": "“red” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "room",
          "house",
          "door",
          "qizil"
        ],
        "c": 3
      },
      {
        "q": "“qizil” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "water",
          "milk",
          "red",
          "bread"
        ],
        "c": 2
      },
      {
        "q": "“ko‘k” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "yellow",
          "white",
          "green",
          "blue"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “ko‘k” ma’nosini bildiradi?",
        "a": [
          "blue",
          "father",
          "older brother",
          "mother"
        ],
        "c": 0
      },
      {
        "q": "“blue” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "room",
          "door",
          "ko‘k",
          "window"
        ],
        "c": 2
      },
      {
        "q": "“ko‘k” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "blue",
          "milk",
          "apple",
          "bread"
        ],
        "c": 0
      },
      {
        "q": "“yashil” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "green",
          "white",
          "yellow",
          "black"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “yashil” ma’nosini bildiradi?",
        "a": [
          "older sister",
          "green",
          "older brother",
          "father"
        ],
        "c": 1
      },
      {
        "q": "“green” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "door",
          "table",
          "yashil",
          "window"
        ],
        "c": 2
      },
      {
        "q": "“yashil” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "banana",
          "milk",
          "apple",
          "green"
        ],
        "c": 3
      },
      {
        "q": "“sariq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "yellow",
          "big",
          "black",
          "white"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “sariq” ma’nosini bildiradi?",
        "a": [
          "yellow",
          "older brother",
          "older sister",
          "younger brother"
        ],
        "c": 0
      },
      {
        "q": "“yellow” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "table",
          "window",
          "chair",
          "sariq"
        ],
        "c": 3
      },
      {
        "q": "“sariq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "yellow",
          "banana",
          "grapes",
          "apple"
        ],
        "c": 0
      },
      {
        "q": "“oq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "big",
          "small",
          "black",
          "white"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “oq” ma’nosini bildiradi?",
        "a": [
          "older sister",
          "younger brother",
          "younger sister",
          "white"
        ],
        "c": 3
      },
      {
        "q": "“white” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "bed",
          "table",
          "chair",
          "oq"
        ],
        "c": 3
      },
      {
        "q": "“oq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "grapes",
          "banana",
          "white",
          "carrot"
        ],
        "c": 2
      },
      {
        "q": "“qora” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "long",
          "small",
          "black",
          "big"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “qora” ma’nosini bildiradi?",
        "a": [
          "younger brother",
          "black",
          "younger sister",
          "house"
        ],
        "c": 1
      },
      {
        "q": "“black” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "bed",
          "water",
          "chair",
          "qora"
        ],
        "c": 3
      },
      {
        "q": "“qora” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "potato",
          "carrot",
          "black",
          "grapes"
        ],
        "c": 2
      },
      {
        "q": "“katta” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "mother",
          "small",
          "long",
          "big"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “katta” ma’nosini bildiradi?",
        "a": [
          "younger sister",
          "room",
          "house",
          "big"
        ],
        "c": 3
      },
      {
        "q": "“big” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "water",
          "bed",
          "katta",
          "bread"
        ],
        "c": 2
      },
      {
        "q": "“katta” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "carrot",
          "big",
          "potato",
          "rice pilaf"
        ],
        "c": 1
      },
      {
        "q": "“kichik” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "mother",
          "long",
          "small",
          "father"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “kichik” ma’nosini bildiradi?",
        "a": [
          "house",
          "small",
          "room",
          "door"
        ],
        "c": 1
      },
      {
        "q": "“small” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "milk",
          "bread",
          "kichik",
          "water"
        ],
        "c": 2
      },
      {
        "q": "“kichik” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "rice pilaf",
          "tea",
          "small",
          "potato"
        ],
        "c": 2
      },
      {
        "q": "“uzun” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "mother",
          "older brother",
          "father",
          "long"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “uzun” ma’nosini bildiradi?",
        "a": [
          "door",
          "room",
          "window",
          "long"
        ],
        "c": 3
      },
      {
        "q": "“long” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "uzun",
          "apple",
          "bread",
          "milk"
        ],
        "c": 0
      },
      {
        "q": "“uzun” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "rice pilaf",
          "long",
          "tea",
          "juice"
        ],
        "c": 1
      }
    ]
  },
  "3": {
    "Rus tili": [
      {
        "q": "“banan” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "виноград",
          "банан",
          "картофель",
          "морковь"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “banan” ma’nosini bildiradi?",
        "a": [
          "утро",
          "вечер",
          "ночь",
          "банан"
        ],
        "c": 3
      },
      {
        "q": "“банан” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "banan",
          "четыре",
          "три",
          "два"
        ],
        "c": 0
      },
      {
        "q": "“banan” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "десять",
          "девять",
          "красный",
          "банан"
        ],
        "c": 3
      },
      {
        "q": "“uzum” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "плов",
          "картофель",
          "виноград",
          "морковь"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “uzum” ma’nosini bildiradi?",
        "a": [
          "виноград",
          "сегодня",
          "вечер",
          "утро"
        ],
        "c": 0
      },
      {
        "q": "“виноград” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "три",
          "четыре",
          "пять",
          "uzum"
        ],
        "c": 3
      },
      {
        "q": "“uzum” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "десять",
          "синий",
          "виноград",
          "красный"
        ],
        "c": 2
      },
      {
        "q": "“sabzi” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "чай",
          "плов",
          "картофель",
          "морковь"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “sabzi” ma’nosini bildiradi?",
        "a": [
          "сегодня",
          "морковь",
          "вечер",
          "завтра"
        ],
        "c": 1
      },
      {
        "q": "“морковь” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "sabzi",
          "пять",
          "шесть",
          "четыре"
        ],
        "c": 0
      },
      {
        "q": "“sabzi” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "зелёный",
          "морковь",
          "синий",
          "красный"
        ],
        "c": 1
      },
      {
        "q": "“kartoshka” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "картофель",
          "плов",
          "чай",
          "сок"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “kartoshka” ma’nosini bildiradi?",
        "a": [
          "сегодня",
          "вчера",
          "картофель",
          "завтра"
        ],
        "c": 2
      },
      {
        "q": "“картофель” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "kartoshka",
          "семь",
          "шесть",
          "пять"
        ],
        "c": 0
      },
      {
        "q": "“kartoshka” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "зелёный",
          "картофель",
          "синий",
          "жёлтый"
        ],
        "c": 1
      },
      {
        "q": "“osh” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "сок",
          "плов",
          "день",
          "чай"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “osh” ma’nosini bildiradi?",
        "a": [
          "плов",
          "один",
          "вчера",
          "завтра"
        ],
        "c": 0
      },
      {
        "q": "“плов” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "osh",
          "семь",
          "шесть",
          "восемь"
        ],
        "c": 0
      },
      {
        "q": "“osh” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "жёлтый",
          "плов",
          "зелёный",
          "белый"
        ],
        "c": 1
      },
      {
        "q": "“choy” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "чай",
          "ночь",
          "день",
          "сок"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “choy” ma’nosini bildiradi?",
        "a": [
          "чай",
          "один",
          "вчера",
          "два"
        ],
        "c": 0
      },
      {
        "q": "“чай” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "семь",
          "девять",
          "восемь",
          "choy"
        ],
        "c": 3
      },
      {
        "q": "“choy” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "белый",
          "чай",
          "жёлтый",
          "чёрный"
        ],
        "c": 1
      },
      {
        "q": "“sharbat” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "утро",
          "сок",
          "ночь",
          "день"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “sharbat” ma’nosini bildiradi?",
        "a": [
          "три",
          "сок",
          "один",
          "два"
        ],
        "c": 1
      },
      {
        "q": "“сок” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "восемь",
          "девять",
          "десять",
          "sharbat"
        ],
        "c": 3
      },
      {
        "q": "“sharbat” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "большой",
          "белый",
          "сок",
          "чёрный"
        ],
        "c": 2
      },
      {
        "q": "“kun” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "вечер",
          "утро",
          "ночь",
          "день"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “kun” ma’nosini bildiradi?",
        "a": [
          "три",
          "четыре",
          "день",
          "два"
        ],
        "c": 2
      },
      {
        "q": "“день” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "девять",
          "десять",
          "красный",
          "kun"
        ],
        "c": 3
      },
      {
        "q": "“kun” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "маленький",
          "день",
          "большой",
          "чёрный"
        ],
        "c": 1
      },
      {
        "q": "“tun” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "утро",
          "сегодня",
          "ночь",
          "вечер"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “tun” ma’nosini bildiradi?",
        "a": [
          "четыре",
          "ночь",
          "пять",
          "три"
        ],
        "c": 1
      },
      {
        "q": "“ночь” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "красный",
          "tun",
          "синий",
          "десять"
        ],
        "c": 1
      },
      {
        "q": "“tun” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "ночь",
          "большой",
          "длинный",
          "маленький"
        ],
        "c": 0
      },
      {
        "q": "“ertalab” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "сегодня",
          "вечер",
          "завтра",
          "утро"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “ertalab” ma’nosini bildiradi?",
        "a": [
          "утро",
          "пять",
          "шесть",
          "четыре"
        ],
        "c": 0
      },
      {
        "q": "“утро” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "красный",
          "зелёный",
          "синий",
          "ertalab"
        ],
        "c": 3
      },
      {
        "q": "“ertalab” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "маленький",
          "утро",
          "короткий",
          "длинный"
        ],
        "c": 1
      },
      {
        "q": "“kechqurun” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "сегодня",
          "вечер",
          "завтра",
          "вчера"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “kechqurun” ma’nosini bildiradi?",
        "a": [
          "вечер",
          "шесть",
          "семь",
          "пять"
        ],
        "c": 0
      },
      {
        "q": "“вечер” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "kechqurun",
          "синий",
          "зелёный",
          "жёлтый"
        ],
        "c": 0
      },
      {
        "q": "“kechqurun” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "короткий",
          "длинный",
          "хороший",
          "вечер"
        ],
        "c": 3
      },
      {
        "q": "“bugun” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "сегодня",
          "вчера",
          "завтра",
          "один"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “bugun” ma’nosini bildiradi?",
        "a": [
          "сегодня",
          "семь",
          "шесть",
          "восемь"
        ],
        "c": 0
      },
      {
        "q": "“сегодня” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "зелёный",
          "жёлтый",
          "белый",
          "bugun"
        ],
        "c": 3
      },
      {
        "q": "“bugun” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "сегодня",
          "короткий",
          "хороший",
          "плохой"
        ],
        "c": 0
      },
      {
        "q": "“ertaga” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "завтра",
          "два",
          "один",
          "вчера"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “ertaga” ma’nosini bildiradi?",
        "a": [
          "девять",
          "восемь",
          "семь",
          "завтра"
        ],
        "c": 3
      },
      {
        "q": "“завтра” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "белый",
          "чёрный",
          "ertaga",
          "жёлтый"
        ],
        "c": 2
      },
      {
        "q": "“ertaga” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "хороший",
          "красивый",
          "завтра",
          "плохой"
        ],
        "c": 2
      },
      {
        "q": "“kecha” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "три",
          "один",
          "два",
          "вчера"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “kecha” ma’nosini bildiradi?",
        "a": [
          "девять",
          "вчера",
          "десять",
          "восемь"
        ],
        "c": 1
      },
      {
        "q": "“вчера” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "белый",
          "чёрный",
          "большой",
          "kecha"
        ],
        "c": 3
      },
      {
        "q": "“kecha” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "быстрый",
          "красивый",
          "плохой",
          "вчера"
        ],
        "c": 3
      },
      {
        "q": "“bir” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "один",
          "четыре",
          "три",
          "два"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “bir” ma’nosini bildiradi?",
        "a": [
          "один",
          "девять",
          "десять",
          "красный"
        ],
        "c": 0
      },
      {
        "q": "“один” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "bir",
          "большой",
          "маленький",
          "чёрный"
        ],
        "c": 0
      },
      {
        "q": "“bir” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "красивый",
          "один",
          "медленный",
          "быстрый"
        ],
        "c": 1
      },
      {
        "q": "“ikki” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "пять",
          "четыре",
          "два",
          "три"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “ikki” ma’nosini bildiradi?",
        "a": [
          "два",
          "красный",
          "синий",
          "десять"
        ],
        "c": 0
      },
      {
        "q": "“два” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "длинный",
          "маленький",
          "ikki",
          "большой"
        ],
        "c": 2
      },
      {
        "q": "“ikki” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "быстрый",
          "бегать",
          "медленный",
          "два"
        ],
        "c": 3
      },
      {
        "q": "“uch” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "три",
          "четыре",
          "пять",
          "шесть"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “uch” ma’nosini bildiradi?",
        "a": [
          "синий",
          "красный",
          "зелёный",
          "три"
        ],
        "c": 3
      },
      {
        "q": "“три” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "короткий",
          "длинный",
          "uch",
          "маленький"
        ],
        "c": 2
      },
      {
        "q": "“uch” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "бегать",
          "читать",
          "три",
          "медленный"
        ],
        "c": 2
      },
      {
        "q": "“to‘rt” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "пять",
          "четыре",
          "шесть",
          "семь"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “to‘rt” ma’nosini bildiradi?",
        "a": [
          "зелёный",
          "синий",
          "жёлтый",
          "четыре"
        ],
        "c": 3
      },
      {
        "q": "“четыре” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to‘rt",
          "короткий",
          "длинный",
          "хороший"
        ],
        "c": 0
      },
      {
        "q": "“to‘rt” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "писать",
          "читать",
          "четыре",
          "бегать"
        ],
        "c": 2
      },
      {
        "q": "“besh” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "пять",
          "шесть",
          "семь",
          "восемь"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “besh” ma’nosini bildiradi?",
        "a": [
          "жёлтый",
          "зелёный",
          "пять",
          "белый"
        ],
        "c": 2
      },
      {
        "q": "“пять” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "besh",
          "хороший",
          "короткий",
          "плохой"
        ],
        "c": 0
      },
      {
        "q": "“besh” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "пять",
          "говорить",
          "писать",
          "читать"
        ],
        "c": 0
      },
      {
        "q": "“olti” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "девять",
          "семь",
          "шесть",
          "восемь"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “olti” ma’nosini bildiradi?",
        "a": [
          "шесть",
          "чёрный",
          "белый",
          "жёлтый"
        ],
        "c": 0
      },
      {
        "q": "“шесть” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "olti",
          "плохой",
          "хороший",
          "красивый"
        ],
        "c": 0
      },
      {
        "q": "“olti” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "шесть",
          "слушать",
          "говорить",
          "писать"
        ],
        "c": 0
      },
      {
        "q": "“yetti” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "восемь",
          "семь",
          "девять",
          "десять"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “yetti” ma’nosini bildiradi?",
        "a": [
          "семь",
          "чёрный",
          "большой",
          "белый"
        ],
        "c": 0
      },
      {
        "q": "“семь” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "красивый",
          "быстрый",
          "плохой",
          "yetti"
        ],
        "c": 3
      },
      {
        "q": "“yetti” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "видеть",
          "слушать",
          "семь",
          "говорить"
        ],
        "c": 2
      },
      {
        "q": "“sakkiz” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "девять",
          "десять",
          "красный",
          "восемь"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “sakkiz” ma’nosini bildiradi?",
        "a": [
          "маленький",
          "восемь",
          "большой",
          "чёрный"
        ],
        "c": 1
      },
      {
        "q": "“восемь” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "быстрый",
          "красивый",
          "sakkiz",
          "медленный"
        ],
        "c": 2
      },
      {
        "q": "“sakkiz” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "видеть",
          "слушать",
          "идти",
          "восемь"
        ],
        "c": 3
      },
      {
        "q": "“to‘qqiz” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "девять",
          "десять",
          "синий",
          "красный"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “to‘qqiz” ma’nosini bildiradi?",
        "a": [
          "большой",
          "длинный",
          "девять",
          "маленький"
        ],
        "c": 2
      },
      {
        "q": "“девять” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "медленный",
          "to‘qqiz",
          "бегать",
          "быстрый"
        ],
        "c": 1
      },
      {
        "q": "“to‘qqiz” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "идти",
          "девять",
          "видеть",
          "приходить"
        ],
        "c": 1
      },
      {
        "q": "“o‘n” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "зелёный",
          "синий",
          "красный",
          "десять"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “o‘n” ma’nosini bildiradi?",
        "a": [
          "маленький",
          "длинный",
          "десять",
          "короткий"
        ],
        "c": 2
      },
      {
        "q": "“десять” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "читать",
          "бегать",
          "медленный",
          "o‘n"
        ],
        "c": 3
      },
      {
        "q": "“o‘n” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "есть",
          "десять",
          "приходить",
          "идти"
        ],
        "c": 1
      },
      {
        "q": "“qizil” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "синий",
          "жёлтый",
          "зелёный",
          "красный"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “qizil” ma’nosini bildiradi?",
        "a": [
          "длинный",
          "красный",
          "короткий",
          "хороший"
        ],
        "c": 1
      },
      {
        "q": "“красный” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "читать",
          "писать",
          "qizil",
          "бегать"
        ],
        "c": 2
      },
      {
        "q": "“qizil” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "есть",
          "приходить",
          "пить",
          "красный"
        ],
        "c": 3
      },
      {
        "q": "“ko‘k” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "белый",
          "жёлтый",
          "зелёный",
          "синий"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “ko‘k” ma’nosini bildiradi?",
        "a": [
          "плохой",
          "короткий",
          "хороший",
          "синий"
        ],
        "c": 3
      },
      {
        "q": "“синий” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "ko‘k",
          "говорить",
          "читать",
          "писать"
        ],
        "c": 0
      },
      {
        "q": "“ko‘k” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "есть",
          "пить",
          "синий",
          "спать"
        ],
        "c": 2
      },
      {
        "q": "“yashil” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "жёлтый",
          "белый",
          "чёрный",
          "зелёный"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “yashil” ma’nosini bildiradi?",
        "a": [
          "плохой",
          "хороший",
          "красивый",
          "зелёный"
        ],
        "c": 3
      },
      {
        "q": "“зелёный” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "писать",
          "yashil",
          "слушать",
          "говорить"
        ],
        "c": 1
      },
      {
        "q": "“yashil” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "зелёный",
          "пить",
          "банан",
          "спать"
        ],
        "c": 0
      },
      {
        "q": "“sariq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "жёлтый",
          "чёрный",
          "белый",
          "большой"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “sariq” ma’nosini bildiradi?",
        "a": [
          "быстрый",
          "плохой",
          "красивый",
          "жёлтый"
        ],
        "c": 3
      },
      {
        "q": "“жёлтый” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "sariq",
          "слушать",
          "видеть",
          "говорить"
        ],
        "c": 0
      },
      {
        "q": "“sariq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "спать",
          "виноград",
          "банан",
          "жёлтый"
        ],
        "c": 3
      },
      {
        "q": "“oq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "большой",
          "белый",
          "маленький",
          "чёрный"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “oq” ma’nosini bildiradi?",
        "a": [
          "быстрый",
          "медленный",
          "красивый",
          "белый"
        ],
        "c": 3
      },
      {
        "q": "“белый” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "слушать",
          "видеть",
          "идти",
          "oq"
        ],
        "c": 3
      },
      {
        "q": "“oq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "белый",
          "морковь",
          "виноград",
          "банан"
        ],
        "c": 0
      },
      {
        "q": "“qora” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "длинный",
          "маленький",
          "большой",
          "чёрный"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “qora” ma’nosini bildiradi?",
        "a": [
          "чёрный",
          "быстрый",
          "медленный",
          "бегать"
        ],
        "c": 0
      },
      {
        "q": "“чёрный” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "приходить",
          "qora",
          "идти",
          "видеть"
        ],
        "c": 1
      },
      {
        "q": "“qora” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "виноград",
          "чёрный",
          "картофель",
          "морковь"
        ],
        "c": 1
      },
      {
        "q": "“katta” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "маленький",
          "короткий",
          "большой",
          "длинный"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “katta” ma’nosini bildiradi?",
        "a": [
          "читать",
          "большой",
          "бегать",
          "медленный"
        ],
        "c": 1
      },
      {
        "q": "“большой” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "katta",
          "приходить",
          "есть",
          "идти"
        ],
        "c": 0
      },
      {
        "q": "“katta” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "картофель",
          "морковь",
          "плов",
          "большой"
        ],
        "c": 3
      },
      {
        "q": "“kichik” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "короткий",
          "маленький",
          "длинный",
          "хороший"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “kichik” ma’nosini bildiradi?",
        "a": [
          "маленький",
          "писать",
          "читать",
          "бегать"
        ],
        "c": 0
      },
      {
        "q": "“маленький” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "kichik",
          "есть",
          "приходить",
          "пить"
        ],
        "c": 0
      },
      {
        "q": "“kichik” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "маленький",
          "чай",
          "плов",
          "картофель"
        ],
        "c": 0
      },
      {
        "q": "“uzun” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "длинный",
          "хороший",
          "короткий",
          "плохой"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “uzun” ma’nosini bildiradi?",
        "a": [
          "длинный",
          "писать",
          "читать",
          "говорить"
        ],
        "c": 0
      },
      {
        "q": "“длинный” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "uzun",
          "спать",
          "есть",
          "пить"
        ],
        "c": 0
      },
      {
        "q": "“uzun” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "длинный",
          "плов",
          "сок",
          "чай"
        ],
        "c": 0
      },
      {
        "q": "“qisqa” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "плохой",
          "короткий",
          "красивый",
          "хороший"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “qisqa” ma’nosini bildiradi?",
        "a": [
          "писать",
          "говорить",
          "слушать",
          "короткий"
        ],
        "c": 3
      },
      {
        "q": "“короткий” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "qisqa",
          "пить",
          "банан",
          "спать"
        ],
        "c": 0
      },
      {
        "q": "“qisqa” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "чай",
          "день",
          "сок",
          "короткий"
        ],
        "c": 3
      },
      {
        "q": "“yaxshi” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "красивый",
          "быстрый",
          "хороший",
          "плохой"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “yaxshi” ma’nosini bildiradi?",
        "a": [
          "слушать",
          "хороший",
          "видеть",
          "говорить"
        ],
        "c": 1
      },
      {
        "q": "“хороший” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "yaxshi",
          "спать",
          "виноград",
          "банан"
        ],
        "c": 0
      },
      {
        "q": "“yaxshi” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "сок",
          "ночь",
          "хороший",
          "день"
        ],
        "c": 2
      },
      {
        "q": "“yomon” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "плохой",
          "красивый",
          "быстрый",
          "медленный"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “yomon” ma’nosini bildiradi?",
        "a": [
          "идти",
          "плохой",
          "видеть",
          "слушать"
        ],
        "c": 1
      },
      {
        "q": "“плохой” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "морковь",
          "yomon",
          "банан",
          "виноград"
        ],
        "c": 1
      },
      {
        "q": "“yomon” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "ночь",
          "плохой",
          "день",
          "утро"
        ],
        "c": 1
      },
      {
        "q": "“chiroyli” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "бегать",
          "быстрый",
          "медленный",
          "красивый"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “chiroyli” ma’nosini bildiradi?",
        "a": [
          "красивый",
          "приходить",
          "видеть",
          "идти"
        ],
        "c": 0
      },
      {
        "q": "“красивый” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "картофель",
          "chiroyli",
          "виноград",
          "морковь"
        ],
        "c": 1
      },
      {
        "q": "“chiroyli” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "красивый",
          "ночь",
          "вечер",
          "утро"
        ],
        "c": 0
      },
      {
        "q": "“tez” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "читать",
          "бегать",
          "быстрый",
          "медленный"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “tez” ma’nosini bildiradi?",
        "a": [
          "идти",
          "приходить",
          "есть",
          "быстрый"
        ],
        "c": 3
      },
      {
        "q": "“быстрый” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "плов",
          "tez",
          "морковь",
          "картофель"
        ],
        "c": 1
      },
      {
        "q": "“tez” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "сегодня",
          "быстрый",
          "утро",
          "вечер"
        ],
        "c": 1
      },
      {
        "q": "“sekin” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "писать",
          "бегать",
          "медленный",
          "читать"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “sekin” ma’nosini bildiradi?",
        "a": [
          "пить",
          "приходить",
          "медленный",
          "есть"
        ],
        "c": 2
      },
      {
        "q": "“медленный” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "картофель",
          "чай",
          "sekin",
          "плов"
        ],
        "c": 2
      },
      {
        "q": "“sekin” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "сегодня",
          "вечер",
          "медленный",
          "завтра"
        ],
        "c": 2
      },
      {
        "q": "“yugurmoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "читать",
          "говорить",
          "бегать",
          "писать"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “yugurmoq” ma’nosini bildiradi?",
        "a": [
          "есть",
          "пить",
          "спать",
          "бегать"
        ],
        "c": 3
      },
      {
        "q": "“бегать” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "yugurmoq",
          "сок",
          "плов",
          "чай"
        ],
        "c": 0
      },
      {
        "q": "“yugurmoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "завтра",
          "бегать",
          "сегодня",
          "вчера"
        ],
        "c": 1
      },
      {
        "q": "“o‘qimoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "слушать",
          "читать",
          "говорить",
          "писать"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “o‘qimoq” ma’nosini bildiradi?",
        "a": [
          "банан",
          "спать",
          "пить",
          "читать"
        ],
        "c": 3
      },
      {
        "q": "“читать” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "o‘qimoq",
          "чай",
          "сок",
          "день"
        ],
        "c": 0
      },
      {
        "q": "“o‘qimoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "завтра",
          "читать",
          "вчера",
          "один"
        ],
        "c": 1
      },
      {
        "q": "“yozmoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "видеть",
          "говорить",
          "слушать",
          "писать"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “yozmoq” ma’nosini bildiradi?",
        "a": [
          "банан",
          "виноград",
          "писать",
          "спать"
        ],
        "c": 2
      },
      {
        "q": "“писать” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "yozmoq",
          "сок",
          "день",
          "ночь"
        ],
        "c": 0
      },
      {
        "q": "“yozmoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "два",
          "вчера",
          "один",
          "писать"
        ],
        "c": 3
      },
      {
        "q": "“gapirmoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "говорить",
          "слушать",
          "видеть",
          "идти"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “gapirmoq” ma’nosini bildiradi?",
        "a": [
          "виноград",
          "говорить",
          "банан",
          "морковь"
        ],
        "c": 1
      },
      {
        "q": "“говорить” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "ночь",
          "gapirmoq",
          "день",
          "утро"
        ],
        "c": 1
      },
      {
        "q": "“gapirmoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "три",
          "говорить",
          "один",
          "два"
        ],
        "c": 1
      },
      {
        "q": "“tinglamoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "приходить",
          "идти",
          "видеть",
          "слушать"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “tinglamoq” ma’nosini bildiradi?",
        "a": [
          "слушать",
          "виноград",
          "морковь",
          "картофель"
        ],
        "c": 0
      },
      {
        "q": "“слушать” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "вечер",
          "утро",
          "ночь",
          "tinglamoq"
        ],
        "c": 3
      },
      {
        "q": "“tinglamoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "слушать",
          "два",
          "три",
          "четыре"
        ],
        "c": 0
      },
      {
        "q": "“ko‘rmoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "приходить",
          "идти",
          "есть",
          "видеть"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “ko‘rmoq” ma’nosini bildiradi?",
        "a": [
          "видеть",
          "морковь",
          "картофель",
          "плов"
        ],
        "c": 0
      },
      {
        "q": "“видеть” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "сегодня",
          "утро",
          "вечер",
          "ko‘rmoq"
        ],
        "c": 3
      },
      {
        "q": "“ko‘rmoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "видеть",
          "четыре",
          "три",
          "пять"
        ],
        "c": 0
      },
      {
        "q": "“bormoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "идти",
          "пить",
          "есть",
          "приходить"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “bormoq” ma’nosini bildiradi?",
        "a": [
          "картофель",
          "чай",
          "идти",
          "плов"
        ],
        "c": 2
      },
      {
        "q": "“идти” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "сегодня",
          "вечер",
          "завтра",
          "bormoq"
        ],
        "c": 3
      },
      {
        "q": "“bormoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "четыре",
          "идти",
          "шесть",
          "пять"
        ],
        "c": 1
      },
      {
        "q": "“kelmoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "спать",
          "есть",
          "приходить",
          "пить"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “kelmoq” ma’nosini bildiradi?",
        "a": [
          "плов",
          "сок",
          "приходить",
          "чай"
        ],
        "c": 2
      },
      {
        "q": "“приходить” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "завтра",
          "вчера",
          "сегодня",
          "kelmoq"
        ],
        "c": 3
      },
      {
        "q": "“kelmoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "семь",
          "пять",
          "приходить",
          "шесть"
        ],
        "c": 2
      },
      {
        "q": "“yemoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "пить",
          "банан",
          "спать",
          "есть"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “yemoq” ma’nosini bildiradi?",
        "a": [
          "день",
          "чай",
          "есть",
          "сок"
        ],
        "c": 2
      },
      {
        "q": "“есть” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "один",
          "вчера",
          "завтра",
          "yemoq"
        ],
        "c": 3
      },
      {
        "q": "“yemoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "шесть",
          "восемь",
          "семь",
          "есть"
        ],
        "c": 3
      },
      {
        "q": "“ichmoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "банан",
          "пить",
          "виноград",
          "спать"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “ichmoq” ma’nosini bildiradi?",
        "a": [
          "день",
          "сок",
          "пить",
          "ночь"
        ],
        "c": 2
      },
      {
        "q": "“пить” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "вчера",
          "ichmoq",
          "два",
          "один"
        ],
        "c": 1
      },
      {
        "q": "“ichmoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "восемь",
          "пить",
          "семь",
          "девять"
        ],
        "c": 1
      },
      {
        "q": "“uxlamoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "виноград",
          "спать",
          "морковь",
          "банан"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “uxlamoq” ma’nosini bildiradi?",
        "a": [
          "ночь",
          "день",
          "утро",
          "спать"
        ],
        "c": 3
      },
      {
        "q": "“спать” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "один",
          "два",
          "uxlamoq",
          "три"
        ],
        "c": 2
      },
      {
        "q": "“uxlamoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "восемь",
          "десять",
          "спать",
          "девять"
        ],
        "c": 2
      }
    ],
    "Ingliz tili": [
      {
        "q": "“banan” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "banana",
          "grapes",
          "carrot",
          "potato"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “banan” ma’nosini bildiradi?",
        "a": [
          "morning",
          "night",
          "evening",
          "banana"
        ],
        "c": 3
      },
      {
        "q": "“banana” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "four",
          "banan",
          "three",
          "two"
        ],
        "c": 1
      },
      {
        "q": "“banan” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "ten",
          "nine",
          "banana",
          "red"
        ],
        "c": 2
      },
      {
        "q": "“uzum” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "rice pilaf",
          "potato",
          "carrot",
          "grapes"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “uzum” ma’nosini bildiradi?",
        "a": [
          "morning",
          "evening",
          "grapes",
          "today"
        ],
        "c": 2
      },
      {
        "q": "“grapes” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "three",
          "uzum",
          "four",
          "five"
        ],
        "c": 1
      },
      {
        "q": "“uzum” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "grapes",
          "red",
          "blue",
          "ten"
        ],
        "c": 0
      },
      {
        "q": "“sabzi” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "tea",
          "potato",
          "rice pilaf",
          "carrot"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “sabzi” ma’nosini bildiradi?",
        "a": [
          "evening",
          "today",
          "tomorrow",
          "carrot"
        ],
        "c": 3
      },
      {
        "q": "“carrot” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "six",
          "four",
          "sabzi",
          "five"
        ],
        "c": 2
      },
      {
        "q": "“sabzi” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "blue",
          "carrot",
          "red",
          "green"
        ],
        "c": 1
      },
      {
        "q": "“kartoshka” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "tea",
          "rice pilaf",
          "juice",
          "potato"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “kartoshka” ma’nosini bildiradi?",
        "a": [
          "yesterday",
          "today",
          "tomorrow",
          "potato"
        ],
        "c": 3
      },
      {
        "q": "“potato” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "five",
          "seven",
          "six",
          "kartoshka"
        ],
        "c": 3
      },
      {
        "q": "“kartoshka” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "blue",
          "green",
          "yellow",
          "potato"
        ],
        "c": 3
      },
      {
        "q": "“osh” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "day",
          "tea",
          "juice",
          "rice pilaf"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “osh” ma’nosini bildiradi?",
        "a": [
          "one",
          "yesterday",
          "tomorrow",
          "rice pilaf"
        ],
        "c": 3
      },
      {
        "q": "“rice pilaf” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "osh",
          "six",
          "seven",
          "eight"
        ],
        "c": 0
      },
      {
        "q": "“osh” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "yellow",
          "green",
          "white",
          "rice pilaf"
        ],
        "c": 3
      },
      {
        "q": "“choy” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "night",
          "tea",
          "juice",
          "day"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “choy” ma’nosini bildiradi?",
        "a": [
          "yesterday",
          "one",
          "tea",
          "two"
        ],
        "c": 2
      },
      {
        "q": "“tea” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "eight",
          "seven",
          "nine",
          "choy"
        ],
        "c": 3
      },
      {
        "q": "“choy” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "white",
          "yellow",
          "black",
          "tea"
        ],
        "c": 3
      },
      {
        "q": "“sharbat” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "day",
          "night",
          "juice",
          "morning"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “sharbat” ma’nosini bildiradi?",
        "a": [
          "three",
          "two",
          "one",
          "juice"
        ],
        "c": 3
      },
      {
        "q": "“juice” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "sharbat",
          "eight",
          "nine",
          "ten"
        ],
        "c": 0
      },
      {
        "q": "“sharbat” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "black",
          "white",
          "juice",
          "big"
        ],
        "c": 2
      },
      {
        "q": "“kun” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "morning",
          "day",
          "evening",
          "night"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “kun” ma’nosini bildiradi?",
        "a": [
          "three",
          "two",
          "four",
          "day"
        ],
        "c": 3
      },
      {
        "q": "“day” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "nine",
          "red",
          "ten",
          "kun"
        ],
        "c": 3
      },
      {
        "q": "“kun” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "day",
          "small",
          "big",
          "black"
        ],
        "c": 0
      },
      {
        "q": "“tun” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "morning",
          "evening",
          "today",
          "night"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “tun” ma’nosini bildiradi?",
        "a": [
          "four",
          "night",
          "five",
          "three"
        ],
        "c": 1
      },
      {
        "q": "“night” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "blue",
          "tun",
          "red",
          "ten"
        ],
        "c": 1
      },
      {
        "q": "“tun” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "night",
          "big",
          "long",
          "small"
        ],
        "c": 0
      },
      {
        "q": "“ertalab” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "tomorrow",
          "morning",
          "evening",
          "today"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “ertalab” ma’nosini bildiradi?",
        "a": [
          "six",
          "four",
          "morning",
          "five"
        ],
        "c": 2
      },
      {
        "q": "“morning” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "blue",
          "red",
          "ertalab",
          "green"
        ],
        "c": 2
      },
      {
        "q": "“ertalab” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "small",
          "long",
          "short",
          "morning"
        ],
        "c": 3
      },
      {
        "q": "“kechqurun” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "yesterday",
          "today",
          "tomorrow",
          "evening"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “kechqurun” ma’nosini bildiradi?",
        "a": [
          "evening",
          "five",
          "six",
          "seven"
        ],
        "c": 0
      },
      {
        "q": "“evening” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "kechqurun",
          "blue",
          "green",
          "yellow"
        ],
        "c": 0
      },
      {
        "q": "“kechqurun” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "long",
          "evening",
          "short",
          "good"
        ],
        "c": 1
      },
      {
        "q": "“bugun” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "today",
          "one",
          "yesterday",
          "tomorrow"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “bugun” ma’nosini bildiradi?",
        "a": [
          "eight",
          "six",
          "today",
          "seven"
        ],
        "c": 2
      },
      {
        "q": "“today” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "bugun",
          "white",
          "green",
          "yellow"
        ],
        "c": 0
      },
      {
        "q": "“bugun” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "good",
          "today",
          "bad",
          "short"
        ],
        "c": 1
      },
      {
        "q": "“ertaga” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "yesterday",
          "one",
          "tomorrow",
          "two"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “ertaga” ma’nosini bildiradi?",
        "a": [
          "nine",
          "eight",
          "tomorrow",
          "seven"
        ],
        "c": 2
      },
      {
        "q": "“tomorrow” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "black",
          "white",
          "ertaga",
          "yellow"
        ],
        "c": 2
      },
      {
        "q": "“ertaga” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "tomorrow",
          "beautiful",
          "good",
          "bad"
        ],
        "c": 0
      },
      {
        "q": "“kecha” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "yesterday",
          "one",
          "two",
          "three"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “kecha” ma’nosini bildiradi?",
        "a": [
          "yesterday",
          "ten",
          "nine",
          "eight"
        ],
        "c": 0
      },
      {
        "q": "“yesterday” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "white",
          "kecha",
          "black",
          "big"
        ],
        "c": 1
      },
      {
        "q": "“kecha” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "fast",
          "beautiful",
          "bad",
          "yesterday"
        ],
        "c": 3
      },
      {
        "q": "“bir” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "three",
          "two",
          "one",
          "four"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “bir” ma’nosini bildiradi?",
        "a": [
          "nine",
          "red",
          "ten",
          "one"
        ],
        "c": 3
      },
      {
        "q": "“one” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "small",
          "bir",
          "black",
          "big"
        ],
        "c": 1
      },
      {
        "q": "“bir” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "one",
          "fast",
          "beautiful",
          "slow"
        ],
        "c": 0
      },
      {
        "q": "“ikki” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "four",
          "three",
          "two",
          "five"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “ikki” ma’nosini bildiradi?",
        "a": [
          "red",
          "two",
          "blue",
          "ten"
        ],
        "c": 1
      },
      {
        "q": "“two” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "ikki",
          "small",
          "big",
          "long"
        ],
        "c": 0
      },
      {
        "q": "“ikki” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "slow",
          "two",
          "fast",
          "to run"
        ],
        "c": 1
      },
      {
        "q": "“uch” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "five",
          "four",
          "three",
          "six"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “uch” ma’nosini bildiradi?",
        "a": [
          "three",
          "green",
          "blue",
          "red"
        ],
        "c": 0
      },
      {
        "q": "“three” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "small",
          "long",
          "uch",
          "short"
        ],
        "c": 2
      },
      {
        "q": "“uch” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to run",
          "slow",
          "to read",
          "three"
        ],
        "c": 3
      },
      {
        "q": "“to‘rt” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "five",
          "four",
          "six",
          "seven"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “to‘rt” ma’nosini bildiradi?",
        "a": [
          "yellow",
          "blue",
          "green",
          "four"
        ],
        "c": 3
      },
      {
        "q": "“four” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "long",
          "to‘rt",
          "short",
          "good"
        ],
        "c": 1
      },
      {
        "q": "“to‘rt” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to read",
          "to write",
          "four",
          "to run"
        ],
        "c": 2
      },
      {
        "q": "“besh” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "five",
          "eight",
          "seven",
          "six"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “besh” ma’nosini bildiradi?",
        "a": [
          "yellow",
          "white",
          "green",
          "five"
        ],
        "c": 3
      },
      {
        "q": "“five” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "good",
          "bad",
          "besh",
          "short"
        ],
        "c": 2
      },
      {
        "q": "“besh” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to write",
          "to read",
          "to speak",
          "five"
        ],
        "c": 3
      },
      {
        "q": "“olti” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "eight",
          "nine",
          "seven",
          "six"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “olti” ma’nosini bildiradi?",
        "a": [
          "six",
          "black",
          "white",
          "yellow"
        ],
        "c": 0
      },
      {
        "q": "“six” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "olti",
          "good",
          "bad",
          "beautiful"
        ],
        "c": 0
      },
      {
        "q": "“olti” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to write",
          "to speak",
          "to listen",
          "six"
        ],
        "c": 3
      },
      {
        "q": "“yetti” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "nine",
          "eight",
          "ten",
          "seven"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “yetti” ma’nosini bildiradi?",
        "a": [
          "seven",
          "black",
          "white",
          "big"
        ],
        "c": 0
      },
      {
        "q": "“seven” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "yetti",
          "bad",
          "fast",
          "beautiful"
        ],
        "c": 0
      },
      {
        "q": "“yetti” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "seven",
          "to listen",
          "to see",
          "to speak"
        ],
        "c": 0
      },
      {
        "q": "“sakkiz” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "eight",
          "nine",
          "red",
          "ten"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “sakkiz” ma’nosini bildiradi?",
        "a": [
          "eight",
          "black",
          "big",
          "small"
        ],
        "c": 0
      },
      {
        "q": "“eight” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "fast",
          "slow",
          "beautiful",
          "sakkiz"
        ],
        "c": 3
      },
      {
        "q": "“sakkiz” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to see",
          "eight",
          "to listen",
          "to go"
        ],
        "c": 1
      },
      {
        "q": "“to‘qqiz” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "nine",
          "ten",
          "blue",
          "red"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “to‘qqiz” ma’nosini bildiradi?",
        "a": [
          "long",
          "nine",
          "big",
          "small"
        ],
        "c": 1
      },
      {
        "q": "“nine” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to run",
          "slow",
          "to‘qqiz",
          "fast"
        ],
        "c": 2
      },
      {
        "q": "“to‘qqiz” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to see",
          "to go",
          "to come",
          "nine"
        ],
        "c": 3
      },
      {
        "q": "“o‘n” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "blue",
          "green",
          "ten",
          "red"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “o‘n” ma’nosini bildiradi?",
        "a": [
          "short",
          "ten",
          "long",
          "small"
        ],
        "c": 1
      },
      {
        "q": "“ten” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "o‘n",
          "to read",
          "slow",
          "to run"
        ],
        "c": 0
      },
      {
        "q": "“o‘n” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to come",
          "to eat",
          "to go",
          "ten"
        ],
        "c": 3
      },
      {
        "q": "“qizil” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "yellow",
          "green",
          "blue",
          "red"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “qizil” ma’nosini bildiradi?",
        "a": [
          "long",
          "short",
          "red",
          "good"
        ],
        "c": 2
      },
      {
        "q": "“red” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to write",
          "to read",
          "qizil",
          "to run"
        ],
        "c": 2
      },
      {
        "q": "“qizil” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to eat",
          "red",
          "to drink",
          "to come"
        ],
        "c": 1
      },
      {
        "q": "“ko‘k” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "yellow",
          "white",
          "blue",
          "green"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “ko‘k” ma’nosini bildiradi?",
        "a": [
          "bad",
          "good",
          "blue",
          "short"
        ],
        "c": 2
      },
      {
        "q": "“blue” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to write",
          "ko‘k",
          "to read",
          "to speak"
        ],
        "c": 1
      },
      {
        "q": "“ko‘k” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to sleep",
          "to drink",
          "blue",
          "to eat"
        ],
        "c": 2
      },
      {
        "q": "“yashil” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "yellow",
          "green",
          "white",
          "black"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “yashil” ma’nosini bildiradi?",
        "a": [
          "beautiful",
          "green",
          "good",
          "bad"
        ],
        "c": 1
      },
      {
        "q": "“green” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to listen",
          "to speak",
          "yashil",
          "to write"
        ],
        "c": 2
      },
      {
        "q": "“yashil” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "banana",
          "green",
          "to drink",
          "to sleep"
        ],
        "c": 1
      },
      {
        "q": "“sariq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "white",
          "black",
          "yellow",
          "big"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “sariq” ma’nosini bildiradi?",
        "a": [
          "fast",
          "bad",
          "yellow",
          "beautiful"
        ],
        "c": 2
      },
      {
        "q": "“yellow” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to listen",
          "to see",
          "to speak",
          "sariq"
        ],
        "c": 3
      },
      {
        "q": "“sariq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "grapes",
          "yellow",
          "to sleep",
          "banana"
        ],
        "c": 1
      },
      {
        "q": "“oq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "black",
          "small",
          "big",
          "white"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “oq” ma’nosini bildiradi?",
        "a": [
          "white",
          "slow",
          "beautiful",
          "fast"
        ],
        "c": 0
      },
      {
        "q": "“white” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to go",
          "to listen",
          "to see",
          "oq"
        ],
        "c": 3
      },
      {
        "q": "“oq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "carrot",
          "banana",
          "white",
          "grapes"
        ],
        "c": 2
      },
      {
        "q": "“qora” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "small",
          "big",
          "long",
          "black"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “qora” ma’nosini bildiradi?",
        "a": [
          "slow",
          "black",
          "fast",
          "to run"
        ],
        "c": 1
      },
      {
        "q": "“black” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to come",
          "qora",
          "to go",
          "to see"
        ],
        "c": 1
      },
      {
        "q": "“qora” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "black",
          "grapes",
          "potato",
          "carrot"
        ],
        "c": 0
      },
      {
        "q": "“katta” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "short",
          "big",
          "small",
          "long"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “katta” ma’nosini bildiradi?",
        "a": [
          "to read",
          "to run",
          "slow",
          "big"
        ],
        "c": 3
      },
      {
        "q": "“big” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to eat",
          "to come",
          "to go",
          "katta"
        ],
        "c": 3
      },
      {
        "q": "“katta” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "rice pilaf",
          "potato",
          "big",
          "carrot"
        ],
        "c": 2
      },
      {
        "q": "“kichik” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "short",
          "long",
          "good",
          "small"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “kichik” ma’nosini bildiradi?",
        "a": [
          "small",
          "to run",
          "to read",
          "to write"
        ],
        "c": 0
      },
      {
        "q": "“small” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to eat",
          "to come",
          "kichik",
          "to drink"
        ],
        "c": 2
      },
      {
        "q": "“kichik” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "potato",
          "tea",
          "small",
          "rice pilaf"
        ],
        "c": 2
      },
      {
        "q": "“uzun” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "short",
          "long",
          "bad",
          "good"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “uzun” ma’nosini bildiradi?",
        "a": [
          "to read",
          "to write",
          "long",
          "to speak"
        ],
        "c": 2
      },
      {
        "q": "“long” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to eat",
          "uzun",
          "to drink",
          "to sleep"
        ],
        "c": 1
      },
      {
        "q": "“uzun” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "juice",
          "rice pilaf",
          "long",
          "tea"
        ],
        "c": 2
      },
      {
        "q": "“qisqa” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "bad",
          "short",
          "good",
          "beautiful"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “qisqa” ma’nosini bildiradi?",
        "a": [
          "to speak",
          "short",
          "to listen",
          "to write"
        ],
        "c": 1
      },
      {
        "q": "“short” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to sleep",
          "qisqa",
          "banana",
          "to drink"
        ],
        "c": 1
      },
      {
        "q": "“qisqa” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "day",
          "short",
          "tea",
          "juice"
        ],
        "c": 1
      },
      {
        "q": "“yaxshi” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "good",
          "beautiful",
          "bad",
          "fast"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “yaxshi” ma’nosini bildiradi?",
        "a": [
          "good",
          "to see",
          "to speak",
          "to listen"
        ],
        "c": 0
      },
      {
        "q": "“good” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to sleep",
          "banana",
          "grapes",
          "yaxshi"
        ],
        "c": 3
      },
      {
        "q": "“yaxshi” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "day",
          "good",
          "night",
          "juice"
        ],
        "c": 1
      },
      {
        "q": "“yomon” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "beautiful",
          "bad",
          "fast",
          "slow"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “yomon” ma’nosini bildiradi?",
        "a": [
          "to see",
          "to go",
          "bad",
          "to listen"
        ],
        "c": 2
      },
      {
        "q": "“bad” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "yomon",
          "carrot",
          "grapes",
          "banana"
        ],
        "c": 0
      },
      {
        "q": "“yomon” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "morning",
          "bad",
          "day",
          "night"
        ],
        "c": 1
      },
      {
        "q": "“chiroyli” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "fast",
          "to run",
          "beautiful",
          "slow"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “chiroyli” ma’nosini bildiradi?",
        "a": [
          "to see",
          "to go",
          "to come",
          "beautiful"
        ],
        "c": 3
      },
      {
        "q": "“beautiful” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "chiroyli",
          "carrot",
          "potato",
          "grapes"
        ],
        "c": 0
      },
      {
        "q": "“chiroyli” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "evening",
          "night",
          "morning",
          "beautiful"
        ],
        "c": 3
      },
      {
        "q": "“tez” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to run",
          "to read",
          "fast",
          "slow"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “tez” ma’nosini bildiradi?",
        "a": [
          "to eat",
          "fast",
          "to go",
          "to come"
        ],
        "c": 1
      },
      {
        "q": "“fast” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "tez",
          "rice pilaf",
          "potato",
          "carrot"
        ],
        "c": 0
      },
      {
        "q": "“tez” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "morning",
          "today",
          "fast",
          "evening"
        ],
        "c": 2
      },
      {
        "q": "“sekin” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to write",
          "to read",
          "slow",
          "to run"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “sekin” ma’nosini bildiradi?",
        "a": [
          "to drink",
          "to come",
          "slow",
          "to eat"
        ],
        "c": 2
      },
      {
        "q": "“slow” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "rice pilaf",
          "potato",
          "sekin",
          "tea"
        ],
        "c": 2
      },
      {
        "q": "“sekin” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "today",
          "slow",
          "tomorrow",
          "evening"
        ],
        "c": 1
      },
      {
        "q": "“yugurmoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to write",
          "to read",
          "to speak",
          "to run"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “yugurmoq” ma’nosini bildiradi?",
        "a": [
          "to eat",
          "to sleep",
          "to drink",
          "to run"
        ],
        "c": 3
      },
      {
        "q": "“to run” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "yugurmoq",
          "rice pilaf",
          "juice",
          "tea"
        ],
        "c": 0
      },
      {
        "q": "“yugurmoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "yesterday",
          "today",
          "to run",
          "tomorrow"
        ],
        "c": 2
      },
      {
        "q": "“o‘qimoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to speak",
          "to read",
          "to listen",
          "to write"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “o‘qimoq” ma’nosini bildiradi?",
        "a": [
          "to sleep",
          "to read",
          "to drink",
          "banana"
        ],
        "c": 1
      },
      {
        "q": "“to read” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "day",
          "juice",
          "tea",
          "o‘qimoq"
        ],
        "c": 3
      },
      {
        "q": "“o‘qimoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to read",
          "yesterday",
          "tomorrow",
          "one"
        ],
        "c": 0
      },
      {
        "q": "“yozmoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to see",
          "to listen",
          "to speak",
          "to write"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “yozmoq” ma’nosini bildiradi?",
        "a": [
          "banana",
          "to sleep",
          "grapes",
          "to write"
        ],
        "c": 3
      },
      {
        "q": "“to write” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "night",
          "yozmoq",
          "juice",
          "day"
        ],
        "c": 1
      },
      {
        "q": "“yozmoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "one",
          "two",
          "to write",
          "yesterday"
        ],
        "c": 2
      },
      {
        "q": "“gapirmoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to speak",
          "to listen",
          "to see",
          "to go"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “gapirmoq” ma’nosini bildiradi?",
        "a": [
          "banana",
          "carrot",
          "to speak",
          "grapes"
        ],
        "c": 2
      },
      {
        "q": "“to speak” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "day",
          "morning",
          "gapirmoq",
          "night"
        ],
        "c": 2
      },
      {
        "q": "“gapirmoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "three",
          "one",
          "two",
          "to speak"
        ],
        "c": 3
      },
      {
        "q": "“tinglamoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to come",
          "to listen",
          "to see",
          "to go"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “tinglamoq” ma’nosini bildiradi?",
        "a": [
          "carrot",
          "grapes",
          "to listen",
          "potato"
        ],
        "c": 2
      },
      {
        "q": "“to listen” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "evening",
          "night",
          "tinglamoq",
          "morning"
        ],
        "c": 2
      },
      {
        "q": "“tinglamoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "three",
          "four",
          "to listen",
          "two"
        ],
        "c": 2
      },
      {
        "q": "“ko‘rmoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to eat",
          "to go",
          "to see",
          "to come"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “ko‘rmoq” ma’nosini bildiradi?",
        "a": [
          "rice pilaf",
          "carrot",
          "to see",
          "potato"
        ],
        "c": 2
      },
      {
        "q": "“to see” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "morning",
          "ko‘rmoq",
          "today",
          "evening"
        ],
        "c": 1
      },
      {
        "q": "“ko‘rmoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to see",
          "four",
          "five",
          "three"
        ],
        "c": 0
      },
      {
        "q": "“bormoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to go",
          "to eat",
          "to come",
          "to drink"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “bormoq” ma’nosini bildiradi?",
        "a": [
          "potato",
          "tea",
          "to go",
          "rice pilaf"
        ],
        "c": 2
      },
      {
        "q": "“to go” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "bormoq",
          "evening",
          "tomorrow",
          "today"
        ],
        "c": 0
      },
      {
        "q": "“bormoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "four",
          "to go",
          "five",
          "six"
        ],
        "c": 1
      },
      {
        "q": "“kelmoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to sleep",
          "to drink",
          "to come",
          "to eat"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “kelmoq” ma’nosini bildiradi?",
        "a": [
          "juice",
          "tea",
          "rice pilaf",
          "to come"
        ],
        "c": 3
      },
      {
        "q": "“to come” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "kelmoq",
          "tomorrow",
          "yesterday",
          "today"
        ],
        "c": 0
      },
      {
        "q": "“kelmoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "seven",
          "five",
          "to come",
          "six"
        ],
        "c": 2
      },
      {
        "q": "“yemoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "banana",
          "to drink",
          "to eat",
          "to sleep"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “yemoq” ma’nosini bildiradi?",
        "a": [
          "tea",
          "to eat",
          "day",
          "juice"
        ],
        "c": 1
      },
      {
        "q": "“to eat” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "yemoq",
          "one",
          "yesterday",
          "tomorrow"
        ],
        "c": 0
      },
      {
        "q": "“yemoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "seven",
          "six",
          "to eat",
          "eight"
        ],
        "c": 2
      },
      {
        "q": "“ichmoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "banana",
          "to drink",
          "grapes",
          "to sleep"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “ichmoq” ma’nosini bildiradi?",
        "a": [
          "day",
          "juice",
          "to drink",
          "night"
        ],
        "c": 2
      },
      {
        "q": "“to drink” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "yesterday",
          "two",
          "one",
          "ichmoq"
        ],
        "c": 3
      },
      {
        "q": "“ichmoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "eight",
          "nine",
          "seven",
          "to drink"
        ],
        "c": 3
      },
      {
        "q": "“uxlamoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to sleep",
          "grapes",
          "banana",
          "carrot"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “uxlamoq” ma’nosini bildiradi?",
        "a": [
          "morning",
          "to sleep",
          "day",
          "night"
        ],
        "c": 1
      },
      {
        "q": "“to sleep” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "two",
          "one",
          "uxlamoq",
          "three"
        ],
        "c": 2
      },
      {
        "q": "“uxlamoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "eight",
          "nine",
          "to sleep",
          "ten"
        ],
        "c": 2
      }
    ]
  },
  "4": {
    "Rus tili": [
      {
        "q": "“to‘rt” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "четыре",
          "пять",
          "шесть",
          "семь"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “to‘rt” ma’nosini bildiradi?",
        "a": [
          "жёлтый",
          "зелёный",
          "четыре",
          "синий"
        ],
        "c": 2
      },
      {
        "q": "“четыре” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "короткий",
          "хороший",
          "to‘rt",
          "длинный"
        ],
        "c": 2
      },
      {
        "q": "“to‘rt” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "читать",
          "бегать",
          "писать",
          "четыре"
        ],
        "c": 3
      },
      {
        "q": "“besh” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "семь",
          "шесть",
          "восемь",
          "пять"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “besh” ma’nosini bildiradi?",
        "a": [
          "жёлтый",
          "зелёный",
          "пять",
          "белый"
        ],
        "c": 2
      },
      {
        "q": "“пять” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "короткий",
          "хороший",
          "плохой",
          "besh"
        ],
        "c": 3
      },
      {
        "q": "“besh” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "читать",
          "говорить",
          "писать",
          "пять"
        ],
        "c": 3
      },
      {
        "q": "“olti” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "восемь",
          "девять",
          "шесть",
          "семь"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “olti” ma’nosini bildiradi?",
        "a": [
          "жёлтый",
          "шесть",
          "чёрный",
          "белый"
        ],
        "c": 1
      },
      {
        "q": "“шесть” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "olti",
          "красивый",
          "хороший",
          "плохой"
        ],
        "c": 0
      },
      {
        "q": "“olti” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "шесть",
          "говорить",
          "слушать",
          "писать"
        ],
        "c": 0
      },
      {
        "q": "“yetti” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "десять",
          "девять",
          "семь",
          "восемь"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “yetti” ma’nosini bildiradi?",
        "a": [
          "большой",
          "чёрный",
          "белый",
          "семь"
        ],
        "c": 3
      },
      {
        "q": "“семь” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "плохой",
          "yetti",
          "красивый",
          "быстрый"
        ],
        "c": 1
      },
      {
        "q": "“yetti” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "говорить",
          "слушать",
          "семь",
          "видеть"
        ],
        "c": 2
      },
      {
        "q": "“sakkiz” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "десять",
          "девять",
          "восемь",
          "красный"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “sakkiz” ma’nosini bildiradi?",
        "a": [
          "большой",
          "восемь",
          "чёрный",
          "маленький"
        ],
        "c": 1
      },
      {
        "q": "“восемь” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "красивый",
          "sakkiz",
          "быстрый",
          "медленный"
        ],
        "c": 1
      },
      {
        "q": "“sakkiz” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "слушать",
          "идти",
          "видеть",
          "восемь"
        ],
        "c": 3
      },
      {
        "q": "“to‘qqiz” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "красный",
          "десять",
          "синий",
          "девять"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “to‘qqiz” ma’nosini bildiradi?",
        "a": [
          "длинный",
          "девять",
          "большой",
          "маленький"
        ],
        "c": 1
      },
      {
        "q": "“девять” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "быстрый",
          "to‘qqiz",
          "медленный",
          "бегать"
        ],
        "c": 1
      },
      {
        "q": "“to‘qqiz” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "идти",
          "девять",
          "приходить",
          "видеть"
        ],
        "c": 1
      },
      {
        "q": "“o‘n” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "синий",
          "десять",
          "красный",
          "зелёный"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “o‘n” ma’nosini bildiradi?",
        "a": [
          "длинный",
          "маленький",
          "десять",
          "короткий"
        ],
        "c": 2
      },
      {
        "q": "“десять” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "o‘n",
          "медленный",
          "бегать",
          "читать"
        ],
        "c": 0
      },
      {
        "q": "“o‘n” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "есть",
          "идти",
          "приходить",
          "десять"
        ],
        "c": 3
      },
      {
        "q": "“qizil” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "жёлтый",
          "зелёный",
          "красный",
          "синий"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “qizil” ma’nosini bildiradi?",
        "a": [
          "хороший",
          "короткий",
          "длинный",
          "красный"
        ],
        "c": 3
      },
      {
        "q": "“красный” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "писать",
          "читать",
          "qizil",
          "бегать"
        ],
        "c": 2
      },
      {
        "q": "“qizil” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "есть",
          "красный",
          "пить",
          "приходить"
        ],
        "c": 1
      },
      {
        "q": "“ko‘k” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "зелёный",
          "белый",
          "синий",
          "жёлтый"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “ko‘k” ma’nosini bildiradi?",
        "a": [
          "короткий",
          "плохой",
          "хороший",
          "синий"
        ],
        "c": 3
      },
      {
        "q": "“синий” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "читать",
          "говорить",
          "ko‘k",
          "писать"
        ],
        "c": 2
      },
      {
        "q": "“ko‘k” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "есть",
          "пить",
          "спать",
          "синий"
        ],
        "c": 3
      },
      {
        "q": "“yashil” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "зелёный",
          "белый",
          "жёлтый",
          "чёрный"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “yashil” ma’nosini bildiradi?",
        "a": [
          "красивый",
          "хороший",
          "зелёный",
          "плохой"
        ],
        "c": 2
      },
      {
        "q": "“зелёный” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "говорить",
          "писать",
          "yashil",
          "слушать"
        ],
        "c": 2
      },
      {
        "q": "“yashil” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "играть",
          "спать",
          "зелёный",
          "пить"
        ],
        "c": 2
      },
      {
        "q": "“sariq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "большой",
          "белый",
          "жёлтый",
          "чёрный"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “sariq” ma’nosini bildiradi?",
        "a": [
          "плохой",
          "красивый",
          "жёлтый",
          "быстрый"
        ],
        "c": 2
      },
      {
        "q": "“жёлтый” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "слушать",
          "sariq",
          "говорить",
          "видеть"
        ],
        "c": 1
      },
      {
        "q": "“sariq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "жёлтый",
          "спать",
          "кошка",
          "играть"
        ],
        "c": 0
      },
      {
        "q": "“oq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "белый",
          "большой",
          "маленький",
          "чёрный"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “oq” ma’nosini bildiradi?",
        "a": [
          "быстрый",
          "красивый",
          "медленный",
          "белый"
        ],
        "c": 3
      },
      {
        "q": "“белый” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "видеть",
          "слушать",
          "идти",
          "oq"
        ],
        "c": 3
      },
      {
        "q": "“oq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "играть",
          "собака",
          "белый",
          "кошка"
        ],
        "c": 2
      },
      {
        "q": "“qora” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "чёрный",
          "большой",
          "длинный",
          "маленький"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “qora” ma’nosini bildiradi?",
        "a": [
          "быстрый",
          "медленный",
          "бегать",
          "чёрный"
        ],
        "c": 3
      },
      {
        "q": "“чёрный” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "видеть",
          "идти",
          "приходить",
          "qora"
        ],
        "c": 3
      },
      {
        "q": "“qora” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "птица",
          "чёрный",
          "собака",
          "кошка"
        ],
        "c": 1
      },
      {
        "q": "“katta” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "маленький",
          "длинный",
          "короткий",
          "большой"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “katta” ma’nosini bildiradi?",
        "a": [
          "медленный",
          "бегать",
          "читать",
          "большой"
        ],
        "c": 3
      },
      {
        "q": "“большой” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "есть",
          "идти",
          "katta",
          "приходить"
        ],
        "c": 2
      },
      {
        "q": "“katta” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "птица",
          "собака",
          "рыба",
          "большой"
        ],
        "c": 3
      },
      {
        "q": "“kichik” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "длинный",
          "хороший",
          "короткий",
          "маленький"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “kichik” ma’nosini bildiradi?",
        "a": [
          "писать",
          "бегать",
          "маленький",
          "читать"
        ],
        "c": 2
      },
      {
        "q": "“маленький” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "kichik",
          "есть",
          "пить",
          "приходить"
        ],
        "c": 0
      },
      {
        "q": "“kichik” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "птица",
          "маленький",
          "лошадь",
          "рыба"
        ],
        "c": 1
      },
      {
        "q": "“uzun” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "плохой",
          "короткий",
          "хороший",
          "длинный"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “uzun” ma’nosini bildiradi?",
        "a": [
          "длинный",
          "говорить",
          "читать",
          "писать"
        ],
        "c": 0
      },
      {
        "q": "“длинный” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "есть",
          "спать",
          "пить",
          "uzun"
        ],
        "c": 3
      },
      {
        "q": "“uzun” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "лошадь",
          "длинный",
          "корова",
          "рыба"
        ],
        "c": 1
      },
      {
        "q": "“qisqa” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "короткий",
          "хороший",
          "красивый",
          "плохой"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “qisqa” ma’nosini bildiradi?",
        "a": [
          "писать",
          "говорить",
          "короткий",
          "слушать"
        ],
        "c": 2
      },
      {
        "q": "“короткий” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "qisqa",
          "играть",
          "пить",
          "спать"
        ],
        "c": 0
      },
      {
        "q": "“qisqa” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "короткий",
          "солнце",
          "корова",
          "лошадь"
        ],
        "c": 0
      },
      {
        "q": "“yaxshi” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "быстрый",
          "плохой",
          "хороший",
          "красивый"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “yaxshi” ma’nosini bildiradi?",
        "a": [
          "говорить",
          "видеть",
          "слушать",
          "хороший"
        ],
        "c": 3
      },
      {
        "q": "“хороший” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "кошка",
          "играть",
          "yaxshi",
          "спать"
        ],
        "c": 2
      },
      {
        "q": "“yaxshi” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "корова",
          "луна",
          "солнце",
          "хороший"
        ],
        "c": 3
      },
      {
        "q": "“yomon” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "красивый",
          "плохой",
          "быстрый",
          "медленный"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “yomon” ma’nosini bildiradi?",
        "a": [
          "плохой",
          "видеть",
          "идти",
          "слушать"
        ],
        "c": 0
      },
      {
        "q": "“плохой” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "играть",
          "собака",
          "yomon",
          "кошка"
        ],
        "c": 2
      },
      {
        "q": "“yomon” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "звезда",
          "луна",
          "солнце",
          "плохой"
        ],
        "c": 3
      },
      {
        "q": "“chiroyli” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "красивый",
          "бегать",
          "медленный",
          "быстрый"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “chiroyli” ma’nosini bildiradi?",
        "a": [
          "видеть",
          "приходить",
          "красивый",
          "идти"
        ],
        "c": 2
      },
      {
        "q": "“красивый” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "chiroyli",
          "птица",
          "кошка",
          "собака"
        ],
        "c": 0
      },
      {
        "q": "“chiroyli” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "дерево",
          "красивый",
          "луна",
          "звезда"
        ],
        "c": 1
      },
      {
        "q": "“tez” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "читать",
          "бегать",
          "быстрый",
          "медленный"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “tez” ma’nosini bildiradi?",
        "a": [
          "приходить",
          "идти",
          "быстрый",
          "есть"
        ],
        "c": 2
      },
      {
        "q": "“быстрый” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "птица",
          "собака",
          "tez",
          "рыба"
        ],
        "c": 2
      },
      {
        "q": "“tez” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "звезда",
          "дерево",
          "быстрый",
          "цветок"
        ],
        "c": 2
      },
      {
        "q": "“sekin” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "читать",
          "медленный",
          "писать",
          "бегать"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “sekin” ma’nosini bildiradi?",
        "a": [
          "пить",
          "есть",
          "приходить",
          "медленный"
        ],
        "c": 3
      },
      {
        "q": "“медленный” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "лошадь",
          "птица",
          "sekin",
          "рыба"
        ],
        "c": 2
      },
      {
        "q": "“sekin” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "сад",
          "цветок",
          "дерево",
          "медленный"
        ],
        "c": 3
      },
      {
        "q": "“yugurmoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "говорить",
          "бегать",
          "писать",
          "читать"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “yugurmoq” ma’nosini bildiradi?",
        "a": [
          "бегать",
          "пить",
          "есть",
          "спать"
        ],
        "c": 0
      },
      {
        "q": "“бегать” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "yugurmoq",
          "корова",
          "рыба",
          "лошадь"
        ],
        "c": 0
      },
      {
        "q": "“yugurmoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "город",
          "бегать",
          "сад",
          "цветок"
        ],
        "c": 1
      },
      {
        "q": "“o‘qimoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "слушать",
          "говорить",
          "писать",
          "читать"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “o‘qimoq” ma’nosini bildiradi?",
        "a": [
          "играть",
          "читать",
          "пить",
          "спать"
        ],
        "c": 1
      },
      {
        "q": "“читать” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "солнце",
          "корова",
          "o‘qimoq",
          "лошадь"
        ],
        "c": 2
      },
      {
        "q": "“o‘qimoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "деревня",
          "сад",
          "читать",
          "город"
        ],
        "c": 2
      },
      {
        "q": "“yozmoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "писать",
          "говорить",
          "слушать",
          "видеть"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “yozmoq” ma’nosini bildiradi?",
        "a": [
          "кошка",
          "играть",
          "писать",
          "спать"
        ],
        "c": 2
      },
      {
        "q": "“писать” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "yozmoq",
          "луна",
          "солнце",
          "корова"
        ],
        "c": 0
      },
      {
        "q": "“yozmoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "город",
          "дорога",
          "писать",
          "деревня"
        ],
        "c": 2
      },
      {
        "q": "“gapirmoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "говорить",
          "идти",
          "слушать",
          "видеть"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “gapirmoq” ma’nosini bildiradi?",
        "a": [
          "играть",
          "говорить",
          "кошка",
          "собака"
        ],
        "c": 1
      },
      {
        "q": "“говорить” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "звезда",
          "gapirmoq",
          "солнце",
          "луна"
        ],
        "c": 1
      },
      {
        "q": "“gapirmoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "машина",
          "дорога",
          "говорить",
          "деревня"
        ],
        "c": 2
      },
      {
        "q": "“tinglamoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "слушать",
          "приходить",
          "идти",
          "видеть"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “tinglamoq” ma’nosini bildiradi?",
        "a": [
          "птица",
          "кошка",
          "слушать",
          "собака"
        ],
        "c": 2
      },
      {
        "q": "“слушать” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "tinglamoq",
          "дерево",
          "звезда",
          "луна"
        ],
        "c": 0
      },
      {
        "q": "“tinglamoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "четыре",
          "дорога",
          "слушать",
          "машина"
        ],
        "c": 2
      },
      {
        "q": "“ko‘rmoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "приходить",
          "идти",
          "есть",
          "видеть"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “ko‘rmoq” ma’nosini bildiradi?",
        "a": [
          "собака",
          "птица",
          "рыба",
          "видеть"
        ],
        "c": 3
      },
      {
        "q": "“видеть” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "цветок",
          "дерево",
          "звезда",
          "ko‘rmoq"
        ],
        "c": 3
      },
      {
        "q": "“ko‘rmoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "четыре",
          "пять",
          "видеть",
          "машина"
        ],
        "c": 2
      },
      {
        "q": "“bormoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "есть",
          "пить",
          "приходить",
          "идти"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “bormoq” ma’nosini bildiradi?",
        "a": [
          "идти",
          "птица",
          "лошадь",
          "рыба"
        ],
        "c": 0
      },
      {
        "q": "“идти” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "сад",
          "цветок",
          "bormoq",
          "дерево"
        ],
        "c": 2
      },
      {
        "q": "“bormoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "шесть",
          "пять",
          "четыре",
          "идти"
        ],
        "c": 3
      },
      {
        "q": "“kelmoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "пить",
          "есть",
          "приходить",
          "спать"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “kelmoq” ma’nosini bildiradi?",
        "a": [
          "рыба",
          "корова",
          "лошадь",
          "приходить"
        ],
        "c": 3
      },
      {
        "q": "“приходить” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "цветок",
          "город",
          "kelmoq",
          "сад"
        ],
        "c": 2
      },
      {
        "q": "“kelmoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "пять",
          "шесть",
          "семь",
          "приходить"
        ],
        "c": 3
      },
      {
        "q": "“yemoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "пить",
          "играть",
          "спать",
          "есть"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “yemoq” ma’nosini bildiradi?",
        "a": [
          "лошадь",
          "есть",
          "корова",
          "солнце"
        ],
        "c": 1
      },
      {
        "q": "“есть” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "yemoq",
          "город",
          "деревня",
          "сад"
        ],
        "c": 0
      },
      {
        "q": "“yemoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "семь",
          "есть",
          "шесть",
          "восемь"
        ],
        "c": 1
      },
      {
        "q": "“ichmoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "спать",
          "играть",
          "пить",
          "кошка"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “ichmoq” ma’nosini bildiradi?",
        "a": [
          "луна",
          "корова",
          "солнце",
          "пить"
        ],
        "c": 3
      },
      {
        "q": "“пить” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "дорога",
          "деревня",
          "город",
          "ichmoq"
        ],
        "c": 3
      },
      {
        "q": "“ichmoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "восемь",
          "пить",
          "семь",
          "девять"
        ],
        "c": 1
      },
      {
        "q": "“uxlamoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "кошка",
          "играть",
          "спать",
          "собака"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “uxlamoq” ma’nosini bildiradi?",
        "a": [
          "солнце",
          "луна",
          "спать",
          "звезда"
        ],
        "c": 2
      },
      {
        "q": "“спать” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "uxlamoq",
          "деревня",
          "машина",
          "дорога"
        ],
        "c": 0
      },
      {
        "q": "“uxlamoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "девять",
          "восемь",
          "спать",
          "десять"
        ],
        "c": 2
      },
      {
        "q": "“o‘ynamoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "кошка",
          "собака",
          "играть",
          "птица"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “o‘ynamoq” ma’nosini bildiradi?",
        "a": [
          "звезда",
          "играть",
          "дерево",
          "луна"
        ],
        "c": 1
      },
      {
        "q": "“играть” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "четыре",
          "дорога",
          "машина",
          "o‘ynamoq"
        ],
        "c": 3
      },
      {
        "q": "“o‘ynamoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "десять",
          "девять",
          "красный",
          "играть"
        ],
        "c": 3
      },
      {
        "q": "“mushuk” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "собака",
          "рыба",
          "птица",
          "кошка"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “mushuk” ma’nosini bildiradi?",
        "a": [
          "цветок",
          "дерево",
          "кошка",
          "звезда"
        ],
        "c": 2
      },
      {
        "q": "“кошка” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "mushuk",
          "машина",
          "четыре",
          "пять"
        ],
        "c": 0
      },
      {
        "q": "“mushuk” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "синий",
          "красный",
          "десять",
          "кошка"
        ],
        "c": 3
      },
      {
        "q": "“it” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "рыба",
          "собака",
          "птица",
          "лошадь"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “it” ma’nosini bildiradi?",
        "a": [
          "дерево",
          "сад",
          "цветок",
          "собака"
        ],
        "c": 3
      },
      {
        "q": "“собака” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "шесть",
          "пять",
          "it",
          "четыре"
        ],
        "c": 2
      },
      {
        "q": "“it” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "красный",
          "собака",
          "синий",
          "зелёный"
        ],
        "c": 1
      },
      {
        "q": "“qush” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "лошадь",
          "корова",
          "рыба",
          "птица"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “qush” ma’nosini bildiradi?",
        "a": [
          "сад",
          "цветок",
          "птица",
          "город"
        ],
        "c": 2
      },
      {
        "q": "“птица” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "шесть",
          "пять",
          "семь",
          "qush"
        ],
        "c": 3
      },
      {
        "q": "“qush” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "зелёный",
          "жёлтый",
          "птица",
          "синий"
        ],
        "c": 2
      },
      {
        "q": "“baliq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "рыба",
          "корова",
          "лошадь",
          "солнце"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “baliq” ma’nosini bildiradi?",
        "a": [
          "город",
          "рыба",
          "сад",
          "деревня"
        ],
        "c": 1
      },
      {
        "q": "“рыба” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "семь",
          "восемь",
          "шесть",
          "baliq"
        ],
        "c": 3
      },
      {
        "q": "“baliq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "зелёный",
          "жёлтый",
          "белый",
          "рыба"
        ],
        "c": 3
      },
      {
        "q": "“ot” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "солнце",
          "лошадь",
          "луна",
          "корова"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “ot” ma’nosini bildiradi?",
        "a": [
          "лошадь",
          "дорога",
          "деревня",
          "город"
        ],
        "c": 0
      },
      {
        "q": "“лошадь” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "семь",
          "восемь",
          "ot",
          "девять"
        ],
        "c": 2
      },
      {
        "q": "“ot” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "чёрный",
          "белый",
          "лошадь",
          "жёлтый"
        ],
        "c": 2
      },
      {
        "q": "“sigir” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "звезда",
          "луна",
          "корова",
          "солнце"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “sigir” ma’nosini bildiradi?",
        "a": [
          "дорога",
          "деревня",
          "корова",
          "машина"
        ],
        "c": 2
      },
      {
        "q": "“корова” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "десять",
          "восемь",
          "девять",
          "sigir"
        ],
        "c": 3
      },
      {
        "q": "“sigir” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "корова",
          "большой",
          "чёрный",
          "белый"
        ],
        "c": 0
      },
      {
        "q": "“quyosh” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "луна",
          "звезда",
          "дерево",
          "солнце"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “quyosh” ma’nosini bildiradi?",
        "a": [
          "солнце",
          "дорога",
          "четыре",
          "машина"
        ],
        "c": 0
      },
      {
        "q": "“солнце” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "quyosh",
          "девять",
          "десять",
          "красный"
        ],
        "c": 0
      },
      {
        "q": "“quyosh” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "маленький",
          "большой",
          "чёрный",
          "солнце"
        ],
        "c": 3
      },
      {
        "q": "“oy” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "луна",
          "звезда",
          "цветок",
          "дерево"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “oy” ma’nosini bildiradi?",
        "a": [
          "машина",
          "луна",
          "четыре",
          "пять"
        ],
        "c": 1
      },
      {
        "q": "“луна” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "синий",
          "oy",
          "десять",
          "красный"
        ],
        "c": 1
      },
      {
        "q": "“oy” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "большой",
          "маленький",
          "луна",
          "длинный"
        ],
        "c": 2
      },
      {
        "q": "“yulduz” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "звезда",
          "дерево",
          "цветок",
          "сад"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “yulduz” ma’nosini bildiradi?",
        "a": [
          "шесть",
          "четыре",
          "пять",
          "звезда"
        ],
        "c": 3
      },
      {
        "q": "“звезда” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "синий",
          "yulduz",
          "красный",
          "зелёный"
        ],
        "c": 1
      },
      {
        "q": "“yulduz” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "короткий",
          "длинный",
          "звезда",
          "маленький"
        ],
        "c": 2
      },
      {
        "q": "“daraxt” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "сад",
          "город",
          "цветок",
          "дерево"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “daraxt” ma’nosini bildiradi?",
        "a": [
          "пять",
          "дерево",
          "шесть",
          "семь"
        ],
        "c": 1
      },
      {
        "q": "“дерево” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "синий",
          "жёлтый",
          "зелёный",
          "daraxt"
        ],
        "c": 3
      },
      {
        "q": "“daraxt” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "хороший",
          "длинный",
          "дерево",
          "короткий"
        ],
        "c": 2
      },
      {
        "q": "“gul” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "сад",
          "цветок",
          "деревня",
          "город"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “gul” ma’nosini bildiradi?",
        "a": [
          "цветок",
          "восемь",
          "семь",
          "шесть"
        ],
        "c": 0
      },
      {
        "q": "“цветок” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "зелёный",
          "жёлтый",
          "белый",
          "gul"
        ],
        "c": 3
      },
      {
        "q": "“gul” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "цветок",
          "хороший",
          "плохой",
          "короткий"
        ],
        "c": 0
      },
      {
        "q": "“bog‘” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "город",
          "сад",
          "деревня",
          "дорога"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “bog‘” ma’nosini bildiradi?",
        "a": [
          "семь",
          "девять",
          "сад",
          "восемь"
        ],
        "c": 2
      },
      {
        "q": "“сад” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "bog‘",
          "жёлтый",
          "белый",
          "чёрный"
        ],
        "c": 0
      },
      {
        "q": "“bog‘” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "хороший",
          "сад",
          "красивый",
          "плохой"
        ],
        "c": 1
      },
      {
        "q": "“shahar” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "дорога",
          "машина",
          "деревня",
          "город"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “shahar” ma’nosini bildiradi?",
        "a": [
          "девять",
          "десять",
          "город",
          "восемь"
        ],
        "c": 2
      },
      {
        "q": "“город” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "shahar",
          "белый",
          "чёрный",
          "большой"
        ],
        "c": 0
      },
      {
        "q": "“shahar” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "красивый",
          "город",
          "быстрый",
          "плохой"
        ],
        "c": 1
      },
      {
        "q": "“qishloq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "четыре",
          "деревня",
          "дорога",
          "машина"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “qishloq” ma’nosini bildiradi?",
        "a": [
          "деревня",
          "девять",
          "десять",
          "красный"
        ],
        "c": 0
      },
      {
        "q": "“деревня” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "большой",
          "чёрный",
          "маленький",
          "qishloq"
        ],
        "c": 3
      },
      {
        "q": "“qishloq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "деревня",
          "красивый",
          "быстрый",
          "медленный"
        ],
        "c": 0
      },
      {
        "q": "“yo‘l” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "дорога",
          "машина",
          "четыре",
          "пять"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “yo‘l” ma’nosini bildiradi?",
        "a": [
          "красный",
          "десять",
          "дорога",
          "синий"
        ],
        "c": 2
      },
      {
        "q": "“дорога” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "маленький",
          "большой",
          "yo‘l",
          "длинный"
        ],
        "c": 2
      },
      {
        "q": "“yo‘l” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "медленный",
          "дорога",
          "быстрый",
          "бегать"
        ],
        "c": 1
      },
      {
        "q": "“mashina” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "машина",
          "пять",
          "шесть",
          "четыре"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “mashina” ma’nosini bildiradi?",
        "a": [
          "зелёный",
          "машина",
          "красный",
          "синий"
        ],
        "c": 1
      },
      {
        "q": "“машина” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "короткий",
          "маленький",
          "длинный",
          "mashina"
        ],
        "c": 3
      },
      {
        "q": "“mashina” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "читать",
          "машина",
          "медленный",
          "бегать"
        ],
        "c": 1
      }
    ],
    "Ingliz tili": [
      {
        "q": "“to‘rt” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "four",
          "seven",
          "five",
          "six"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “to‘rt” ma’nosini bildiradi?",
        "a": [
          "green",
          "blue",
          "yellow",
          "four"
        ],
        "c": 3
      },
      {
        "q": "“four” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "short",
          "to‘rt",
          "long",
          "good"
        ],
        "c": 1
      },
      {
        "q": "“to‘rt” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to run",
          "to read",
          "four",
          "to write"
        ],
        "c": 2
      },
      {
        "q": "“besh” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "six",
          "eight",
          "five",
          "seven"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “besh” ma’nosini bildiradi?",
        "a": [
          "white",
          "five",
          "green",
          "yellow"
        ],
        "c": 1
      },
      {
        "q": "“five” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "besh",
          "bad",
          "good",
          "short"
        ],
        "c": 0
      },
      {
        "q": "“besh” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to read",
          "five",
          "to write",
          "to speak"
        ],
        "c": 1
      },
      {
        "q": "“olti” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "nine",
          "seven",
          "six",
          "eight"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “olti” ma’nosini bildiradi?",
        "a": [
          "yellow",
          "six",
          "white",
          "black"
        ],
        "c": 1
      },
      {
        "q": "“six” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "olti",
          "beautiful",
          "good",
          "bad"
        ],
        "c": 0
      },
      {
        "q": "“olti” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to write",
          "to listen",
          "six",
          "to speak"
        ],
        "c": 2
      },
      {
        "q": "“yetti” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "nine",
          "ten",
          "seven",
          "eight"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “yetti” ma’nosini bildiradi?",
        "a": [
          "black",
          "seven",
          "big",
          "white"
        ],
        "c": 1
      },
      {
        "q": "“seven” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "beautiful",
          "yetti",
          "fast",
          "bad"
        ],
        "c": 1
      },
      {
        "q": "“yetti” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to speak",
          "to listen",
          "seven",
          "to see"
        ],
        "c": 2
      },
      {
        "q": "“sakkiz” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "red",
          "nine",
          "eight",
          "ten"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “sakkiz” ma’nosini bildiradi?",
        "a": [
          "big",
          "small",
          "black",
          "eight"
        ],
        "c": 3
      },
      {
        "q": "“eight” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "beautiful",
          "fast",
          "sakkiz",
          "slow"
        ],
        "c": 2
      },
      {
        "q": "“sakkiz” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "eight",
          "to listen",
          "to go",
          "to see"
        ],
        "c": 0
      },
      {
        "q": "“to‘qqiz” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "red",
          "nine",
          "blue",
          "ten"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “to‘qqiz” ma’nosini bildiradi?",
        "a": [
          "small",
          "long",
          "nine",
          "big"
        ],
        "c": 2
      },
      {
        "q": "“nine” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to‘qqiz",
          "slow",
          "fast",
          "to run"
        ],
        "c": 0
      },
      {
        "q": "“to‘qqiz” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to come",
          "to see",
          "to go",
          "nine"
        ],
        "c": 3
      },
      {
        "q": "“o‘n” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "green",
          "red",
          "ten",
          "blue"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “o‘n” ma’nosini bildiradi?",
        "a": [
          "small",
          "short",
          "ten",
          "long"
        ],
        "c": 2
      },
      {
        "q": "“ten” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "o‘n",
          "to run",
          "to read",
          "slow"
        ],
        "c": 0
      },
      {
        "q": "“o‘n” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to go",
          "to eat",
          "ten",
          "to come"
        ],
        "c": 2
      },
      {
        "q": "“qizil” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "blue",
          "red",
          "yellow",
          "green"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “qizil” ma’nosini bildiradi?",
        "a": [
          "red",
          "long",
          "good",
          "short"
        ],
        "c": 0
      },
      {
        "q": "“red” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to run",
          "to write",
          "qizil",
          "to read"
        ],
        "c": 2
      },
      {
        "q": "“qizil” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to drink",
          "to eat",
          "red",
          "to come"
        ],
        "c": 2
      },
      {
        "q": "“ko‘k” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "green",
          "white",
          "yellow",
          "blue"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “ko‘k” ma’nosini bildiradi?",
        "a": [
          "blue",
          "short",
          "bad",
          "good"
        ],
        "c": 0
      },
      {
        "q": "“blue” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "ko‘k",
          "to read",
          "to write",
          "to speak"
        ],
        "c": 0
      },
      {
        "q": "“ko‘k” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "blue",
          "to drink",
          "to eat",
          "to sleep"
        ],
        "c": 0
      },
      {
        "q": "“yashil” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "yellow",
          "white",
          "black",
          "green"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “yashil” ma’nosini bildiradi?",
        "a": [
          "good",
          "beautiful",
          "green",
          "bad"
        ],
        "c": 2
      },
      {
        "q": "“green” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to write",
          "to speak",
          "yashil",
          "to listen"
        ],
        "c": 2
      },
      {
        "q": "“yashil” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to drink",
          "to sleep",
          "to play",
          "green"
        ],
        "c": 3
      },
      {
        "q": "“sariq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "yellow",
          "white",
          "big",
          "black"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “sariq” ma’nosini bildiradi?",
        "a": [
          "yellow",
          "bad",
          "beautiful",
          "fast"
        ],
        "c": 0
      },
      {
        "q": "“yellow” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to see",
          "sariq",
          "to speak",
          "to listen"
        ],
        "c": 1
      },
      {
        "q": "“sariq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to sleep",
          "cat",
          "to play",
          "yellow"
        ],
        "c": 3
      },
      {
        "q": "“oq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "small",
          "big",
          "black",
          "white"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “oq” ma’nosini bildiradi?",
        "a": [
          "white",
          "beautiful",
          "slow",
          "fast"
        ],
        "c": 0
      },
      {
        "q": "“white” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to see",
          "oq",
          "to listen",
          "to go"
        ],
        "c": 1
      },
      {
        "q": "“oq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "cat",
          "to play",
          "white",
          "dog"
        ],
        "c": 2
      },
      {
        "q": "“qora” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "long",
          "black",
          "small",
          "big"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “qora” ma’nosini bildiradi?",
        "a": [
          "to run",
          "slow",
          "fast",
          "black"
        ],
        "c": 3
      },
      {
        "q": "“black” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to come",
          "qora",
          "to go",
          "to see"
        ],
        "c": 1
      },
      {
        "q": "“qora” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "bird",
          "black",
          "dog",
          "cat"
        ],
        "c": 1
      },
      {
        "q": "“katta” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "long",
          "short",
          "big",
          "small"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “katta” ma’nosini bildiradi?",
        "a": [
          "slow",
          "to run",
          "big",
          "to read"
        ],
        "c": 2
      },
      {
        "q": "“big” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to eat",
          "to go",
          "katta",
          "to come"
        ],
        "c": 2
      },
      {
        "q": "“katta” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "fish",
          "bird",
          "big",
          "dog"
        ],
        "c": 2
      },
      {
        "q": "“kichik” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "small",
          "long",
          "short",
          "good"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “kichik” ma’nosini bildiradi?",
        "a": [
          "small",
          "to run",
          "to write",
          "to read"
        ],
        "c": 0
      },
      {
        "q": "“small” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to eat",
          "kichik",
          "to drink",
          "to come"
        ],
        "c": 1
      },
      {
        "q": "“kichik” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "fish",
          "horse",
          "bird",
          "small"
        ],
        "c": 3
      },
      {
        "q": "“uzun” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "long",
          "good",
          "short",
          "bad"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “uzun” ma’nosini bildiradi?",
        "a": [
          "to speak",
          "long",
          "to write",
          "to read"
        ],
        "c": 1
      },
      {
        "q": "“long” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to drink",
          "to eat",
          "uzun",
          "to sleep"
        ],
        "c": 2
      },
      {
        "q": "“uzun” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "cow",
          "horse",
          "long",
          "fish"
        ],
        "c": 2
      },
      {
        "q": "“qisqa” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "good",
          "short",
          "beautiful",
          "bad"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “qisqa” ma’nosini bildiradi?",
        "a": [
          "to speak",
          "to write",
          "short",
          "to listen"
        ],
        "c": 2
      },
      {
        "q": "“short” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to sleep",
          "to play",
          "qisqa",
          "to drink"
        ],
        "c": 2
      },
      {
        "q": "“qisqa” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "horse",
          "short",
          "sun",
          "cow"
        ],
        "c": 1
      },
      {
        "q": "“yaxshi” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "good",
          "bad",
          "fast",
          "beautiful"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “yaxshi” ma’nosini bildiradi?",
        "a": [
          "to see",
          "good",
          "to speak",
          "to listen"
        ],
        "c": 1
      },
      {
        "q": "“good” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "cat",
          "to play",
          "yaxshi",
          "to sleep"
        ],
        "c": 2
      },
      {
        "q": "“yaxshi” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "good",
          "moon",
          "cow",
          "sun"
        ],
        "c": 0
      },
      {
        "q": "“yomon” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "bad",
          "slow",
          "fast",
          "beautiful"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “yomon” ma’nosini bildiradi?",
        "a": [
          "bad",
          "to see",
          "to listen",
          "to go"
        ],
        "c": 0
      },
      {
        "q": "“bad” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "dog",
          "cat",
          "yomon",
          "to play"
        ],
        "c": 2
      },
      {
        "q": "“yomon” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "bad",
          "star",
          "sun",
          "moon"
        ],
        "c": 0
      },
      {
        "q": "“chiroyli” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "fast",
          "slow",
          "to run",
          "beautiful"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “chiroyli” ma’nosini bildiradi?",
        "a": [
          "to see",
          "to come",
          "beautiful",
          "to go"
        ],
        "c": 2
      },
      {
        "q": "“beautiful” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "dog",
          "chiroyli",
          "bird",
          "cat"
        ],
        "c": 1
      },
      {
        "q": "“chiroyli” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "beautiful",
          "star",
          "tree",
          "moon"
        ],
        "c": 0
      },
      {
        "q": "“tez” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "slow",
          "fast",
          "to read",
          "to run"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “tez” ma’nosini bildiradi?",
        "a": [
          "to eat",
          "fast",
          "to come",
          "to go"
        ],
        "c": 1
      },
      {
        "q": "“fast” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "tez",
          "bird",
          "fish",
          "dog"
        ],
        "c": 0
      },
      {
        "q": "“tez” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "tree",
          "flower",
          "star",
          "fast"
        ],
        "c": 3
      },
      {
        "q": "“sekin” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to read",
          "to write",
          "to run",
          "slow"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “sekin” ma’nosini bildiradi?",
        "a": [
          "to come",
          "to eat",
          "slow",
          "to drink"
        ],
        "c": 2
      },
      {
        "q": "“slow” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "fish",
          "horse",
          "bird",
          "sekin"
        ],
        "c": 3
      },
      {
        "q": "“sekin” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "tree",
          "slow",
          "flower",
          "garden"
        ],
        "c": 1
      },
      {
        "q": "“yugurmoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to write",
          "to run",
          "to read",
          "to speak"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “yugurmoq” ma’nosini bildiradi?",
        "a": [
          "to drink",
          "to run",
          "to eat",
          "to sleep"
        ],
        "c": 1
      },
      {
        "q": "“to run” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "fish",
          "yugurmoq",
          "cow",
          "horse"
        ],
        "c": 1
      },
      {
        "q": "“yugurmoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to run",
          "garden",
          "city",
          "flower"
        ],
        "c": 0
      },
      {
        "q": "“o‘qimoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to read",
          "to write",
          "to listen",
          "to speak"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “o‘qimoq” ma’nosini bildiradi?",
        "a": [
          "to sleep",
          "to read",
          "to drink",
          "to play"
        ],
        "c": 1
      },
      {
        "q": "“to read” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "sun",
          "cow",
          "horse",
          "o‘qimoq"
        ],
        "c": 3
      },
      {
        "q": "“o‘qimoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to read",
          "village",
          "city",
          "garden"
        ],
        "c": 0
      },
      {
        "q": "“yozmoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to speak",
          "to write",
          "to see",
          "to listen"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “yozmoq” ma’nosini bildiradi?",
        "a": [
          "to sleep",
          "to write",
          "cat",
          "to play"
        ],
        "c": 1
      },
      {
        "q": "“to write” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "yozmoq",
          "sun",
          "cow",
          "moon"
        ],
        "c": 0
      },
      {
        "q": "“yozmoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "city",
          "village",
          "to write",
          "road"
        ],
        "c": 2
      },
      {
        "q": "“gapirmoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to go",
          "to speak",
          "to listen",
          "to see"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “gapirmoq” ma’nosini bildiradi?",
        "a": [
          "cat",
          "to play",
          "dog",
          "to speak"
        ],
        "c": 3
      },
      {
        "q": "“to speak” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "star",
          "sun",
          "moon",
          "gapirmoq"
        ],
        "c": 3
      },
      {
        "q": "“gapirmoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "road",
          "car",
          "to speak",
          "village"
        ],
        "c": 2
      },
      {
        "q": "“tinglamoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to come",
          "to go",
          "to listen",
          "to see"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “tinglamoq” ma’nosini bildiradi?",
        "a": [
          "dog",
          "to listen",
          "bird",
          "cat"
        ],
        "c": 1
      },
      {
        "q": "“to listen” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "tree",
          "moon",
          "star",
          "tinglamoq"
        ],
        "c": 3
      },
      {
        "q": "“tinglamoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "car",
          "road",
          "to listen",
          "four"
        ],
        "c": 2
      },
      {
        "q": "“ko‘rmoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to go",
          "to come",
          "to eat",
          "to see"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “ko‘rmoq” ma’nosini bildiradi?",
        "a": [
          "bird",
          "to see",
          "fish",
          "dog"
        ],
        "c": 1
      },
      {
        "q": "“to see” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "tree",
          "flower",
          "star",
          "ko‘rmoq"
        ],
        "c": 3
      },
      {
        "q": "“ko‘rmoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "car",
          "to see",
          "five",
          "four"
        ],
        "c": 1
      },
      {
        "q": "“bormoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to go",
          "to eat",
          "to drink",
          "to come"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “bormoq” ma’nosini bildiradi?",
        "a": [
          "bird",
          "fish",
          "to go",
          "horse"
        ],
        "c": 2
      },
      {
        "q": "“to go” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "flower",
          "tree",
          "garden",
          "bormoq"
        ],
        "c": 3
      },
      {
        "q": "“bormoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "four",
          "to go",
          "five",
          "six"
        ],
        "c": 1
      },
      {
        "q": "“kelmoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to drink",
          "to come",
          "to sleep",
          "to eat"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “kelmoq” ma’nosini bildiradi?",
        "a": [
          "fish",
          "horse",
          "to come",
          "cow"
        ],
        "c": 2
      },
      {
        "q": "“to come” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "garden",
          "kelmoq",
          "flower",
          "city"
        ],
        "c": 1
      },
      {
        "q": "“kelmoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "seven",
          "five",
          "to come",
          "six"
        ],
        "c": 2
      },
      {
        "q": "“yemoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to play",
          "to drink",
          "to sleep",
          "to eat"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “yemoq” ma’nosini bildiradi?",
        "a": [
          "to eat",
          "horse",
          "cow",
          "sun"
        ],
        "c": 0
      },
      {
        "q": "“to eat” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "yemoq",
          "city",
          "village",
          "garden"
        ],
        "c": 0
      },
      {
        "q": "“yemoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "eight",
          "seven",
          "to eat",
          "six"
        ],
        "c": 2
      },
      {
        "q": "“ichmoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to drink",
          "to play",
          "cat",
          "to sleep"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “ichmoq” ma’nosini bildiradi?",
        "a": [
          "sun",
          "to drink",
          "cow",
          "moon"
        ],
        "c": 1
      },
      {
        "q": "“to drink” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "road",
          "ichmoq",
          "city",
          "village"
        ],
        "c": 1
      },
      {
        "q": "“ichmoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to drink",
          "nine",
          "eight",
          "seven"
        ],
        "c": 0
      },
      {
        "q": "“uxlamoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to sleep",
          "cat",
          "dog",
          "to play"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “uxlamoq” ma’nosini bildiradi?",
        "a": [
          "moon",
          "sun",
          "star",
          "to sleep"
        ],
        "c": 3
      },
      {
        "q": "“to sleep” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "village",
          "road",
          "car",
          "uxlamoq"
        ],
        "c": 3
      },
      {
        "q": "“uxlamoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "ten",
          "to sleep",
          "eight",
          "nine"
        ],
        "c": 1
      },
      {
        "q": "“o‘ynamoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to play",
          "bird",
          "dog",
          "cat"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “o‘ynamoq” ma’nosini bildiradi?",
        "a": [
          "tree",
          "moon",
          "to play",
          "star"
        ],
        "c": 2
      },
      {
        "q": "“to play” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "road",
          "car",
          "o‘ynamoq",
          "four"
        ],
        "c": 2
      },
      {
        "q": "“o‘ynamoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "ten",
          "to play",
          "red",
          "nine"
        ],
        "c": 1
      },
      {
        "q": "“mushuk” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "cat",
          "dog",
          "bird",
          "fish"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “mushuk” ma’nosini bildiradi?",
        "a": [
          "cat",
          "star",
          "tree",
          "flower"
        ],
        "c": 0
      },
      {
        "q": "“cat” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "mushuk",
          "five",
          "car",
          "four"
        ],
        "c": 0
      },
      {
        "q": "“mushuk” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "blue",
          "ten",
          "cat",
          "red"
        ],
        "c": 2
      },
      {
        "q": "“it” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "fish",
          "dog",
          "horse",
          "bird"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “it” ma’nosini bildiradi?",
        "a": [
          "tree",
          "garden",
          "dog",
          "flower"
        ],
        "c": 2
      },
      {
        "q": "“dog” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "four",
          "five",
          "it",
          "six"
        ],
        "c": 2
      },
      {
        "q": "“it” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "red",
          "green",
          "dog",
          "blue"
        ],
        "c": 2
      },
      {
        "q": "“qush” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "fish",
          "bird",
          "cow",
          "horse"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “qush” ma’nosini bildiradi?",
        "a": [
          "city",
          "bird",
          "garden",
          "flower"
        ],
        "c": 1
      },
      {
        "q": "“bird” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "qush",
          "seven",
          "six",
          "five"
        ],
        "c": 0
      },
      {
        "q": "“qush” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "green",
          "yellow",
          "blue",
          "bird"
        ],
        "c": 3
      },
      {
        "q": "“baliq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "horse",
          "sun",
          "cow",
          "fish"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “baliq” ma’nosini bildiradi?",
        "a": [
          "fish",
          "garden",
          "village",
          "city"
        ],
        "c": 0
      },
      {
        "q": "“fish” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "baliq",
          "seven",
          "six",
          "eight"
        ],
        "c": 0
      },
      {
        "q": "“baliq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "yellow",
          "green",
          "fish",
          "white"
        ],
        "c": 2
      },
      {
        "q": "“ot” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "horse",
          "moon",
          "cow",
          "sun"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “ot” ma’nosini bildiradi?",
        "a": [
          "horse",
          "city",
          "village",
          "road"
        ],
        "c": 0
      },
      {
        "q": "“horse” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "nine",
          "eight",
          "seven",
          "ot"
        ],
        "c": 3
      },
      {
        "q": "“ot” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "horse",
          "yellow",
          "white",
          "black"
        ],
        "c": 0
      },
      {
        "q": "“sigir” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "star",
          "moon",
          "sun",
          "cow"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “sigir” ma’nosini bildiradi?",
        "a": [
          "cow",
          "car",
          "road",
          "village"
        ],
        "c": 0
      },
      {
        "q": "“cow” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "eight",
          "sigir",
          "ten",
          "nine"
        ],
        "c": 1
      },
      {
        "q": "“sigir” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "big",
          "white",
          "cow",
          "black"
        ],
        "c": 2
      },
      {
        "q": "“quyosh” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "moon",
          "star",
          "sun",
          "tree"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “quyosh” ma’nosini bildiradi?",
        "a": [
          "sun",
          "four",
          "car",
          "road"
        ],
        "c": 0
      },
      {
        "q": "“sun” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "nine",
          "ten",
          "red",
          "quyosh"
        ],
        "c": 3
      },
      {
        "q": "“quyosh” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "small",
          "big",
          "black",
          "sun"
        ],
        "c": 3
      },
      {
        "q": "“oy” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "moon",
          "flower",
          "tree",
          "star"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “oy” ma’nosini bildiradi?",
        "a": [
          "four",
          "moon",
          "car",
          "five"
        ],
        "c": 1
      },
      {
        "q": "“moon” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "red",
          "ten",
          "blue",
          "oy"
        ],
        "c": 3
      },
      {
        "q": "“oy” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "big",
          "long",
          "moon",
          "small"
        ],
        "c": 2
      },
      {
        "q": "“yulduz” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "garden",
          "flower",
          "star",
          "tree"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “yulduz” ma’nosini bildiradi?",
        "a": [
          "five",
          "six",
          "four",
          "star"
        ],
        "c": 3
      },
      {
        "q": "“star” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "yulduz",
          "green",
          "red",
          "blue"
        ],
        "c": 0
      },
      {
        "q": "“yulduz” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "star",
          "long",
          "short",
          "small"
        ],
        "c": 0
      },
      {
        "q": "“daraxt” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "tree",
          "flower",
          "city",
          "garden"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “daraxt” ma’nosini bildiradi?",
        "a": [
          "five",
          "six",
          "seven",
          "tree"
        ],
        "c": 3
      },
      {
        "q": "“tree” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "yellow",
          "green",
          "blue",
          "daraxt"
        ],
        "c": 3
      },
      {
        "q": "“daraxt” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "tree",
          "short",
          "good",
          "long"
        ],
        "c": 0
      },
      {
        "q": "“gul” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "flower",
          "city",
          "garden",
          "village"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “gul” ma’nosini bildiradi?",
        "a": [
          "eight",
          "flower",
          "seven",
          "six"
        ],
        "c": 1
      },
      {
        "q": "“flower” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "yellow",
          "gul",
          "white",
          "green"
        ],
        "c": 1
      },
      {
        "q": "“gul” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "good",
          "short",
          "bad",
          "flower"
        ],
        "c": 3
      },
      {
        "q": "“bog‘” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "garden",
          "village",
          "road",
          "city"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “bog‘” ma’nosini bildiradi?",
        "a": [
          "nine",
          "seven",
          "garden",
          "eight"
        ],
        "c": 2
      },
      {
        "q": "“garden” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "yellow",
          "white",
          "bog‘",
          "black"
        ],
        "c": 2
      },
      {
        "q": "“bog‘” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "beautiful",
          "good",
          "garden",
          "bad"
        ],
        "c": 2
      },
      {
        "q": "“shahar” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "road",
          "city",
          "car",
          "village"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “shahar” ma’nosini bildiradi?",
        "a": [
          "eight",
          "ten",
          "nine",
          "city"
        ],
        "c": 3
      },
      {
        "q": "“city” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "shahar",
          "black",
          "big",
          "white"
        ],
        "c": 0
      },
      {
        "q": "“shahar” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "beautiful",
          "bad",
          "fast",
          "city"
        ],
        "c": 3
      },
      {
        "q": "“qishloq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "four",
          "village",
          "road",
          "car"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “qishloq” ma’nosini bildiradi?",
        "a": [
          "red",
          "village",
          "nine",
          "ten"
        ],
        "c": 1
      },
      {
        "q": "“village” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "small",
          "big",
          "qishloq",
          "black"
        ],
        "c": 2
      },
      {
        "q": "“qishloq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "village",
          "beautiful",
          "fast",
          "slow"
        ],
        "c": 0
      },
      {
        "q": "“yo‘l” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "four",
          "car",
          "road",
          "five"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “yo‘l” ma’nosini bildiradi?",
        "a": [
          "blue",
          "road",
          "red",
          "ten"
        ],
        "c": 1
      },
      {
        "q": "“road” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "big",
          "yo‘l",
          "small",
          "long"
        ],
        "c": 1
      },
      {
        "q": "“yo‘l” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "fast",
          "slow",
          "road",
          "to run"
        ],
        "c": 2
      },
      {
        "q": "“mashina” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "five",
          "car",
          "six",
          "four"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “mashina” ma’nosini bildiradi?",
        "a": [
          "blue",
          "green",
          "car",
          "red"
        ],
        "c": 2
      },
      {
        "q": "“car” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "long",
          "short",
          "mashina",
          "small"
        ],
        "c": 2
      },
      {
        "q": "“mashina” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to read",
          "car",
          "slow",
          "to run"
        ],
        "c": 1
      }
    ]
  },
  "5": {
    "Rus tili": [
      {
        "q": "“yaxshi” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "красивый",
          "хороший",
          "быстрый",
          "плохой"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “yaxshi” ma’nosini bildiradi?",
        "a": [
          "видеть",
          "говорить",
          "хороший",
          "слушать"
        ],
        "c": 2
      },
      {
        "q": "“хороший” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "играть",
          "yaxshi",
          "спать",
          "кошка"
        ],
        "c": 1
      },
      {
        "q": "“yaxshi” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "солнце",
          "корова",
          "хороший",
          "луна"
        ],
        "c": 2
      },
      {
        "q": "“yomon” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "плохой",
          "медленный",
          "красивый",
          "быстрый"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “yomon” ma’nosini bildiradi?",
        "a": [
          "плохой",
          "идти",
          "видеть",
          "слушать"
        ],
        "c": 0
      },
      {
        "q": "“плохой” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "кошка",
          "играть",
          "yomon",
          "собака"
        ],
        "c": 2
      },
      {
        "q": "“yomon” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "плохой",
          "солнце",
          "луна",
          "звезда"
        ],
        "c": 0
      },
      {
        "q": "“chiroyli” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "медленный",
          "бегать",
          "быстрый",
          "красивый"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “chiroyli” ma’nosini bildiradi?",
        "a": [
          "видеть",
          "идти",
          "приходить",
          "красивый"
        ],
        "c": 3
      },
      {
        "q": "“красивый” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "птица",
          "собака",
          "кошка",
          "chiroyli"
        ],
        "c": 3
      },
      {
        "q": "“chiroyli” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "красивый",
          "звезда",
          "луна",
          "дерево"
        ],
        "c": 0
      },
      {
        "q": "“tez” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "быстрый",
          "читать",
          "медленный",
          "бегать"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “tez” ma’nosini bildiradi?",
        "a": [
          "приходить",
          "есть",
          "идти",
          "быстрый"
        ],
        "c": 3
      },
      {
        "q": "“быстрый” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "собака",
          "птица",
          "рыба",
          "tez"
        ],
        "c": 3
      },
      {
        "q": "“tez” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "дерево",
          "звезда",
          "быстрый",
          "цветок"
        ],
        "c": 2
      },
      {
        "q": "“sekin” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "бегать",
          "читать",
          "писать",
          "медленный"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “sekin” ma’nosini bildiradi?",
        "a": [
          "медленный",
          "есть",
          "приходить",
          "пить"
        ],
        "c": 0
      },
      {
        "q": "“медленный” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "птица",
          "рыба",
          "sekin",
          "лошадь"
        ],
        "c": 2
      },
      {
        "q": "“sekin” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "цветок",
          "медленный",
          "сад",
          "дерево"
        ],
        "c": 1
      },
      {
        "q": "“yugurmoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "говорить",
          "читать",
          "писать",
          "бегать"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “yugurmoq” ma’nosini bildiradi?",
        "a": [
          "бегать",
          "есть",
          "пить",
          "спать"
        ],
        "c": 0
      },
      {
        "q": "“бегать” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "лошадь",
          "корова",
          "рыба",
          "yugurmoq"
        ],
        "c": 3
      },
      {
        "q": "“yugurmoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "бегать",
          "город",
          "цветок",
          "сад"
        ],
        "c": 0
      },
      {
        "q": "“o‘qimoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "говорить",
          "слушать",
          "писать",
          "читать"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “o‘qimoq” ma’nosini bildiradi?",
        "a": [
          "играть",
          "читать",
          "спать",
          "пить"
        ],
        "c": 1
      },
      {
        "q": "“читать” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "корова",
          "солнце",
          "o‘qimoq",
          "лошадь"
        ],
        "c": 2
      },
      {
        "q": "“o‘qimoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "деревня",
          "город",
          "сад",
          "читать"
        ],
        "c": 3
      },
      {
        "q": "“yozmoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "видеть",
          "слушать",
          "писать",
          "говорить"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “yozmoq” ma’nosini bildiradi?",
        "a": [
          "спать",
          "писать",
          "кошка",
          "играть"
        ],
        "c": 1
      },
      {
        "q": "“писать” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "yozmoq",
          "солнце",
          "корова",
          "луна"
        ],
        "c": 0
      },
      {
        "q": "“yozmoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "писать",
          "город",
          "деревня",
          "дорога"
        ],
        "c": 0
      },
      {
        "q": "“gapirmoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "видеть",
          "слушать",
          "идти",
          "говорить"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “gapirmoq” ma’nosini bildiradi?",
        "a": [
          "играть",
          "говорить",
          "кошка",
          "собака"
        ],
        "c": 1
      },
      {
        "q": "“говорить” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "звезда",
          "солнце",
          "луна",
          "gapirmoq"
        ],
        "c": 3
      },
      {
        "q": "“gapirmoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "деревня",
          "дорога",
          "говорить",
          "машина"
        ],
        "c": 2
      },
      {
        "q": "“tinglamoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "идти",
          "видеть",
          "слушать",
          "приходить"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “tinglamoq” ma’nosini bildiradi?",
        "a": [
          "кошка",
          "слушать",
          "птица",
          "собака"
        ],
        "c": 1
      },
      {
        "q": "“слушать” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "tinglamoq",
          "дерево",
          "луна",
          "звезда"
        ],
        "c": 0
      },
      {
        "q": "“tinglamoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "слушать",
          "автобус",
          "дорога",
          "машина"
        ],
        "c": 0
      },
      {
        "q": "“ko‘rmoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "видеть",
          "приходить",
          "есть",
          "идти"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “ko‘rmoq” ma’nosini bildiradi?",
        "a": [
          "видеть",
          "птица",
          "рыба",
          "собака"
        ],
        "c": 0
      },
      {
        "q": "“видеть” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "ko‘rmoq",
          "дерево",
          "цветок",
          "звезда"
        ],
        "c": 0
      },
      {
        "q": "“ko‘rmoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "машина",
          "автобус",
          "поезд",
          "видеть"
        ],
        "c": 3
      },
      {
        "q": "“bormoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "пить",
          "идти",
          "приходить",
          "есть"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “bormoq” ma’nosini bildiradi?",
        "a": [
          "рыба",
          "птица",
          "идти",
          "лошадь"
        ],
        "c": 2
      },
      {
        "q": "“идти” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "сад",
          "цветок",
          "bormoq",
          "дерево"
        ],
        "c": 2
      },
      {
        "q": "“bormoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "поезд",
          "врач",
          "автобус",
          "идти"
        ],
        "c": 3
      },
      {
        "q": "“kelmoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "приходить",
          "есть",
          "спать",
          "пить"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “kelmoq” ma’nosini bildiradi?",
        "a": [
          "рыба",
          "корова",
          "лошадь",
          "приходить"
        ],
        "c": 3
      },
      {
        "q": "“приходить” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "kelmoq",
          "сад",
          "город",
          "цветок"
        ],
        "c": 0
      },
      {
        "q": "“kelmoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "приходить",
          "поезд",
          "магазин",
          "врач"
        ],
        "c": 0
      },
      {
        "q": "“yemoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "играть",
          "есть",
          "пить",
          "спать"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “yemoq” ma’nosini bildiradi?",
        "a": [
          "солнце",
          "есть",
          "корова",
          "лошадь"
        ],
        "c": 1
      },
      {
        "q": "“есть” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "деревня",
          "сад",
          "yemoq",
          "город"
        ],
        "c": 2
      },
      {
        "q": "“yemoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "есть",
          "больница",
          "врач",
          "магазин"
        ],
        "c": 0
      },
      {
        "q": "“ichmoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "кошка",
          "пить",
          "спать",
          "играть"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “ichmoq” ma’nosini bildiradi?",
        "a": [
          "луна",
          "корова",
          "пить",
          "солнце"
        ],
        "c": 2
      },
      {
        "q": "“пить” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "город",
          "деревня",
          "дорога",
          "ichmoq"
        ],
        "c": 3
      },
      {
        "q": "“ichmoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "футбол",
          "больница",
          "пить",
          "магазин"
        ],
        "c": 2
      },
      {
        "q": "“uxlamoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "кошка",
          "собака",
          "спать",
          "играть"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “uxlamoq” ma’nosini bildiradi?",
        "a": [
          "спать",
          "звезда",
          "солнце",
          "луна"
        ],
        "c": 0
      },
      {
        "q": "“спать” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "машина",
          "дорога",
          "деревня",
          "uxlamoq"
        ],
        "c": 3
      },
      {
        "q": "“uxlamoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "футбол",
          "больница",
          "спать",
          "музыка"
        ],
        "c": 2
      },
      {
        "q": "“o‘ynamoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "птица",
          "играть",
          "собака",
          "кошка"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “o‘ynamoq” ma’nosini bildiradi?",
        "a": [
          "луна",
          "звезда",
          "дерево",
          "играть"
        ],
        "c": 3
      },
      {
        "q": "“играть” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "дорога",
          "o‘ynamoq",
          "автобус",
          "машина"
        ],
        "c": 1
      },
      {
        "q": "“o‘ynamoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "музыка",
          "футбол",
          "играть",
          "рисунок"
        ],
        "c": 2
      },
      {
        "q": "“mushuk” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "собака",
          "птица",
          "рыба",
          "кошка"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “mushuk” ma’nosini bildiradi?",
        "a": [
          "дерево",
          "цветок",
          "кошка",
          "звезда"
        ],
        "c": 2
      },
      {
        "q": "“кошка” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "автобус",
          "поезд",
          "mushuk",
          "машина"
        ],
        "c": 2
      },
      {
        "q": "“mushuk” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "время",
          "кошка",
          "рисунок",
          "музыка"
        ],
        "c": 1
      },
      {
        "q": "“it” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "лошадь",
          "птица",
          "собака",
          "рыба"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “it” ma’nosini bildiradi?",
        "a": [
          "сад",
          "собака",
          "цветок",
          "дерево"
        ],
        "c": 1
      },
      {
        "q": "“собака” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "поезд",
          "врач",
          "it",
          "автобус"
        ],
        "c": 2
      },
      {
        "q": "“it” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "собака",
          "часы",
          "рисунок",
          "время"
        ],
        "c": 0
      },
      {
        "q": "“qush” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "птица",
          "лошадь",
          "рыба",
          "корова"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “qush” ma’nosini bildiradi?",
        "a": [
          "город",
          "птица",
          "сад",
          "цветок"
        ],
        "c": 1
      },
      {
        "q": "“птица” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "qush",
          "поезд",
          "магазин",
          "врач"
        ],
        "c": 0
      },
      {
        "q": "“qush” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "вопрос",
          "часы",
          "птица",
          "время"
        ],
        "c": 2
      },
      {
        "q": "“baliq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "рыба",
          "солнце",
          "лошадь",
          "корова"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “baliq” ma’nosini bildiradi?",
        "a": [
          "деревня",
          "сад",
          "рыба",
          "город"
        ],
        "c": 2
      },
      {
        "q": "“рыба” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "больница",
          "baliq",
          "магазин",
          "врач"
        ],
        "c": 1
      },
      {
        "q": "“baliq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "рыба",
          "вопрос",
          "ответ",
          "часы"
        ],
        "c": 0
      },
      {
        "q": "“ot” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "корова",
          "солнце",
          "луна",
          "лошадь"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “ot” ma’nosini bildiradi?",
        "a": [
          "деревня",
          "лошадь",
          "дорога",
          "город"
        ],
        "c": 1
      },
      {
        "q": "“лошадь” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "магазин",
          "больница",
          "ot",
          "футбол"
        ],
        "c": 2
      },
      {
        "q": "“ot” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "ответ",
          "язык",
          "вопрос",
          "лошадь"
        ],
        "c": 3
      },
      {
        "q": "“sigir” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "луна",
          "звезда",
          "солнце",
          "корова"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “sigir” ma’nosini bildiradi?",
        "a": [
          "деревня",
          "корова",
          "машина",
          "дорога"
        ],
        "c": 1
      },
      {
        "q": "“корова” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "больница",
          "футбол",
          "музыка",
          "sigir"
        ],
        "c": 3
      },
      {
        "q": "“sigir” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "страна",
          "ответ",
          "язык",
          "корова"
        ],
        "c": 3
      },
      {
        "q": "“quyosh” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "солнце",
          "луна",
          "дерево",
          "звезда"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “quyosh” ma’nosini bildiradi?",
        "a": [
          "автобус",
          "машина",
          "дорога",
          "солнце"
        ],
        "c": 3
      },
      {
        "q": "“солнце” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "музыка",
          "quyosh",
          "рисунок",
          "футбол"
        ],
        "c": 1
      },
      {
        "q": "“quyosh” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "солнце",
          "язык",
          "Узбекистан",
          "страна"
        ],
        "c": 0
      },
      {
        "q": "“oy” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "звезда",
          "дерево",
          "цветок",
          "луна"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “oy” ma’nosini bildiradi?",
        "a": [
          "луна",
          "автобус",
          "поезд",
          "машина"
        ],
        "c": 0
      },
      {
        "q": "“луна” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "музыка",
          "рисунок",
          "время",
          "oy"
        ],
        "c": 3
      },
      {
        "q": "“oy” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "луна",
          "страна",
          "Узбекистан",
          "Ташкент"
        ],
        "c": 0
      },
      {
        "q": "“yulduz” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "сад",
          "цветок",
          "дерево",
          "звезда"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “yulduz” ma’nosini bildiradi?",
        "a": [
          "звезда",
          "поезд",
          "автобус",
          "врач"
        ],
        "c": 0
      },
      {
        "q": "“звезда” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "время",
          "часы",
          "рисунок",
          "yulduz"
        ],
        "c": 3
      },
      {
        "q": "“yulduz” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "понедельник",
          "Узбекистан",
          "звезда",
          "Ташкент"
        ],
        "c": 2
      },
      {
        "q": "“daraxt” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "сад",
          "город",
          "цветок",
          "дерево"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “daraxt” ma’nosini bildiradi?",
        "a": [
          "врач",
          "дерево",
          "поезд",
          "магазин"
        ],
        "c": 1
      },
      {
        "q": "“дерево” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "вопрос",
          "daraxt",
          "время",
          "часы"
        ],
        "c": 1
      },
      {
        "q": "“daraxt” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "хороший",
          "понедельник",
          "дерево",
          "Ташкент"
        ],
        "c": 2
      },
      {
        "q": "“gul” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "цветок",
          "деревня",
          "сад",
          "город"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “gul” ma’nosini bildiradi?",
        "a": [
          "магазин",
          "больница",
          "цветок",
          "врач"
        ],
        "c": 2
      },
      {
        "q": "“цветок” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "ответ",
          "часы",
          "вопрос",
          "gul"
        ],
        "c": 3
      },
      {
        "q": "“gul” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "хороший",
          "цветок",
          "понедельник",
          "плохой"
        ],
        "c": 1
      },
      {
        "q": "“bog‘” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "сад",
          "деревня",
          "город",
          "дорога"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “bog‘” ma’nosini bildiradi?",
        "a": [
          "магазин",
          "футбол",
          "больница",
          "сад"
        ],
        "c": 3
      },
      {
        "q": "“сад” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "язык",
          "вопрос",
          "ответ",
          "bog‘"
        ],
        "c": 3
      },
      {
        "q": "“bog‘” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "сад",
          "хороший",
          "красивый",
          "плохой"
        ],
        "c": 0
      },
      {
        "q": "“shahar” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "машина",
          "город",
          "деревня",
          "дорога"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “shahar” ma’nosini bildiradi?",
        "a": [
          "больница",
          "музыка",
          "футбол",
          "город"
        ],
        "c": 3
      },
      {
        "q": "“город” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "shahar",
          "язык",
          "ответ",
          "страна"
        ],
        "c": 0
      },
      {
        "q": "“shahar” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "плохой",
          "красивый",
          "город",
          "быстрый"
        ],
        "c": 2
      },
      {
        "q": "“qishloq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "автобус",
          "деревня",
          "дорога",
          "машина"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “qishloq” ma’nosini bildiradi?",
        "a": [
          "музыка",
          "деревня",
          "футбол",
          "рисунок"
        ],
        "c": 1
      },
      {
        "q": "“деревня” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "Узбекистан",
          "язык",
          "страна",
          "qishloq"
        ],
        "c": 3
      },
      {
        "q": "“qishloq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "медленный",
          "деревня",
          "красивый",
          "быстрый"
        ],
        "c": 1
      },
      {
        "q": "“yo‘l” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "дорога",
          "машина",
          "автобус",
          "поезд"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “yo‘l” ma’nosini bildiradi?",
        "a": [
          "время",
          "рисунок",
          "дорога",
          "музыка"
        ],
        "c": 2
      },
      {
        "q": "“дорога” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "страна",
          "Ташкент",
          "Узбекистан",
          "yo‘l"
        ],
        "c": 3
      },
      {
        "q": "“yo‘l” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "дорога",
          "быстрый",
          "медленный",
          "бегать"
        ],
        "c": 0
      },
      {
        "q": "“mashina” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "автобус",
          "машина",
          "врач",
          "поезд"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “mashina” ma’nosini bildiradi?",
        "a": [
          "время",
          "часы",
          "машина",
          "рисунок"
        ],
        "c": 2
      },
      {
        "q": "“машина” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "понедельник",
          "Узбекистан",
          "mashina",
          "Ташкент"
        ],
        "c": 2
      },
      {
        "q": "“mashina” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "машина",
          "бегать",
          "читать",
          "медленный"
        ],
        "c": 0
      },
      {
        "q": "“avtobus” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "врач",
          "магазин",
          "поезд",
          "автобус"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “avtobus” ma’nosini bildiradi?",
        "a": [
          "время",
          "часы",
          "вопрос",
          "автобус"
        ],
        "c": 3
      },
      {
        "q": "“автобус” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "avtobus",
          "понедельник",
          "Ташкент",
          "хороший"
        ],
        "c": 0
      },
      {
        "q": "“avtobus” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "читать",
          "писать",
          "бегать",
          "автобус"
        ],
        "c": 3
      },
      {
        "q": "“poyezd” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "магазин",
          "поезд",
          "врач",
          "больница"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “poyezd” ma’nosini bildiradi?",
        "a": [
          "часы",
          "ответ",
          "вопрос",
          "поезд"
        ],
        "c": 3
      },
      {
        "q": "“поезд” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "понедельник",
          "poyezd",
          "хороший",
          "плохой"
        ],
        "c": 1
      },
      {
        "q": "“poyezd” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "поезд",
          "читать",
          "говорить",
          "писать"
        ],
        "c": 0
      },
      {
        "q": "“shifokor” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "больница",
          "врач",
          "футбол",
          "магазин"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “shifokor” ma’nosini bildiradi?",
        "a": [
          "врач",
          "язык",
          "ответ",
          "вопрос"
        ],
        "c": 0
      },
      {
        "q": "“врач” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "хороший",
          "красивый",
          "shifokor",
          "плохой"
        ],
        "c": 2
      },
      {
        "q": "“shifokor” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "говорить",
          "слушать",
          "врач",
          "писать"
        ],
        "c": 2
      },
      {
        "q": "“do‘kon” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "музыка",
          "магазин",
          "больница",
          "футбол"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “do‘kon” ma’nosini bildiradi?",
        "a": [
          "ответ",
          "язык",
          "магазин",
          "страна"
        ],
        "c": 2
      },
      {
        "q": "“магазин” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "красивый",
          "быстрый",
          "плохой",
          "do‘kon"
        ],
        "c": 3
      },
      {
        "q": "“do‘kon” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "магазин",
          "видеть",
          "говорить",
          "слушать"
        ],
        "c": 0
      },
      {
        "q": "“kasalxona” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "рисунок",
          "музыка",
          "больница",
          "футбол"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “kasalxona” ma’nosini bildiradi?",
        "a": [
          "Узбекистан",
          "страна",
          "язык",
          "больница"
        ],
        "c": 3
      },
      {
        "q": "“больница” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "kasalxona",
          "красивый",
          "медленный",
          "быстрый"
        ],
        "c": 0
      },
      {
        "q": "“kasalxona” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "больница",
          "видеть",
          "идти",
          "слушать"
        ],
        "c": 0
      },
      {
        "q": "“futbol” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "футбол",
          "время",
          "музыка",
          "рисунок"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “futbol” ma’nosini bildiradi?",
        "a": [
          "Ташкент",
          "Узбекистан",
          "футбол",
          "страна"
        ],
        "c": 2
      },
      {
        "q": "“футбол” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "futbol",
          "бегать",
          "быстрый",
          "медленный"
        ],
        "c": 0
      },
      {
        "q": "“futbol” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "идти",
          "футбол",
          "приходить",
          "видеть"
        ],
        "c": 1
      },
      {
        "q": "“musiqa” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "часы",
          "музыка",
          "рисунок",
          "время"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “musiqa” ma’nosini bildiradi?",
        "a": [
          "понедельник",
          "Ташкент",
          "Узбекистан",
          "музыка"
        ],
        "c": 3
      },
      {
        "q": "“музыка” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "читать",
          "медленный",
          "musiqa",
          "бегать"
        ],
        "c": 2
      },
      {
        "q": "“musiqa” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "музыка",
          "приходить",
          "идти",
          "есть"
        ],
        "c": 0
      },
      {
        "q": "“rasm” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "рисунок",
          "время",
          "вопрос",
          "часы"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “rasm” ma’nosini bildiradi?",
        "a": [
          "рисунок",
          "хороший",
          "понедельник",
          "Ташкент"
        ],
        "c": 0
      },
      {
        "q": "“рисунок” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "бегать",
          "читать",
          "писать",
          "rasm"
        ],
        "c": 3
      },
      {
        "q": "“rasm” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "приходить",
          "рисунок",
          "пить",
          "есть"
        ],
        "c": 1
      },
      {
        "q": "“vaqt” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "вопрос",
          "время",
          "ответ",
          "часы"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “vaqt” ma’nosini bildiradi?",
        "a": [
          "хороший",
          "время",
          "понедельник",
          "плохой"
        ],
        "c": 1
      },
      {
        "q": "“время” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "читать",
          "говорить",
          "писать",
          "vaqt"
        ],
        "c": 3
      },
      {
        "q": "“vaqt” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "время",
          "пить",
          "спать",
          "есть"
        ],
        "c": 0
      },
      {
        "q": "“soat” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "вопрос",
          "часы",
          "язык",
          "ответ"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “soat” ma’nosini bildiradi?",
        "a": [
          "красивый",
          "хороший",
          "часы",
          "плохой"
        ],
        "c": 2
      },
      {
        "q": "“часы” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "soat",
          "слушать",
          "писать",
          "говорить"
        ],
        "c": 0
      },
      {
        "q": "“soat” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "часы",
          "играть",
          "спать",
          "пить"
        ],
        "c": 0
      },
      {
        "q": "“savol” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "язык",
          "вопрос",
          "ответ",
          "страна"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “savol” ma’nosini bildiradi?",
        "a": [
          "вопрос",
          "красивый",
          "быстрый",
          "плохой"
        ],
        "c": 0
      },
      {
        "q": "“вопрос” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "savol",
          "слушать",
          "говорить",
          "видеть"
        ],
        "c": 0
      },
      {
        "q": "“savol” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "вопрос",
          "кошка",
          "спать",
          "играть"
        ],
        "c": 0
      },
      {
        "q": "“javob” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "Узбекистан",
          "страна",
          "ответ",
          "язык"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “javob” ma’nosini bildiradi?",
        "a": [
          "быстрый",
          "ответ",
          "медленный",
          "красивый"
        ],
        "c": 1
      },
      {
        "q": "“ответ” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "видеть",
          "javob",
          "идти",
          "слушать"
        ],
        "c": 1
      },
      {
        "q": "“javob” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "кошка",
          "ответ",
          "собака",
          "играть"
        ],
        "c": 1
      },
      {
        "q": "“til” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "язык",
          "страна",
          "Ташкент",
          "Узбекистан"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “til” ma’nosini bildiradi?",
        "a": [
          "быстрый",
          "бегать",
          "язык",
          "медленный"
        ],
        "c": 2
      },
      {
        "q": "“язык” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "til",
          "видеть",
          "идти",
          "приходить"
        ],
        "c": 0
      },
      {
        "q": "“til” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "язык",
          "собака",
          "кошка",
          "птица"
        ],
        "c": 0
      },
      {
        "q": "“mamlakat” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "понедельник",
          "Узбекистан",
          "Ташкент",
          "страна"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “mamlakat” ma’nosini bildiradi?",
        "a": [
          "медленный",
          "бегать",
          "читать",
          "страна"
        ],
        "c": 3
      },
      {
        "q": "“страна” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "есть",
          "mamlakat",
          "идти",
          "приходить"
        ],
        "c": 1
      },
      {
        "q": "“mamlakat” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "птица",
          "рыба",
          "страна",
          "собака"
        ],
        "c": 2
      },
      {
        "q": "“O‘zbekiston” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "Ташкент",
          "хороший",
          "Узбекистан",
          "понедельник"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “O‘zbekiston” ma’nosini bildiradi?",
        "a": [
          "писать",
          "бегать",
          "Узбекистан",
          "читать"
        ],
        "c": 2
      },
      {
        "q": "“Узбекистан” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "приходить",
          "пить",
          "O‘zbekiston",
          "есть"
        ],
        "c": 2
      },
      {
        "q": "“O‘zbekiston” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "птица",
          "лошадь",
          "Узбекистан",
          "рыба"
        ],
        "c": 2
      },
      {
        "q": "“Toshkent” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "хороший",
          "понедельник",
          "Ташкент",
          "плохой"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “Toshkent” ma’nosini bildiradi?",
        "a": [
          "писать",
          "говорить",
          "читать",
          "Ташкент"
        ],
        "c": 3
      },
      {
        "q": "“Ташкент” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "Toshkent",
          "спать",
          "пить",
          "есть"
        ],
        "c": 0
      },
      {
        "q": "“Toshkent” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "Ташкент",
          "рыба",
          "лошадь",
          "корова"
        ],
        "c": 0
      },
      {
        "q": "“dushanba” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "красивый",
          "плохой",
          "хороший",
          "понедельник"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “dushanba” ma’nosini bildiradi?",
        "a": [
          "говорить",
          "писать",
          "понедельник",
          "слушать"
        ],
        "c": 2
      },
      {
        "q": "“понедельник” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "играть",
          "пить",
          "спать",
          "dushanba"
        ],
        "c": 3
      },
      {
        "q": "“dushanba” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "солнце",
          "корова",
          "понедельник",
          "лошадь"
        ],
        "c": 2
      }
    ],
    "Ingliz tili": [
      {
        "q": "“yaxshi” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "bad",
          "fast",
          "beautiful",
          "good"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “yaxshi” ma’nosini bildiradi?",
        "a": [
          "good",
          "to speak",
          "to listen",
          "to see"
        ],
        "c": 0
      },
      {
        "q": "“good” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to sleep",
          "cat",
          "yaxshi",
          "to play"
        ],
        "c": 2
      },
      {
        "q": "“yaxshi” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "good",
          "sun",
          "cow",
          "moon"
        ],
        "c": 0
      },
      {
        "q": "“yomon” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "beautiful",
          "fast",
          "slow",
          "bad"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “yomon” ma’nosini bildiradi?",
        "a": [
          "to go",
          "to listen",
          "bad",
          "to see"
        ],
        "c": 2
      },
      {
        "q": "“bad” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "cat",
          "yomon",
          "to play",
          "dog"
        ],
        "c": 1
      },
      {
        "q": "“yomon” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "moon",
          "bad",
          "sun",
          "star"
        ],
        "c": 1
      },
      {
        "q": "“chiroyli” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "beautiful",
          "slow",
          "fast",
          "to run"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “chiroyli” ma’nosini bildiradi?",
        "a": [
          "to come",
          "beautiful",
          "to go",
          "to see"
        ],
        "c": 1
      },
      {
        "q": "“beautiful” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "dog",
          "cat",
          "chiroyli",
          "bird"
        ],
        "c": 2
      },
      {
        "q": "“chiroyli” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "moon",
          "beautiful",
          "tree",
          "star"
        ],
        "c": 1
      },
      {
        "q": "“tez” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "slow",
          "to run",
          "to read",
          "fast"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “tez” ma’nosini bildiradi?",
        "a": [
          "to come",
          "to eat",
          "fast",
          "to go"
        ],
        "c": 2
      },
      {
        "q": "“fast” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "fish",
          "bird",
          "dog",
          "tez"
        ],
        "c": 3
      },
      {
        "q": "“tez” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "fast",
          "flower",
          "star",
          "tree"
        ],
        "c": 0
      },
      {
        "q": "“sekin” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "slow",
          "to run",
          "to write",
          "to read"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “sekin” ma’nosini bildiradi?",
        "a": [
          "slow",
          "to eat",
          "to come",
          "to drink"
        ],
        "c": 0
      },
      {
        "q": "“slow” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "fish",
          "sekin",
          "horse",
          "bird"
        ],
        "c": 1
      },
      {
        "q": "“sekin” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "tree",
          "flower",
          "garden",
          "slow"
        ],
        "c": 3
      },
      {
        "q": "“yugurmoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to speak",
          "to write",
          "to read",
          "to run"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “yugurmoq” ma’nosini bildiradi?",
        "a": [
          "to drink",
          "to sleep",
          "to run",
          "to eat"
        ],
        "c": 2
      },
      {
        "q": "“to run” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "horse",
          "yugurmoq",
          "fish",
          "cow"
        ],
        "c": 1
      },
      {
        "q": "“yugurmoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "garden",
          "to run",
          "flower",
          "city"
        ],
        "c": 1
      },
      {
        "q": "“o‘qimoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to listen",
          "to write",
          "to speak",
          "to read"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “o‘qimoq” ma’nosini bildiradi?",
        "a": [
          "to drink",
          "to sleep",
          "to play",
          "to read"
        ],
        "c": 3
      },
      {
        "q": "“to read” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "horse",
          "cow",
          "o‘qimoq",
          "sun"
        ],
        "c": 2
      },
      {
        "q": "“o‘qimoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to read",
          "city",
          "village",
          "garden"
        ],
        "c": 0
      },
      {
        "q": "“yozmoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to write",
          "to speak",
          "to see",
          "to listen"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “yozmoq” ma’nosini bildiradi?",
        "a": [
          "cat",
          "to play",
          "to write",
          "to sleep"
        ],
        "c": 2
      },
      {
        "q": "“to write” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "cow",
          "sun",
          "yozmoq",
          "moon"
        ],
        "c": 2
      },
      {
        "q": "“yozmoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to write",
          "village",
          "road",
          "city"
        ],
        "c": 0
      },
      {
        "q": "“gapirmoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to speak",
          "to go",
          "to see",
          "to listen"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “gapirmoq” ma’nosini bildiradi?",
        "a": [
          "to play",
          "to speak",
          "cat",
          "dog"
        ],
        "c": 1
      },
      {
        "q": "“to speak” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "star",
          "moon",
          "gapirmoq",
          "sun"
        ],
        "c": 2
      },
      {
        "q": "“gapirmoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "car",
          "to speak",
          "village",
          "road"
        ],
        "c": 1
      },
      {
        "q": "“tinglamoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to see",
          "to come",
          "to go",
          "to listen"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “tinglamoq” ma’nosini bildiradi?",
        "a": [
          "to listen",
          "dog",
          "bird",
          "cat"
        ],
        "c": 0
      },
      {
        "q": "“to listen” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "star",
          "moon",
          "tree",
          "tinglamoq"
        ],
        "c": 3
      },
      {
        "q": "“tinglamoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to listen",
          "car",
          "road",
          "bus"
        ],
        "c": 0
      },
      {
        "q": "“ko‘rmoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to come",
          "to go",
          "to eat",
          "to see"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “ko‘rmoq” ma’nosini bildiradi?",
        "a": [
          "fish",
          "to see",
          "dog",
          "bird"
        ],
        "c": 1
      },
      {
        "q": "“to see” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "star",
          "ko‘rmoq",
          "tree",
          "flower"
        ],
        "c": 1
      },
      {
        "q": "“ko‘rmoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "car",
          "to see",
          "train",
          "bus"
        ],
        "c": 1
      },
      {
        "q": "“bormoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to come",
          "to go",
          "to drink",
          "to eat"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “bormoq” ma’nosini bildiradi?",
        "a": [
          "bird",
          "horse",
          "fish",
          "to go"
        ],
        "c": 3
      },
      {
        "q": "“to go” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "bormoq",
          "flower",
          "tree",
          "garden"
        ],
        "c": 0
      },
      {
        "q": "“bormoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to go",
          "bus",
          "train",
          "doctor"
        ],
        "c": 0
      },
      {
        "q": "“kelmoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to sleep",
          "to drink",
          "to come",
          "to eat"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “kelmoq” ma’nosini bildiradi?",
        "a": [
          "fish",
          "horse",
          "cow",
          "to come"
        ],
        "c": 3
      },
      {
        "q": "“to come” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "flower",
          "kelmoq",
          "garden",
          "city"
        ],
        "c": 1
      },
      {
        "q": "“kelmoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "doctor",
          "train",
          "to come",
          "shop"
        ],
        "c": 2
      },
      {
        "q": "“yemoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to play",
          "to eat",
          "to sleep",
          "to drink"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “yemoq” ma’nosini bildiradi?",
        "a": [
          "cow",
          "to eat",
          "horse",
          "sun"
        ],
        "c": 1
      },
      {
        "q": "“to eat” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "city",
          "yemoq",
          "village",
          "garden"
        ],
        "c": 1
      },
      {
        "q": "“yemoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "hospital",
          "to eat",
          "doctor",
          "shop"
        ],
        "c": 1
      },
      {
        "q": "“ichmoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to drink",
          "to sleep",
          "cat",
          "to play"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “ichmoq” ma’nosini bildiradi?",
        "a": [
          "cow",
          "sun",
          "moon",
          "to drink"
        ],
        "c": 3
      },
      {
        "q": "“to drink” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "city",
          "ichmoq",
          "road",
          "village"
        ],
        "c": 1
      },
      {
        "q": "“ichmoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "shop",
          "to drink",
          "hospital",
          "football"
        ],
        "c": 1
      },
      {
        "q": "“uxlamoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to play",
          "to sleep",
          "cat",
          "dog"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “uxlamoq” ma’nosini bildiradi?",
        "a": [
          "star",
          "to sleep",
          "moon",
          "sun"
        ],
        "c": 1
      },
      {
        "q": "“to sleep” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "village",
          "car",
          "uxlamoq",
          "road"
        ],
        "c": 2
      },
      {
        "q": "“uxlamoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to sleep",
          "hospital",
          "football",
          "music"
        ],
        "c": 0
      },
      {
        "q": "“o‘ynamoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "bird",
          "cat",
          "dog",
          "to play"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “o‘ynamoq” ma’nosini bildiradi?",
        "a": [
          "star",
          "to play",
          "moon",
          "tree"
        ],
        "c": 1
      },
      {
        "q": "“to play” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "car",
          "o‘ynamoq",
          "bus",
          "road"
        ],
        "c": 1
      },
      {
        "q": "“o‘ynamoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "music",
          "picture",
          "to play",
          "football"
        ],
        "c": 2
      },
      {
        "q": "“mushuk” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "bird",
          "dog",
          "cat",
          "fish"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “mushuk” ma’nosini bildiradi?",
        "a": [
          "cat",
          "flower",
          "star",
          "tree"
        ],
        "c": 0
      },
      {
        "q": "“cat” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "car",
          "train",
          "bus",
          "mushuk"
        ],
        "c": 3
      },
      {
        "q": "“mushuk” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "time",
          "music",
          "cat",
          "picture"
        ],
        "c": 2
      },
      {
        "q": "“it” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "horse",
          "fish",
          "bird",
          "dog"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “it” ma’nosini bildiradi?",
        "a": [
          "dog",
          "garden",
          "flower",
          "tree"
        ],
        "c": 0
      },
      {
        "q": "“dog” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "doctor",
          "it",
          "bus",
          "train"
        ],
        "c": 1
      },
      {
        "q": "“it” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "picture",
          "clock",
          "time",
          "dog"
        ],
        "c": 3
      },
      {
        "q": "“qush” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "bird",
          "horse",
          "cow",
          "fish"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “qush” ma’nosini bildiradi?",
        "a": [
          "city",
          "flower",
          "bird",
          "garden"
        ],
        "c": 2
      },
      {
        "q": "“bird” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "doctor",
          "train",
          "shop",
          "qush"
        ],
        "c": 3
      },
      {
        "q": "“qush” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "question",
          "clock",
          "time",
          "bird"
        ],
        "c": 3
      },
      {
        "q": "“baliq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "fish",
          "horse",
          "cow",
          "sun"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “baliq” ma’nosini bildiradi?",
        "a": [
          "city",
          "garden",
          "village",
          "fish"
        ],
        "c": 3
      },
      {
        "q": "“fish” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "hospital",
          "baliq",
          "shop",
          "doctor"
        ],
        "c": 1
      },
      {
        "q": "“baliq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "clock",
          "question",
          "answer",
          "fish"
        ],
        "c": 3
      },
      {
        "q": "“ot” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "sun",
          "horse",
          "cow",
          "moon"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “ot” ma’nosini bildiradi?",
        "a": [
          "city",
          "horse",
          "village",
          "road"
        ],
        "c": 1
      },
      {
        "q": "“horse” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "shop",
          "hospital",
          "football",
          "ot"
        ],
        "c": 3
      },
      {
        "q": "“ot” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "question",
          "horse",
          "answer",
          "language"
        ],
        "c": 1
      },
      {
        "q": "“sigir” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "moon",
          "sun",
          "star",
          "cow"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “sigir” ma’nosini bildiradi?",
        "a": [
          "cow",
          "car",
          "road",
          "village"
        ],
        "c": 0
      },
      {
        "q": "“cow” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "sigir",
          "music",
          "football",
          "hospital"
        ],
        "c": 0
      },
      {
        "q": "“sigir” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "answer",
          "cow",
          "country",
          "language"
        ],
        "c": 1
      },
      {
        "q": "“quyosh” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "star",
          "sun",
          "tree",
          "moon"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “quyosh” ma’nosini bildiradi?",
        "a": [
          "bus",
          "car",
          "sun",
          "road"
        ],
        "c": 2
      },
      {
        "q": "“sun” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "music",
          "football",
          "picture",
          "quyosh"
        ],
        "c": 3
      },
      {
        "q": "“quyosh” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "country",
          "sun",
          "Uzbekistan",
          "language"
        ],
        "c": 1
      },
      {
        "q": "“oy” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "flower",
          "moon",
          "tree",
          "star"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “oy” ma’nosini bildiradi?",
        "a": [
          "moon",
          "bus",
          "car",
          "train"
        ],
        "c": 0
      },
      {
        "q": "“moon” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "time",
          "oy",
          "picture",
          "music"
        ],
        "c": 1
      },
      {
        "q": "“oy” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "Tashkent",
          "Uzbekistan",
          "country",
          "moon"
        ],
        "c": 3
      },
      {
        "q": "“yulduz” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "flower",
          "star",
          "tree",
          "garden"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “yulduz” ma’nosini bildiradi?",
        "a": [
          "bus",
          "train",
          "star",
          "doctor"
        ],
        "c": 2
      },
      {
        "q": "“star” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "picture",
          "yulduz",
          "clock",
          "time"
        ],
        "c": 1
      },
      {
        "q": "“yulduz” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "Uzbekistan",
          "star",
          "Monday",
          "Tashkent"
        ],
        "c": 1
      },
      {
        "q": "“daraxt” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "tree",
          "city",
          "garden",
          "flower"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “daraxt” ma’nosini bildiradi?",
        "a": [
          "tree",
          "shop",
          "train",
          "doctor"
        ],
        "c": 0
      },
      {
        "q": "“tree” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "question",
          "daraxt",
          "time",
          "clock"
        ],
        "c": 1
      },
      {
        "q": "“daraxt” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "good",
          "Tashkent",
          "Monday",
          "tree"
        ],
        "c": 3
      },
      {
        "q": "“gul” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "garden",
          "village",
          "city",
          "flower"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “gul” ma’nosini bildiradi?",
        "a": [
          "hospital",
          "doctor",
          "flower",
          "shop"
        ],
        "c": 2
      },
      {
        "q": "“flower” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "answer",
          "question",
          "clock",
          "gul"
        ],
        "c": 3
      },
      {
        "q": "“gul” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "bad",
          "Monday",
          "flower",
          "good"
        ],
        "c": 2
      },
      {
        "q": "“bog‘” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "garden",
          "village",
          "city",
          "road"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “bog‘” ma’nosini bildiradi?",
        "a": [
          "shop",
          "football",
          "garden",
          "hospital"
        ],
        "c": 2
      },
      {
        "q": "“garden” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "answer",
          "language",
          "bog‘",
          "question"
        ],
        "c": 2
      },
      {
        "q": "“bog‘” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "bad",
          "garden",
          "good",
          "beautiful"
        ],
        "c": 1
      },
      {
        "q": "“shahar” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "village",
          "city",
          "car",
          "road"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “shahar” ma’nosini bildiradi?",
        "a": [
          "music",
          "hospital",
          "football",
          "city"
        ],
        "c": 3
      },
      {
        "q": "“city” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "country",
          "answer",
          "shahar",
          "language"
        ],
        "c": 2
      },
      {
        "q": "“shahar” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "fast",
          "bad",
          "city",
          "beautiful"
        ],
        "c": 2
      },
      {
        "q": "“qishloq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "car",
          "village",
          "bus",
          "road"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “qishloq” ma’nosini bildiradi?",
        "a": [
          "picture",
          "village",
          "music",
          "football"
        ],
        "c": 1
      },
      {
        "q": "“village” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "Uzbekistan",
          "language",
          "country",
          "qishloq"
        ],
        "c": 3
      },
      {
        "q": "“qishloq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "fast",
          "beautiful",
          "slow",
          "village"
        ],
        "c": 3
      },
      {
        "q": "“yo‘l” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "road",
          "train",
          "car",
          "bus"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “yo‘l” ma’nosini bildiradi?",
        "a": [
          "road",
          "music",
          "picture",
          "time"
        ],
        "c": 0
      },
      {
        "q": "“road” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "country",
          "yo‘l",
          "Uzbekistan",
          "Tashkent"
        ],
        "c": 1
      },
      {
        "q": "“yo‘l” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "road",
          "slow",
          "to run",
          "fast"
        ],
        "c": 0
      },
      {
        "q": "“mashina” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "bus",
          "car",
          "train",
          "doctor"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “mashina” ma’nosini bildiradi?",
        "a": [
          "picture",
          "car",
          "clock",
          "time"
        ],
        "c": 1
      },
      {
        "q": "“car” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "Monday",
          "Tashkent",
          "mashina",
          "Uzbekistan"
        ],
        "c": 2
      },
      {
        "q": "“mashina” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to run",
          "car",
          "to read",
          "slow"
        ],
        "c": 1
      },
      {
        "q": "“avtobus” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "shop",
          "train",
          "doctor",
          "bus"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “avtobus” ma’nosini bildiradi?",
        "a": [
          "clock",
          "time",
          "bus",
          "question"
        ],
        "c": 2
      },
      {
        "q": "“bus” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "Monday",
          "Tashkent",
          "avtobus",
          "good"
        ],
        "c": 2
      },
      {
        "q": "“avtobus” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "bus",
          "to read",
          "to write",
          "to run"
        ],
        "c": 0
      },
      {
        "q": "“poyezd” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "doctor",
          "shop",
          "hospital",
          "train"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “poyezd” ma’nosini bildiradi?",
        "a": [
          "clock",
          "train",
          "answer",
          "question"
        ],
        "c": 1
      },
      {
        "q": "“train” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "bad",
          "good",
          "Monday",
          "poyezd"
        ],
        "c": 3
      },
      {
        "q": "“poyezd” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to write",
          "to speak",
          "train",
          "to read"
        ],
        "c": 2
      },
      {
        "q": "“shifokor” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "doctor",
          "shop",
          "hospital",
          "football"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “shifokor” ma’nosini bildiradi?",
        "a": [
          "question",
          "answer",
          "doctor",
          "language"
        ],
        "c": 2
      },
      {
        "q": "“doctor” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "bad",
          "shifokor",
          "good",
          "beautiful"
        ],
        "c": 1
      },
      {
        "q": "“shifokor” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to listen",
          "to speak",
          "doctor",
          "to write"
        ],
        "c": 2
      },
      {
        "q": "“do‘kon” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "shop",
          "football",
          "hospital",
          "music"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “do‘kon” ma’nosini bildiradi?",
        "a": [
          "language",
          "shop",
          "country",
          "answer"
        ],
        "c": 1
      },
      {
        "q": "“shop” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "bad",
          "fast",
          "beautiful",
          "do‘kon"
        ],
        "c": 3
      },
      {
        "q": "“do‘kon” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to see",
          "shop",
          "to listen",
          "to speak"
        ],
        "c": 1
      },
      {
        "q": "“kasalxona” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "hospital",
          "football",
          "music",
          "picture"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “kasalxona” ma’nosini bildiradi?",
        "a": [
          "country",
          "Uzbekistan",
          "language",
          "hospital"
        ],
        "c": 3
      },
      {
        "q": "“hospital” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "beautiful",
          "kasalxona",
          "fast",
          "slow"
        ],
        "c": 1
      },
      {
        "q": "“kasalxona” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "hospital",
          "to go",
          "to see",
          "to listen"
        ],
        "c": 0
      },
      {
        "q": "“futbol” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "picture",
          "music",
          "football",
          "time"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “futbol” ma’nosini bildiradi?",
        "a": [
          "country",
          "football",
          "Tashkent",
          "Uzbekistan"
        ],
        "c": 1
      },
      {
        "q": "“football” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to run",
          "slow",
          "futbol",
          "fast"
        ],
        "c": 2
      },
      {
        "q": "“futbol” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to see",
          "to go",
          "to come",
          "football"
        ],
        "c": 3
      },
      {
        "q": "“musiqa” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "music",
          "time",
          "clock",
          "picture"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “musiqa” ma’nosini bildiradi?",
        "a": [
          "Tashkent",
          "music",
          "Monday",
          "Uzbekistan"
        ],
        "c": 1
      },
      {
        "q": "“music” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to run",
          "musiqa",
          "to read",
          "slow"
        ],
        "c": 1
      },
      {
        "q": "“musiqa” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to go",
          "to eat",
          "to come",
          "music"
        ],
        "c": 3
      },
      {
        "q": "“rasm” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "question",
          "picture",
          "time",
          "clock"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “rasm” ma’nosini bildiradi?",
        "a": [
          "good",
          "picture",
          "Monday",
          "Tashkent"
        ],
        "c": 1
      },
      {
        "q": "“picture” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to write",
          "to read",
          "rasm",
          "to run"
        ],
        "c": 2
      },
      {
        "q": "“rasm” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to come",
          "picture",
          "to eat",
          "to drink"
        ],
        "c": 1
      },
      {
        "q": "“vaqt” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "clock",
          "time",
          "answer",
          "question"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “vaqt” ma’nosini bildiradi?",
        "a": [
          "good",
          "bad",
          "time",
          "Monday"
        ],
        "c": 2
      },
      {
        "q": "“time” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to read",
          "vaqt",
          "to speak",
          "to write"
        ],
        "c": 1
      },
      {
        "q": "“vaqt” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "time",
          "to drink",
          "to sleep",
          "to eat"
        ],
        "c": 0
      },
      {
        "q": "“soat” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "language",
          "clock",
          "question",
          "answer"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “soat” ma’nosini bildiradi?",
        "a": [
          "beautiful",
          "good",
          "clock",
          "bad"
        ],
        "c": 2
      },
      {
        "q": "“clock” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to listen",
          "to write",
          "soat",
          "to speak"
        ],
        "c": 2
      },
      {
        "q": "“soat” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "clock",
          "to sleep",
          "to play",
          "to drink"
        ],
        "c": 0
      },
      {
        "q": "“savol” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "language",
          "country",
          "question",
          "answer"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “savol” ma’nosini bildiradi?",
        "a": [
          "bad",
          "beautiful",
          "fast",
          "question"
        ],
        "c": 3
      },
      {
        "q": "“question” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to see",
          "savol",
          "to listen",
          "to speak"
        ],
        "c": 1
      },
      {
        "q": "“savol” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "question",
          "to sleep",
          "cat",
          "to play"
        ],
        "c": 0
      },
      {
        "q": "“javob” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "Uzbekistan",
          "answer",
          "language",
          "country"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “javob” ma’nosini bildiradi?",
        "a": [
          "beautiful",
          "answer",
          "fast",
          "slow"
        ],
        "c": 1
      },
      {
        "q": "“answer” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to listen",
          "to see",
          "to go",
          "javob"
        ],
        "c": 3
      },
      {
        "q": "“javob” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "answer",
          "cat",
          "dog",
          "to play"
        ],
        "c": 0
      },
      {
        "q": "“til” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "Uzbekistan",
          "country",
          "language",
          "Tashkent"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “til” ma’nosini bildiradi?",
        "a": [
          "language",
          "to run",
          "slow",
          "fast"
        ],
        "c": 0
      },
      {
        "q": "“language” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to come",
          "til",
          "to go",
          "to see"
        ],
        "c": 1
      },
      {
        "q": "“til” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "language",
          "bird",
          "dog",
          "cat"
        ],
        "c": 0
      },
      {
        "q": "“mamlakat” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "Monday",
          "Tashkent",
          "Uzbekistan",
          "country"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “mamlakat” ma’nosini bildiradi?",
        "a": [
          "country",
          "slow",
          "to read",
          "to run"
        ],
        "c": 0
      },
      {
        "q": "“country” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to come",
          "to go",
          "mamlakat",
          "to eat"
        ],
        "c": 2
      },
      {
        "q": "“mamlakat” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "bird",
          "fish",
          "dog",
          "country"
        ],
        "c": 3
      },
      {
        "q": "“O‘zbekiston” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "good",
          "Tashkent",
          "Uzbekistan",
          "Monday"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “O‘zbekiston” ma’nosini bildiradi?",
        "a": [
          "to run",
          "to read",
          "Uzbekistan",
          "to write"
        ],
        "c": 2
      },
      {
        "q": "“Uzbekistan” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to drink",
          "to eat",
          "O‘zbekiston",
          "to come"
        ],
        "c": 2
      },
      {
        "q": "“O‘zbekiston” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "Uzbekistan",
          "bird",
          "horse",
          "fish"
        ],
        "c": 0
      },
      {
        "q": "“Toshkent” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "bad",
          "Monday",
          "good",
          "Tashkent"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “Toshkent” ma’nosini bildiradi?",
        "a": [
          "Tashkent",
          "to write",
          "to read",
          "to speak"
        ],
        "c": 0
      },
      {
        "q": "“Tashkent” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to drink",
          "to sleep",
          "to eat",
          "Toshkent"
        ],
        "c": 3
      },
      {
        "q": "“Toshkent” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "horse",
          "Tashkent",
          "fish",
          "cow"
        ],
        "c": 1
      },
      {
        "q": "“dushanba” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "good",
          "bad",
          "Monday",
          "beautiful"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “dushanba” ma’nosini bildiradi?",
        "a": [
          "Monday",
          "to speak",
          "to listen",
          "to write"
        ],
        "c": 0
      },
      {
        "q": "“Monday” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to sleep",
          "to drink",
          "dushanba",
          "to play"
        ],
        "c": 2
      },
      {
        "q": "“dushanba” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "cow",
          "horse",
          "Monday",
          "sun"
        ],
        "c": 2
      }
    ]
  },
  "6": {
    "Rus tili": [
      {
        "q": "“mushuk” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "собака",
          "рыба",
          "кошка",
          "птица"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “mushuk” ma’nosini bildiradi?",
        "a": [
          "звезда",
          "цветок",
          "кошка",
          "дерево"
        ],
        "c": 2
      },
      {
        "q": "“кошка” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "машина",
          "автобус",
          "поезд",
          "mushuk"
        ],
        "c": 3
      },
      {
        "q": "“mushuk” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "кошка",
          "время",
          "музыка",
          "рисунок"
        ],
        "c": 0
      },
      {
        "q": "“it” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "лошадь",
          "птица",
          "рыба",
          "собака"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “it” ma’nosini bildiradi?",
        "a": [
          "цветок",
          "собака",
          "сад",
          "дерево"
        ],
        "c": 1
      },
      {
        "q": "“собака” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "it",
          "врач",
          "поезд",
          "автобус"
        ],
        "c": 0
      },
      {
        "q": "“it” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "собака",
          "часы",
          "рисунок",
          "время"
        ],
        "c": 0
      },
      {
        "q": "“qush” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "корова",
          "птица",
          "лошадь",
          "рыба"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “qush” ma’nosini bildiradi?",
        "a": [
          "сад",
          "город",
          "птица",
          "цветок"
        ],
        "c": 2
      },
      {
        "q": "“птица” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "врач",
          "магазин",
          "qush",
          "поезд"
        ],
        "c": 2
      },
      {
        "q": "“qush” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "птица",
          "время",
          "вопрос",
          "часы"
        ],
        "c": 0
      },
      {
        "q": "“baliq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "лошадь",
          "корова",
          "рыба",
          "солнце"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “baliq” ma’nosini bildiradi?",
        "a": [
          "сад",
          "рыба",
          "деревня",
          "город"
        ],
        "c": 1
      },
      {
        "q": "“рыба” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "baliq",
          "врач",
          "больница",
          "магазин"
        ],
        "c": 0
      },
      {
        "q": "“baliq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "рыба",
          "ответ",
          "вопрос",
          "часы"
        ],
        "c": 0
      },
      {
        "q": "“ot” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "лошадь",
          "солнце",
          "луна",
          "корова"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “ot” ma’nosini bildiradi?",
        "a": [
          "дорога",
          "город",
          "деревня",
          "лошадь"
        ],
        "c": 3
      },
      {
        "q": "“лошадь” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "больница",
          "магазин",
          "футбол",
          "ot"
        ],
        "c": 3
      },
      {
        "q": "“ot” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "вопрос",
          "ответ",
          "язык",
          "лошадь"
        ],
        "c": 3
      },
      {
        "q": "“sigir” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "солнце",
          "звезда",
          "корова",
          "луна"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “sigir” ma’nosini bildiradi?",
        "a": [
          "дорога",
          "машина",
          "корова",
          "деревня"
        ],
        "c": 2
      },
      {
        "q": "“корова” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "sigir",
          "футбол",
          "больница",
          "музыка"
        ],
        "c": 0
      },
      {
        "q": "“sigir” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "корова",
          "страна",
          "язык",
          "ответ"
        ],
        "c": 0
      },
      {
        "q": "“quyosh” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "солнце",
          "дерево",
          "луна",
          "звезда"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “quyosh” ma’nosini bildiradi?",
        "a": [
          "автобус",
          "машина",
          "солнце",
          "дорога"
        ],
        "c": 2
      },
      {
        "q": "“солнце” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "футбол",
          "рисунок",
          "quyosh",
          "музыка"
        ],
        "c": 2
      },
      {
        "q": "“quyosh” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "страна",
          "язык",
          "Узбекистан",
          "солнце"
        ],
        "c": 3
      },
      {
        "q": "“oy” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "звезда",
          "цветок",
          "луна",
          "дерево"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “oy” ma’nosini bildiradi?",
        "a": [
          "машина",
          "поезд",
          "автобус",
          "луна"
        ],
        "c": 3
      },
      {
        "q": "“луна” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "oy",
          "рисунок",
          "время",
          "музыка"
        ],
        "c": 0
      },
      {
        "q": "“oy” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "Узбекистан",
          "Ташкент",
          "луна",
          "страна"
        ],
        "c": 2
      },
      {
        "q": "“yulduz” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "звезда",
          "сад",
          "цветок",
          "дерево"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “yulduz” ma’nosini bildiradi?",
        "a": [
          "автобус",
          "поезд",
          "звезда",
          "врач"
        ],
        "c": 2
      },
      {
        "q": "“звезда” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "yulduz",
          "рисунок",
          "время",
          "часы"
        ],
        "c": 0
      },
      {
        "q": "“yulduz” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "понедельник",
          "звезда",
          "Узбекистан",
          "Ташкент"
        ],
        "c": 1
      },
      {
        "q": "“daraxt” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "дерево",
          "город",
          "цветок",
          "сад"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “daraxt” ma’nosini bildiradi?",
        "a": [
          "магазин",
          "дерево",
          "поезд",
          "врач"
        ],
        "c": 1
      },
      {
        "q": "“дерево” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "время",
          "daraxt",
          "вопрос",
          "часы"
        ],
        "c": 1
      },
      {
        "q": "“daraxt” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "Ташкент",
          "понедельник",
          "вторник",
          "дерево"
        ],
        "c": 3
      },
      {
        "q": "“gul” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "деревня",
          "город",
          "сад",
          "цветок"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “gul” ma’nosini bildiradi?",
        "a": [
          "больница",
          "врач",
          "цветок",
          "магазин"
        ],
        "c": 2
      },
      {
        "q": "“цветок” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "вопрос",
          "gul",
          "ответ",
          "часы"
        ],
        "c": 1
      },
      {
        "q": "“gul” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "понедельник",
          "вторник",
          "среда",
          "цветок"
        ],
        "c": 3
      },
      {
        "q": "“bog‘” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "сад",
          "дорога",
          "деревня",
          "город"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “bog‘” ma’nosini bildiradi?",
        "a": [
          "футбол",
          "больница",
          "магазин",
          "сад"
        ],
        "c": 3
      },
      {
        "q": "“сад” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "вопрос",
          "язык",
          "bog‘",
          "ответ"
        ],
        "c": 2
      },
      {
        "q": "“bog‘” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "среда",
          "вторник",
          "четверг",
          "сад"
        ],
        "c": 3
      },
      {
        "q": "“shahar” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "дорога",
          "город",
          "деревня",
          "машина"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “shahar” ma’nosini bildiradi?",
        "a": [
          "больница",
          "музыка",
          "футбол",
          "город"
        ],
        "c": 3
      },
      {
        "q": "“город” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "язык",
          "страна",
          "ответ",
          "shahar"
        ],
        "c": 3
      },
      {
        "q": "“shahar” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "пятница",
          "четверг",
          "город",
          "среда"
        ],
        "c": 2
      },
      {
        "q": "“qishloq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "машина",
          "дорога",
          "деревня",
          "автобус"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “qishloq” ma’nosini bildiradi?",
        "a": [
          "рисунок",
          "футбол",
          "деревня",
          "музыка"
        ],
        "c": 2
      },
      {
        "q": "“деревня” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "Узбекистан",
          "qishloq",
          "язык",
          "страна"
        ],
        "c": 1
      },
      {
        "q": "“qishloq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "пятница",
          "деревня",
          "четверг",
          "суббота"
        ],
        "c": 1
      },
      {
        "q": "“yo‘l” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "автобус",
          "поезд",
          "дорога",
          "машина"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “yo‘l” ma’nosini bildiradi?",
        "a": [
          "музыка",
          "дорога",
          "время",
          "рисунок"
        ],
        "c": 1
      },
      {
        "q": "“дорога” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "страна",
          "Узбекистан",
          "Ташкент",
          "yo‘l"
        ],
        "c": 3
      },
      {
        "q": "“yo‘l” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "дорога",
          "воскресенье",
          "суббота",
          "пятница"
        ],
        "c": 0
      },
      {
        "q": "“mashina” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "автобус",
          "машина",
          "врач",
          "поезд"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “mashina” ma’nosini bildiradi?",
        "a": [
          "время",
          "рисунок",
          "часы",
          "машина"
        ],
        "c": 3
      },
      {
        "q": "“машина” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "понедельник",
          "Ташкент",
          "mashina",
          "Узбекистан"
        ],
        "c": 2
      },
      {
        "q": "“mashina” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "весна",
          "машина",
          "воскресенье",
          "суббота"
        ],
        "c": 1
      },
      {
        "q": "“avtobus” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "врач",
          "магазин",
          "поезд",
          "автобус"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “avtobus” ma’nosini bildiradi?",
        "a": [
          "часы",
          "автобус",
          "вопрос",
          "время"
        ],
        "c": 1
      },
      {
        "q": "“автобус” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "вторник",
          "понедельник",
          "Ташкент",
          "avtobus"
        ],
        "c": 3
      },
      {
        "q": "“avtobus” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "автобус",
          "лето",
          "весна",
          "воскресенье"
        ],
        "c": 0
      },
      {
        "q": "“poyezd” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "врач",
          "магазин",
          "поезд",
          "больница"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “poyezd” ma’nosini bildiradi?",
        "a": [
          "поезд",
          "часы",
          "вопрос",
          "ответ"
        ],
        "c": 0
      },
      {
        "q": "“поезд” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "вторник",
          "среда",
          "понедельник",
          "poyezd"
        ],
        "c": 3
      },
      {
        "q": "“poyezd” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "осень",
          "весна",
          "поезд",
          "лето"
        ],
        "c": 2
      },
      {
        "q": "“shifokor” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "футбол",
          "врач",
          "больница",
          "магазин"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “shifokor” ma’nosini bildiradi?",
        "a": [
          "ответ",
          "язык",
          "врач",
          "вопрос"
        ],
        "c": 2
      },
      {
        "q": "“врач” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "вторник",
          "среда",
          "shifokor",
          "четверг"
        ],
        "c": 2
      },
      {
        "q": "“shifokor” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "осень",
          "врач",
          "лето",
          "зима"
        ],
        "c": 1
      },
      {
        "q": "“do‘kon” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "футбол",
          "музыка",
          "магазин",
          "больница"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “do‘kon” ma’nosini bildiradi?",
        "a": [
          "язык",
          "магазин",
          "страна",
          "ответ"
        ],
        "c": 1
      },
      {
        "q": "“магазин” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "четверг",
          "среда",
          "do‘kon",
          "пятница"
        ],
        "c": 2
      },
      {
        "q": "“do‘kon” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "осень",
          "магазин",
          "зима",
          "дождь"
        ],
        "c": 1
      },
      {
        "q": "“kasalxona” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "рисунок",
          "музыка",
          "футбол",
          "больница"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “kasalxona” ma’nosini bildiradi?",
        "a": [
          "страна",
          "больница",
          "язык",
          "Узбекистан"
        ],
        "c": 1
      },
      {
        "q": "“больница” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "пятница",
          "четверг",
          "kasalxona",
          "суббота"
        ],
        "c": 2
      },
      {
        "q": "“kasalxona” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "зима",
          "больница",
          "снег",
          "дождь"
        ],
        "c": 1
      },
      {
        "q": "“futbol” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "рисунок",
          "время",
          "футбол",
          "музыка"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “futbol” ma’nosini bildiradi?",
        "a": [
          "Узбекистан",
          "футбол",
          "страна",
          "Ташкент"
        ],
        "c": 1
      },
      {
        "q": "“футбол” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "пятница",
          "futbol",
          "суббота",
          "воскресенье"
        ],
        "c": 1
      },
      {
        "q": "“futbol” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "ветер",
          "футбол",
          "снег",
          "дождь"
        ],
        "c": 1
      },
      {
        "q": "“musiqa” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "рисунок",
          "часы",
          "музыка",
          "время"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “musiqa” ma’nosini bildiradi?",
        "a": [
          "Узбекистан",
          "Ташкент",
          "понедельник",
          "музыка"
        ],
        "c": 3
      },
      {
        "q": "“музыка” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "musiqa",
          "воскресенье",
          "суббота",
          "весна"
        ],
        "c": 0
      },
      {
        "q": "“musiqa” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "ветер",
          "снег",
          "жаркий",
          "музыка"
        ],
        "c": 3
      },
      {
        "q": "“rasm” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "часы",
          "время",
          "вопрос",
          "рисунок"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “rasm” ma’nosini bildiradi?",
        "a": [
          "Ташкент",
          "рисунок",
          "вторник",
          "понедельник"
        ],
        "c": 1
      },
      {
        "q": "“рисунок” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "rasm",
          "воскресенье",
          "весна",
          "лето"
        ],
        "c": 0
      },
      {
        "q": "“rasm” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "рисунок",
          "холодный",
          "жаркий",
          "ветер"
        ],
        "c": 0
      },
      {
        "q": "“vaqt” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "ответ",
          "время",
          "вопрос",
          "часы"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “vaqt” ma’nosini bildiradi?",
        "a": [
          "вторник",
          "время",
          "среда",
          "понедельник"
        ],
        "c": 1
      },
      {
        "q": "“время” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "осень",
          "vaqt",
          "лето",
          "весна"
        ],
        "c": 1
      },
      {
        "q": "“vaqt” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "нога",
          "время",
          "жаркий",
          "холодный"
        ],
        "c": 1
      },
      {
        "q": "“soat” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "язык",
          "вопрос",
          "ответ",
          "часы"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “soat” ma’nosini bildiradi?",
        "a": [
          "часы",
          "среда",
          "вторник",
          "четверг"
        ],
        "c": 0
      },
      {
        "q": "“часы” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "soat",
          "зима",
          "осень",
          "лето"
        ],
        "c": 0
      },
      {
        "q": "“soat” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "рука",
          "холодный",
          "часы",
          "нога"
        ],
        "c": 2
      },
      {
        "q": "“savol” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "страна",
          "вопрос",
          "язык",
          "ответ"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “savol” ma’nosini bildiradi?",
        "a": [
          "пятница",
          "вопрос",
          "четверг",
          "среда"
        ],
        "c": 1
      },
      {
        "q": "“вопрос” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "дождь",
          "зима",
          "осень",
          "savol"
        ],
        "c": 3
      },
      {
        "q": "“savol” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "кошка",
          "рука",
          "нога",
          "вопрос"
        ],
        "c": 3
      },
      {
        "q": "“javob” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "Узбекистан",
          "страна",
          "язык",
          "ответ"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “javob” ma’nosini bildiradi?",
        "a": [
          "ответ",
          "суббота",
          "четверг",
          "пятница"
        ],
        "c": 0
      },
      {
        "q": "“ответ” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "javob",
          "зима",
          "снег",
          "дождь"
        ],
        "c": 0
      },
      {
        "q": "“javob” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "собака",
          "ответ",
          "кошка",
          "рука"
        ],
        "c": 1
      },
      {
        "q": "“til” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "язык",
          "Ташкент",
          "Узбекистан",
          "страна"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “til” ma’nosini bildiradi?",
        "a": [
          "язык",
          "пятница",
          "воскресенье",
          "суббота"
        ],
        "c": 0
      },
      {
        "q": "“язык” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "ветер",
          "til",
          "снег",
          "дождь"
        ],
        "c": 1
      },
      {
        "q": "“til” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "птица",
          "язык",
          "собака",
          "кошка"
        ],
        "c": 1
      },
      {
        "q": "“mamlakat” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "понедельник",
          "Узбекистан",
          "страна",
          "Ташкент"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “mamlakat” ma’nosini bildiradi?",
        "a": [
          "весна",
          "воскресенье",
          "страна",
          "суббота"
        ],
        "c": 2
      },
      {
        "q": "“страна” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "mamlakat",
          "жаркий",
          "ветер",
          "снег"
        ],
        "c": 0
      },
      {
        "q": "“mamlakat” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "страна",
          "рыба",
          "птица",
          "собака"
        ],
        "c": 0
      },
      {
        "q": "“O‘zbekiston” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "Ташкент",
          "понедельник",
          "Узбекистан",
          "вторник"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “O‘zbekiston” ma’nosini bildiradi?",
        "a": [
          "воскресенье",
          "лето",
          "Узбекистан",
          "весна"
        ],
        "c": 2
      },
      {
        "q": "“Узбекистан” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "O‘zbekiston",
          "холодный",
          "ветер",
          "жаркий"
        ],
        "c": 0
      },
      {
        "q": "“O‘zbekiston” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "лошадь",
          "Узбекистан",
          "птица",
          "рыба"
        ],
        "c": 1
      },
      {
        "q": "“Toshkent” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "понедельник",
          "вторник",
          "Ташкент",
          "среда"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “Toshkent” ma’nosini bildiradi?",
        "a": [
          "осень",
          "лето",
          "весна",
          "Ташкент"
        ],
        "c": 3
      },
      {
        "q": "“Ташкент” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "Toshkent",
          "нога",
          "жаркий",
          "холодный"
        ],
        "c": 0
      },
      {
        "q": "“Toshkent” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "рыба",
          "лошадь",
          "Ташкент",
          "корова"
        ],
        "c": 2
      },
      {
        "q": "“dushanba” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "четверг",
          "вторник",
          "среда",
          "понедельник"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “dushanba” ma’nosini bildiradi?",
        "a": [
          "лето",
          "зима",
          "понедельник",
          "осень"
        ],
        "c": 2
      },
      {
        "q": "“понедельник” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "рука",
          "dushanba",
          "холодный",
          "нога"
        ],
        "c": 1
      },
      {
        "q": "“dushanba” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "корова",
          "понедельник",
          "лошадь",
          "солнце"
        ],
        "c": 1
      },
      {
        "q": "“seshanba” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "вторник",
          "среда",
          "четверг",
          "пятница"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “seshanba” ma’nosini bildiradi?",
        "a": [
          "осень",
          "вторник",
          "зима",
          "дождь"
        ],
        "c": 1
      },
      {
        "q": "“вторник” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "рука",
          "кошка",
          "нога",
          "seshanba"
        ],
        "c": 3
      },
      {
        "q": "“seshanba” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "солнце",
          "вторник",
          "луна",
          "корова"
        ],
        "c": 1
      },
      {
        "q": "“chorshanba” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "пятница",
          "четверг",
          "среда",
          "суббота"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “chorshanba” ma’nosini bildiradi?",
        "a": [
          "дождь",
          "зима",
          "среда",
          "снег"
        ],
        "c": 2
      },
      {
        "q": "“среда” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "кошка",
          "собака",
          "chorshanba",
          "рука"
        ],
        "c": 2
      },
      {
        "q": "“chorshanba” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "среда",
          "солнце",
          "луна",
          "звезда"
        ],
        "c": 0
      },
      {
        "q": "“payshanba” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "суббота",
          "четверг",
          "воскресенье",
          "пятница"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “payshanba” ma’nosini bildiradi?",
        "a": [
          "снег",
          "дождь",
          "ветер",
          "четверг"
        ],
        "c": 3
      },
      {
        "q": "“четверг” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "кошка",
          "payshanba",
          "птица",
          "собака"
        ],
        "c": 1
      },
      {
        "q": "“payshanba” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "четверг",
          "луна",
          "дерево",
          "звезда"
        ],
        "c": 0
      },
      {
        "q": "“juma” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "суббота",
          "воскресенье",
          "весна",
          "пятница"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “juma” ma’nosini bildiradi?",
        "a": [
          "снег",
          "жаркий",
          "ветер",
          "пятница"
        ],
        "c": 3
      },
      {
        "q": "“пятница” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "рыба",
          "птица",
          "juma",
          "собака"
        ],
        "c": 2
      },
      {
        "q": "“juma” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "цветок",
          "пятница",
          "дерево",
          "звезда"
        ],
        "c": 1
      },
      {
        "q": "“shanba” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "воскресенье",
          "суббота",
          "весна",
          "лето"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “shanba” ma’nosini bildiradi?",
        "a": [
          "суббота",
          "жаркий",
          "ветер",
          "холодный"
        ],
        "c": 0
      },
      {
        "q": "“суббота” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "рыба",
          "shanba",
          "птица",
          "лошадь"
        ],
        "c": 1
      },
      {
        "q": "“shanba” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "цветок",
          "сад",
          "дерево",
          "суббота"
        ],
        "c": 3
      },
      {
        "q": "“yakshanba” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "воскресенье",
          "осень",
          "весна",
          "лето"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “yakshanba” ma’nosini bildiradi?",
        "a": [
          "нога",
          "жаркий",
          "холодный",
          "воскресенье"
        ],
        "c": 3
      },
      {
        "q": "“воскресенье” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "рыба",
          "лошадь",
          "yakshanba",
          "корова"
        ],
        "c": 2
      },
      {
        "q": "“yakshanba” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "цветок",
          "сад",
          "город",
          "воскресенье"
        ],
        "c": 3
      },
      {
        "q": "“bahor” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "осень",
          "зима",
          "весна",
          "лето"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “bahor” ma’nosini bildiradi?",
        "a": [
          "весна",
          "холодный",
          "нога",
          "рука"
        ],
        "c": 0
      },
      {
        "q": "“весна” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "bahor",
          "солнце",
          "лошадь",
          "корова"
        ],
        "c": 0
      },
      {
        "q": "“bahor” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "город",
          "весна",
          "сад",
          "деревня"
        ],
        "c": 1
      },
      {
        "q": "“yoz” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "зима",
          "осень",
          "лето",
          "дождь"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “yoz” ma’nosini bildiradi?",
        "a": [
          "рука",
          "лето",
          "кошка",
          "нога"
        ],
        "c": 1
      },
      {
        "q": "“лето” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "yoz",
          "корова",
          "солнце",
          "луна"
        ],
        "c": 0
      },
      {
        "q": "“yoz” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "лето",
          "город",
          "дорога",
          "деревня"
        ],
        "c": 0
      },
      {
        "q": "“kuz” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "зима",
          "снег",
          "дождь",
          "осень"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “kuz” ma’nosini bildiradi?",
        "a": [
          "кошка",
          "рука",
          "собака",
          "осень"
        ],
        "c": 3
      },
      {
        "q": "“осень” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "луна",
          "звезда",
          "солнце",
          "kuz"
        ],
        "c": 3
      },
      {
        "q": "“kuz” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "машина",
          "осень",
          "дорога",
          "деревня"
        ],
        "c": 1
      },
      {
        "q": "“qish” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "дождь",
          "снег",
          "ветер",
          "зима"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “qish” ma’nosini bildiradi?",
        "a": [
          "зима",
          "кошка",
          "собака",
          "птица"
        ],
        "c": 0
      },
      {
        "q": "“зима” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "луна",
          "qish",
          "дерево",
          "звезда"
        ],
        "c": 1
      },
      {
        "q": "“qish” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "дорога",
          "автобус",
          "машина",
          "зима"
        ],
        "c": 3
      },
      {
        "q": "“yomg‘ir” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "жаркий",
          "снег",
          "дождь",
          "ветер"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “yomg‘ir” ma’nosini bildiradi?",
        "a": [
          "рыба",
          "собака",
          "птица",
          "дождь"
        ],
        "c": 3
      },
      {
        "q": "“дождь” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "цветок",
          "yomg‘ir",
          "звезда",
          "дерево"
        ],
        "c": 1
      },
      {
        "q": "“yomg‘ir” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "машина",
          "автобус",
          "поезд",
          "дождь"
        ],
        "c": 3
      },
      {
        "q": "“qor” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "ветер",
          "холодный",
          "жаркий",
          "снег"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “qor” ma’nosini bildiradi?",
        "a": [
          "лошадь",
          "снег",
          "рыба",
          "птица"
        ],
        "c": 1
      },
      {
        "q": "“снег” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "дерево",
          "цветок",
          "qor",
          "сад"
        ],
        "c": 2
      },
      {
        "q": "“qor” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "автобус",
          "врач",
          "снег",
          "поезд"
        ],
        "c": 2
      },
      {
        "q": "“shamol” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "холодный",
          "ветер",
          "жаркий",
          "нога"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “shamol” ma’nosini bildiradi?",
        "a": [
          "корова",
          "ветер",
          "рыба",
          "лошадь"
        ],
        "c": 1
      },
      {
        "q": "“ветер” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "shamol",
          "сад",
          "город",
          "цветок"
        ],
        "c": 0
      },
      {
        "q": "“shamol” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "магазин",
          "ветер",
          "врач",
          "поезд"
        ],
        "c": 1
      },
      {
        "q": "“issiq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "рука",
          "нога",
          "жаркий",
          "холодный"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “issiq” ma’nosini bildiradi?",
        "a": [
          "лошадь",
          "жаркий",
          "солнце",
          "корова"
        ],
        "c": 1
      },
      {
        "q": "“жаркий” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "деревня",
          "город",
          "сад",
          "issiq"
        ],
        "c": 3
      },
      {
        "q": "“issiq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "жаркий",
          "магазин",
          "больница",
          "врач"
        ],
        "c": 0
      },
      {
        "q": "“sovuq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "нога",
          "кошка",
          "рука",
          "холодный"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “sovuq” ma’nosini bildiradi?",
        "a": [
          "корова",
          "холодный",
          "луна",
          "солнце"
        ],
        "c": 1
      },
      {
        "q": "“холодный” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "город",
          "sovuq",
          "дорога",
          "деревня"
        ],
        "c": 1
      },
      {
        "q": "“sovuq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "магазин",
          "холодный",
          "больница",
          "футбол"
        ],
        "c": 1
      },
      {
        "q": "“oyoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "собака",
          "кошка",
          "рука",
          "нога"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “oyoq” ma’nosini bildiradi?",
        "a": [
          "звезда",
          "солнце",
          "нога",
          "луна"
        ],
        "c": 2
      },
      {
        "q": "“нога” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "деревня",
          "oyoq",
          "машина",
          "дорога"
        ],
        "c": 1
      },
      {
        "q": "“oyoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "нога",
          "больница",
          "музыка",
          "футбол"
        ],
        "c": 0
      },
      {
        "q": "“qo‘l” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "рука",
          "собака",
          "птица",
          "кошка"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “qo‘l” ma’nosini bildiradi?",
        "a": [
          "рука",
          "дерево",
          "луна",
          "звезда"
        ],
        "c": 0
      },
      {
        "q": "“рука” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "дорога",
          "машина",
          "qo‘l",
          "автобус"
        ],
        "c": 2
      },
      {
        "q": "“qo‘l” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "рисунок",
          "футбол",
          "музыка",
          "рука"
        ],
        "c": 3
      }
    ],
    "Ingliz tili": [
      {
        "q": "“mushuk” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "dog",
          "bird",
          "cat",
          "fish"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “mushuk” ma’nosini bildiradi?",
        "a": [
          "cat",
          "tree",
          "flower",
          "star"
        ],
        "c": 0
      },
      {
        "q": "“cat” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "bus",
          "car",
          "mushuk",
          "train"
        ],
        "c": 2
      },
      {
        "q": "“mushuk” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "picture",
          "cat",
          "time",
          "music"
        ],
        "c": 1
      },
      {
        "q": "“it” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "fish",
          "horse",
          "bird",
          "dog"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “it” ma’nosini bildiradi?",
        "a": [
          "dog",
          "garden",
          "tree",
          "flower"
        ],
        "c": 0
      },
      {
        "q": "“dog” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "train",
          "bus",
          "doctor",
          "it"
        ],
        "c": 3
      },
      {
        "q": "“it” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "time",
          "picture",
          "dog",
          "clock"
        ],
        "c": 2
      },
      {
        "q": "“qush” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "bird",
          "cow",
          "fish",
          "horse"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “qush” ma’nosini bildiradi?",
        "a": [
          "city",
          "garden",
          "bird",
          "flower"
        ],
        "c": 2
      },
      {
        "q": "“bird” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "train",
          "shop",
          "qush",
          "doctor"
        ],
        "c": 2
      },
      {
        "q": "“qush” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "time",
          "clock",
          "question",
          "bird"
        ],
        "c": 3
      },
      {
        "q": "“baliq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "fish",
          "sun",
          "cow",
          "horse"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “baliq” ma’nosini bildiradi?",
        "a": [
          "garden",
          "city",
          "fish",
          "village"
        ],
        "c": 2
      },
      {
        "q": "“fish” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "shop",
          "baliq",
          "doctor",
          "hospital"
        ],
        "c": 1
      },
      {
        "q": "“baliq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "clock",
          "answer",
          "question",
          "fish"
        ],
        "c": 3
      },
      {
        "q": "“ot” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "horse",
          "cow",
          "sun",
          "moon"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “ot” ma’nosini bildiradi?",
        "a": [
          "horse",
          "road",
          "village",
          "city"
        ],
        "c": 0
      },
      {
        "q": "“horse” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "football",
          "ot",
          "hospital",
          "shop"
        ],
        "c": 1
      },
      {
        "q": "“ot” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "language",
          "answer",
          "horse",
          "question"
        ],
        "c": 2
      },
      {
        "q": "“sigir” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "moon",
          "cow",
          "sun",
          "star"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “sigir” ma’nosini bildiradi?",
        "a": [
          "village",
          "road",
          "cow",
          "car"
        ],
        "c": 2
      },
      {
        "q": "“cow” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "sigir",
          "football",
          "music",
          "hospital"
        ],
        "c": 0
      },
      {
        "q": "“sigir” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "country",
          "cow",
          "language",
          "answer"
        ],
        "c": 1
      },
      {
        "q": "“quyosh” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "tree",
          "sun",
          "star",
          "moon"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “quyosh” ma’nosini bildiradi?",
        "a": [
          "sun",
          "car",
          "bus",
          "road"
        ],
        "c": 0
      },
      {
        "q": "“sun” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "picture",
          "music",
          "football",
          "quyosh"
        ],
        "c": 3
      },
      {
        "q": "“quyosh” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "sun",
          "language",
          "country",
          "Uzbekistan"
        ],
        "c": 0
      },
      {
        "q": "“oy” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "star",
          "flower",
          "tree",
          "moon"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “oy” ma’nosini bildiradi?",
        "a": [
          "car",
          "moon",
          "bus",
          "train"
        ],
        "c": 1
      },
      {
        "q": "“moon” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "picture",
          "oy",
          "time",
          "music"
        ],
        "c": 1
      },
      {
        "q": "“oy” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "country",
          "Tashkent",
          "Uzbekistan",
          "moon"
        ],
        "c": 3
      },
      {
        "q": "“yulduz” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "flower",
          "tree",
          "star",
          "garden"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “yulduz” ma’nosini bildiradi?",
        "a": [
          "star",
          "train",
          "bus",
          "doctor"
        ],
        "c": 0
      },
      {
        "q": "“star” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "time",
          "yulduz",
          "picture",
          "clock"
        ],
        "c": 1
      },
      {
        "q": "“yulduz” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "star",
          "Uzbekistan",
          "Monday",
          "Tashkent"
        ],
        "c": 0
      },
      {
        "q": "“daraxt” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "tree",
          "garden",
          "flower",
          "city"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “daraxt” ma’nosini bildiradi?",
        "a": [
          "doctor",
          "train",
          "tree",
          "shop"
        ],
        "c": 2
      },
      {
        "q": "“tree” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "question",
          "time",
          "daraxt",
          "clock"
        ],
        "c": 2
      },
      {
        "q": "“daraxt” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "tree",
          "Monday",
          "Tashkent",
          "Tuesday"
        ],
        "c": 0
      },
      {
        "q": "“gul” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "city",
          "flower",
          "garden",
          "village"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “gul” ma’nosini bildiradi?",
        "a": [
          "doctor",
          "flower",
          "hospital",
          "shop"
        ],
        "c": 1
      },
      {
        "q": "“flower” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "answer",
          "question",
          "gul",
          "clock"
        ],
        "c": 2
      },
      {
        "q": "“gul” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "flower"
        ],
        "c": 3
      },
      {
        "q": "“bog‘” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "garden",
          "village",
          "road",
          "city"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “bog‘” ma’nosini bildiradi?",
        "a": [
          "hospital",
          "shop",
          "garden",
          "football"
        ],
        "c": 2
      },
      {
        "q": "“garden” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "answer",
          "question",
          "bog‘",
          "language"
        ],
        "c": 2
      },
      {
        "q": "“bog‘” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "Wednesday",
          "garden",
          "Tuesday",
          "Thursday"
        ],
        "c": 1
      },
      {
        "q": "“shahar” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "city",
          "village",
          "road",
          "car"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “shahar” ma’nosini bildiradi?",
        "a": [
          "football",
          "city",
          "music",
          "hospital"
        ],
        "c": 1
      },
      {
        "q": "“city” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "language",
          "shahar",
          "country",
          "answer"
        ],
        "c": 1
      },
      {
        "q": "“shahar” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "city",
          "Friday",
          "Wednesday",
          "Thursday"
        ],
        "c": 0
      },
      {
        "q": "“qishloq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "road",
          "car",
          "bus",
          "village"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “qishloq” ma’nosini bildiradi?",
        "a": [
          "picture",
          "music",
          "football",
          "village"
        ],
        "c": 3
      },
      {
        "q": "“village” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "language",
          "Uzbekistan",
          "qishloq",
          "country"
        ],
        "c": 2
      },
      {
        "q": "“qishloq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "Friday",
          "village",
          "Thursday",
          "Saturday"
        ],
        "c": 1
      },
      {
        "q": "“yo‘l” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "road",
          "train",
          "car",
          "bus"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “yo‘l” ma’nosini bildiradi?",
        "a": [
          "music",
          "picture",
          "time",
          "road"
        ],
        "c": 3
      },
      {
        "q": "“road” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "yo‘l",
          "Tashkent",
          "country",
          "Uzbekistan"
        ],
        "c": 0
      },
      {
        "q": "“yo‘l” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "road",
          "Friday",
          "Saturday",
          "Sunday"
        ],
        "c": 0
      },
      {
        "q": "“mashina” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "train",
          "car",
          "doctor",
          "bus"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “mashina” ma’nosini bildiradi?",
        "a": [
          "time",
          "picture",
          "clock",
          "car"
        ],
        "c": 3
      },
      {
        "q": "“car” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "Tashkent",
          "Monday",
          "mashina",
          "Uzbekistan"
        ],
        "c": 2
      },
      {
        "q": "“mashina” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "car",
          "Saturday",
          "Sunday",
          "spring"
        ],
        "c": 0
      },
      {
        "q": "“avtobus” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "shop",
          "doctor",
          "bus",
          "train"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “avtobus” ma’nosini bildiradi?",
        "a": [
          "time",
          "question",
          "clock",
          "bus"
        ],
        "c": 3
      },
      {
        "q": "“bus” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "Monday",
          "avtobus",
          "Tuesday",
          "Tashkent"
        ],
        "c": 1
      },
      {
        "q": "“avtobus” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "summer",
          "spring",
          "Sunday",
          "bus"
        ],
        "c": 3
      },
      {
        "q": "“poyezd” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "doctor",
          "hospital",
          "shop",
          "train"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “poyezd” ma’nosini bildiradi?",
        "a": [
          "clock",
          "question",
          "train",
          "answer"
        ],
        "c": 2
      },
      {
        "q": "“train” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "Monday",
          "Tuesday",
          "poyezd",
          "Wednesday"
        ],
        "c": 2
      },
      {
        "q": "“poyezd” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "summer",
          "train",
          "autumn",
          "spring"
        ],
        "c": 1
      },
      {
        "q": "“shifokor” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "shop",
          "hospital",
          "football",
          "doctor"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “shifokor” ma’nosini bildiradi?",
        "a": [
          "answer",
          "doctor",
          "language",
          "question"
        ],
        "c": 1
      },
      {
        "q": "“doctor” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "Wednesday",
          "Thursday",
          "Tuesday",
          "shifokor"
        ],
        "c": 3
      },
      {
        "q": "“shifokor” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "winter",
          "autumn",
          "summer",
          "doctor"
        ],
        "c": 3
      },
      {
        "q": "“do‘kon” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "hospital",
          "music",
          "shop",
          "football"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “do‘kon” ma’nosini bildiradi?",
        "a": [
          "language",
          "answer",
          "shop",
          "country"
        ],
        "c": 2
      },
      {
        "q": "“shop” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "do‘kon",
          "Thursday",
          "Friday",
          "Wednesday"
        ],
        "c": 0
      },
      {
        "q": "“do‘kon” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "shop",
          "winter",
          "autumn",
          "rain"
        ],
        "c": 0
      },
      {
        "q": "“kasalxona” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "picture",
          "football",
          "music",
          "hospital"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “kasalxona” ma’nosini bildiradi?",
        "a": [
          "Uzbekistan",
          "country",
          "hospital",
          "language"
        ],
        "c": 2
      },
      {
        "q": "“hospital” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "Saturday",
          "Thursday",
          "Friday",
          "kasalxona"
        ],
        "c": 3
      },
      {
        "q": "“kasalxona” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "snow",
          "rain",
          "winter",
          "hospital"
        ],
        "c": 3
      },
      {
        "q": "“futbol” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "picture",
          "time",
          "music",
          "football"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “futbol” ma’nosini bildiradi?",
        "a": [
          "country",
          "football",
          "Tashkent",
          "Uzbekistan"
        ],
        "c": 1
      },
      {
        "q": "“football” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "Saturday",
          "Sunday",
          "Friday",
          "futbol"
        ],
        "c": 3
      },
      {
        "q": "“futbol” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "snow",
          "football",
          "wind",
          "rain"
        ],
        "c": 1
      },
      {
        "q": "“musiqa” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "picture",
          "time",
          "clock",
          "music"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “musiqa” ma’nosini bildiradi?",
        "a": [
          "Tashkent",
          "Monday",
          "music",
          "Uzbekistan"
        ],
        "c": 2
      },
      {
        "q": "“music” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "Saturday",
          "Sunday",
          "musiqa",
          "spring"
        ],
        "c": 2
      },
      {
        "q": "“musiqa” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "hot",
          "music",
          "wind",
          "snow"
        ],
        "c": 1
      },
      {
        "q": "“rasm” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "picture",
          "clock",
          "question",
          "time"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “rasm” ma’nosini bildiradi?",
        "a": [
          "picture",
          "Tuesday",
          "Tashkent",
          "Monday"
        ],
        "c": 0
      },
      {
        "q": "“picture” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "Sunday",
          "rasm",
          "spring",
          "summer"
        ],
        "c": 1
      },
      {
        "q": "“rasm” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "picture",
          "cold",
          "wind",
          "hot"
        ],
        "c": 0
      },
      {
        "q": "“vaqt” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "answer",
          "question",
          "clock",
          "time"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “vaqt” ma’nosini bildiradi?",
        "a": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "time"
        ],
        "c": 3
      },
      {
        "q": "“time” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "summer",
          "autumn",
          "spring",
          "vaqt"
        ],
        "c": 3
      },
      {
        "q": "“vaqt” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "cold",
          "time",
          "foot",
          "hot"
        ],
        "c": 1
      },
      {
        "q": "“soat” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "question",
          "answer",
          "clock",
          "language"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “soat” ma’nosini bildiradi?",
        "a": [
          "Tuesday",
          "clock",
          "Thursday",
          "Wednesday"
        ],
        "c": 1
      },
      {
        "q": "“clock” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "winter",
          "summer",
          "autumn",
          "soat"
        ],
        "c": 3
      },
      {
        "q": "“soat” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "cold",
          "hand",
          "foot",
          "clock"
        ],
        "c": 3
      },
      {
        "q": "“savol” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "answer",
          "language",
          "question",
          "country"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “savol” ma’nosini bildiradi?",
        "a": [
          "Friday",
          "Thursday",
          "question",
          "Wednesday"
        ],
        "c": 2
      },
      {
        "q": "“question” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "rain",
          "savol",
          "winter",
          "autumn"
        ],
        "c": 1
      },
      {
        "q": "“savol” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "foot",
          "cat",
          "hand",
          "question"
        ],
        "c": 3
      },
      {
        "q": "“javob” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "Uzbekistan",
          "language",
          "country",
          "answer"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “javob” ma’nosini bildiradi?",
        "a": [
          "Friday",
          "Thursday",
          "answer",
          "Saturday"
        ],
        "c": 2
      },
      {
        "q": "“answer” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "javob",
          "rain",
          "winter",
          "snow"
        ],
        "c": 0
      },
      {
        "q": "“javob” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "dog",
          "answer",
          "hand",
          "cat"
        ],
        "c": 1
      },
      {
        "q": "“til” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "country",
          "Uzbekistan",
          "Tashkent",
          "language"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “til” ma’nosini bildiradi?",
        "a": [
          "language",
          "Saturday",
          "Sunday",
          "Friday"
        ],
        "c": 0
      },
      {
        "q": "“language” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "snow",
          "til",
          "rain",
          "wind"
        ],
        "c": 1
      },
      {
        "q": "“til” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "bird",
          "dog",
          "language",
          "cat"
        ],
        "c": 2
      },
      {
        "q": "“mamlakat” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "Monday",
          "Tashkent",
          "Uzbekistan",
          "country"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “mamlakat” ma’nosini bildiradi?",
        "a": [
          "Saturday",
          "Sunday",
          "country",
          "spring"
        ],
        "c": 2
      },
      {
        "q": "“country” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "snow",
          "mamlakat",
          "wind",
          "hot"
        ],
        "c": 1
      },
      {
        "q": "“mamlakat” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "fish",
          "dog",
          "country",
          "bird"
        ],
        "c": 2
      },
      {
        "q": "“O‘zbekiston” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "Tuesday",
          "Uzbekistan",
          "Tashkent",
          "Monday"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “O‘zbekiston” ma’nosini bildiradi?",
        "a": [
          "spring",
          "Uzbekistan",
          "summer",
          "Sunday"
        ],
        "c": 1
      },
      {
        "q": "“Uzbekistan” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "hot",
          "wind",
          "cold",
          "O‘zbekiston"
        ],
        "c": 3
      },
      {
        "q": "“O‘zbekiston” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "fish",
          "bird",
          "horse",
          "Uzbekistan"
        ],
        "c": 3
      },
      {
        "q": "“Toshkent” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "Monday",
          "Wednesday",
          "Tashkent",
          "Tuesday"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “Toshkent” ma’nosini bildiradi?",
        "a": [
          "Tashkent",
          "summer",
          "spring",
          "autumn"
        ],
        "c": 0
      },
      {
        "q": "“Tashkent” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "Toshkent",
          "cold",
          "foot",
          "hot"
        ],
        "c": 0
      },
      {
        "q": "“Toshkent” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "fish",
          "cow",
          "horse",
          "Tashkent"
        ],
        "c": 3
      },
      {
        "q": "“dushanba” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "Wednesday",
          "Thursday",
          "Monday",
          "Tuesday"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “dushanba” ma’nosini bildiradi?",
        "a": [
          "Monday",
          "summer",
          "winter",
          "autumn"
        ],
        "c": 0
      },
      {
        "q": "“Monday” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "foot",
          "hand",
          "cold",
          "dushanba"
        ],
        "c": 3
      },
      {
        "q": "“dushanba” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "Monday",
          "horse",
          "sun",
          "cow"
        ],
        "c": 0
      },
      {
        "q": "“seshanba” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "Friday",
          "Wednesday",
          "Thursday",
          "Tuesday"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “seshanba” ma’nosini bildiradi?",
        "a": [
          "rain",
          "Tuesday",
          "autumn",
          "winter"
        ],
        "c": 1
      },
      {
        "q": "“Tuesday” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "seshanba",
          "cat",
          "foot",
          "hand"
        ],
        "c": 0
      },
      {
        "q": "“seshanba” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "Tuesday",
          "sun",
          "moon",
          "cow"
        ],
        "c": 0
      },
      {
        "q": "“chorshanba” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "Wednesday",
          "Saturday",
          "Thursday",
          "Friday"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “chorshanba” ma’nosini bildiradi?",
        "a": [
          "snow",
          "winter",
          "rain",
          "Wednesday"
        ],
        "c": 3
      },
      {
        "q": "“Wednesday” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "hand",
          "cat",
          "chorshanba",
          "dog"
        ],
        "c": 2
      },
      {
        "q": "“chorshanba” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "sun",
          "star",
          "Wednesday",
          "moon"
        ],
        "c": 2
      },
      {
        "q": "“payshanba” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "Sunday",
          "Saturday",
          "Thursday",
          "Friday"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “payshanba” ma’nosini bildiradi?",
        "a": [
          "snow",
          "wind",
          "Thursday",
          "rain"
        ],
        "c": 2
      },
      {
        "q": "“Thursday” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "bird",
          "cat",
          "payshanba",
          "dog"
        ],
        "c": 2
      },
      {
        "q": "“payshanba” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "tree",
          "Thursday",
          "moon",
          "star"
        ],
        "c": 1
      },
      {
        "q": "“juma” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "spring",
          "Friday",
          "Sunday",
          "Saturday"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “juma” ma’nosini bildiradi?",
        "a": [
          "snow",
          "Friday",
          "hot",
          "wind"
        ],
        "c": 1
      },
      {
        "q": "“Friday” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "bird",
          "fish",
          "juma",
          "dog"
        ],
        "c": 2
      },
      {
        "q": "“juma” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "star",
          "Friday",
          "flower",
          "tree"
        ],
        "c": 1
      },
      {
        "q": "“shanba” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "Sunday",
          "spring",
          "summer",
          "Saturday"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “shanba” ma’nosini bildiradi?",
        "a": [
          "Saturday",
          "hot",
          "wind",
          "cold"
        ],
        "c": 0
      },
      {
        "q": "“Saturday” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "fish",
          "shanba",
          "bird",
          "horse"
        ],
        "c": 1
      },
      {
        "q": "“shanba” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "garden",
          "flower",
          "tree",
          "Saturday"
        ],
        "c": 3
      },
      {
        "q": "“yakshanba” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "Sunday",
          "summer",
          "autumn",
          "spring"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “yakshanba” ma’nosini bildiradi?",
        "a": [
          "foot",
          "cold",
          "hot",
          "Sunday"
        ],
        "c": 3
      },
      {
        "q": "“Sunday” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "fish",
          "yakshanba",
          "cow",
          "horse"
        ],
        "c": 1
      },
      {
        "q": "“yakshanba” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "garden",
          "flower",
          "city",
          "Sunday"
        ],
        "c": 3
      },
      {
        "q": "“bahor” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "autumn",
          "spring",
          "winter",
          "summer"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “bahor” ma’nosini bildiradi?",
        "a": [
          "foot",
          "spring",
          "hand",
          "cold"
        ],
        "c": 1
      },
      {
        "q": "“spring” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "horse",
          "sun",
          "bahor",
          "cow"
        ],
        "c": 2
      },
      {
        "q": "“bahor” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "garden",
          "city",
          "spring",
          "village"
        ],
        "c": 2
      },
      {
        "q": "“yoz” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "summer",
          "autumn",
          "winter",
          "rain"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “yoz” ma’nosini bildiradi?",
        "a": [
          "hand",
          "foot",
          "cat",
          "summer"
        ],
        "c": 3
      },
      {
        "q": "“summer” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "sun",
          "yoz",
          "cow",
          "moon"
        ],
        "c": 1
      },
      {
        "q": "“yoz” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "summer",
          "village",
          "city",
          "road"
        ],
        "c": 0
      },
      {
        "q": "“kuz” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "winter",
          "autumn",
          "snow",
          "rain"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “kuz” ma’nosini bildiradi?",
        "a": [
          "hand",
          "cat",
          "dog",
          "autumn"
        ],
        "c": 3
      },
      {
        "q": "“autumn” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "star",
          "kuz",
          "sun",
          "moon"
        ],
        "c": 1
      },
      {
        "q": "“kuz” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "village",
          "car",
          "autumn",
          "road"
        ],
        "c": 2
      },
      {
        "q": "“qish” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "wind",
          "snow",
          "winter",
          "rain"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “qish” ma’nosini bildiradi?",
        "a": [
          "dog",
          "bird",
          "winter",
          "cat"
        ],
        "c": 2
      },
      {
        "q": "“winter” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "qish",
          "moon",
          "tree",
          "star"
        ],
        "c": 0
      },
      {
        "q": "“qish” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "road",
          "bus",
          "car",
          "winter"
        ],
        "c": 3
      },
      {
        "q": "“yomg‘ir” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "hot",
          "snow",
          "wind",
          "rain"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “yomg‘ir” ma’nosini bildiradi?",
        "a": [
          "dog",
          "fish",
          "bird",
          "rain"
        ],
        "c": 3
      },
      {
        "q": "“rain” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "flower",
          "yomg‘ir",
          "star",
          "tree"
        ],
        "c": 1
      },
      {
        "q": "“yomg‘ir” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "rain",
          "car",
          "train",
          "bus"
        ],
        "c": 0
      },
      {
        "q": "“qor” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "snow",
          "wind",
          "hot",
          "cold"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “qor” ma’nosini bildiradi?",
        "a": [
          "snow",
          "bird",
          "fish",
          "horse"
        ],
        "c": 0
      },
      {
        "q": "“snow” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "flower",
          "qor",
          "tree",
          "garden"
        ],
        "c": 1
      },
      {
        "q": "“qor” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "snow",
          "bus",
          "doctor",
          "train"
        ],
        "c": 0
      },
      {
        "q": "“shamol” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "cold",
          "foot",
          "hot",
          "wind"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “shamol” ma’nosini bildiradi?",
        "a": [
          "cow",
          "wind",
          "fish",
          "horse"
        ],
        "c": 1
      },
      {
        "q": "“wind” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "flower",
          "city",
          "shamol",
          "garden"
        ],
        "c": 2
      },
      {
        "q": "“shamol” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "train",
          "wind",
          "shop",
          "doctor"
        ],
        "c": 1
      },
      {
        "q": "“issiq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "hand",
          "cold",
          "foot",
          "hot"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “issiq” ma’nosini bildiradi?",
        "a": [
          "cow",
          "horse",
          "sun",
          "hot"
        ],
        "c": 3
      },
      {
        "q": "“hot” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "city",
          "village",
          "garden",
          "issiq"
        ],
        "c": 3
      },
      {
        "q": "“issiq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "doctor",
          "hot",
          "hospital",
          "shop"
        ],
        "c": 1
      },
      {
        "q": "“sovuq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "hand",
          "cold",
          "foot",
          "cat"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “sovuq” ma’nosini bildiradi?",
        "a": [
          "moon",
          "cow",
          "cold",
          "sun"
        ],
        "c": 2
      },
      {
        "q": "“cold” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "sovuq",
          "city",
          "village",
          "road"
        ],
        "c": 0
      },
      {
        "q": "“sovuq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "cold",
          "football",
          "hospital",
          "shop"
        ],
        "c": 0
      },
      {
        "q": "“oyoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "cat",
          "hand",
          "foot",
          "dog"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “oyoq” ma’nosini bildiradi?",
        "a": [
          "sun",
          "moon",
          "star",
          "foot"
        ],
        "c": 3
      },
      {
        "q": "“foot” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "car",
          "road",
          "oyoq",
          "village"
        ],
        "c": 2
      },
      {
        "q": "“oyoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "foot",
          "football",
          "hospital",
          "music"
        ],
        "c": 0
      },
      {
        "q": "“qo‘l” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "dog",
          "bird",
          "hand",
          "cat"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “qo‘l” ma’nosini bildiradi?",
        "a": [
          "star",
          "tree",
          "moon",
          "hand"
        ],
        "c": 3
      },
      {
        "q": "“hand” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "road",
          "car",
          "qo‘l",
          "bus"
        ],
        "c": 2
      },
      {
        "q": "“qo‘l” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "hand",
          "music",
          "football",
          "picture"
        ],
        "c": 0
      }
    ]
  },
  "7": {
    "Rus tili": [
      {
        "q": "“poyezd” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "поезд",
          "магазин",
          "врач",
          "больница"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “poyezd” ma’nosini bildiradi?",
        "a": [
          "ответ",
          "вопрос",
          "часы",
          "поезд"
        ],
        "c": 3
      },
      {
        "q": "“поезд” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "вторник",
          "poyezd",
          "среда",
          "понедельник"
        ],
        "c": 1
      },
      {
        "q": "“poyezd” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "осень",
          "лето",
          "поезд",
          "весна"
        ],
        "c": 2
      },
      {
        "q": "“shifokor” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "футбол",
          "врач",
          "больница",
          "магазин"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “shifokor” ma’nosini bildiradi?",
        "a": [
          "вопрос",
          "язык",
          "ответ",
          "врач"
        ],
        "c": 3
      },
      {
        "q": "“врач” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "shifokor",
          "вторник",
          "среда",
          "четверг"
        ],
        "c": 0
      },
      {
        "q": "“shifokor” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "зима",
          "лето",
          "врач",
          "осень"
        ],
        "c": 2
      },
      {
        "q": "“do‘kon” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "футбол",
          "больница",
          "музыка",
          "магазин"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “do‘kon” ma’nosini bildiradi?",
        "a": [
          "язык",
          "страна",
          "ответ",
          "магазин"
        ],
        "c": 3
      },
      {
        "q": "“магазин” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "do‘kon",
          "пятница",
          "среда",
          "четверг"
        ],
        "c": 0
      },
      {
        "q": "“do‘kon” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "дождь",
          "зима",
          "осень",
          "магазин"
        ],
        "c": 3
      },
      {
        "q": "“kasalxona” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "рисунок",
          "больница",
          "футбол",
          "музыка"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “kasalxona” ma’nosini bildiradi?",
        "a": [
          "Узбекистан",
          "страна",
          "язык",
          "больница"
        ],
        "c": 3
      },
      {
        "q": "“больница” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "пятница",
          "kasalxona",
          "суббота",
          "четверг"
        ],
        "c": 1
      },
      {
        "q": "“kasalxona” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "дождь",
          "снег",
          "зима",
          "больница"
        ],
        "c": 3
      },
      {
        "q": "“futbol” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "музыка",
          "рисунок",
          "футбол",
          "время"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “futbol” ma’nosini bildiradi?",
        "a": [
          "страна",
          "футбол",
          "Ташкент",
          "Узбекистан"
        ],
        "c": 1
      },
      {
        "q": "“футбол” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "воскресенье",
          "futbol",
          "пятница",
          "суббота"
        ],
        "c": 1
      },
      {
        "q": "“futbol” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "дождь",
          "ветер",
          "снег",
          "футбол"
        ],
        "c": 3
      },
      {
        "q": "“musiqa” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "рисунок",
          "время",
          "музыка",
          "часы"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “musiqa” ma’nosini bildiradi?",
        "a": [
          "Узбекистан",
          "музыка",
          "понедельник",
          "Ташкент"
        ],
        "c": 1
      },
      {
        "q": "“музыка” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "весна",
          "воскресенье",
          "суббота",
          "musiqa"
        ],
        "c": 3
      },
      {
        "q": "“musiqa” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "жаркий",
          "снег",
          "ветер",
          "музыка"
        ],
        "c": 3
      },
      {
        "q": "“rasm” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "вопрос",
          "рисунок",
          "часы",
          "время"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “rasm” ma’nosini bildiradi?",
        "a": [
          "понедельник",
          "Ташкент",
          "вторник",
          "рисунок"
        ],
        "c": 3
      },
      {
        "q": "“рисунок” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "rasm",
          "воскресенье",
          "весна",
          "лето"
        ],
        "c": 0
      },
      {
        "q": "“rasm” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "рисунок",
          "ветер",
          "жаркий",
          "холодный"
        ],
        "c": 0
      },
      {
        "q": "“vaqt” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "часы",
          "вопрос",
          "время",
          "ответ"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “vaqt” ma’nosini bildiradi?",
        "a": [
          "среда",
          "понедельник",
          "время",
          "вторник"
        ],
        "c": 2
      },
      {
        "q": "“время” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "весна",
          "осень",
          "лето",
          "vaqt"
        ],
        "c": 3
      },
      {
        "q": "“vaqt” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "нога",
          "время",
          "жаркий",
          "холодный"
        ],
        "c": 1
      },
      {
        "q": "“soat” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "язык",
          "часы",
          "вопрос",
          "ответ"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “soat” ma’nosini bildiradi?",
        "a": [
          "часы",
          "вторник",
          "среда",
          "четверг"
        ],
        "c": 0
      },
      {
        "q": "“часы” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "зима",
          "soat",
          "лето",
          "осень"
        ],
        "c": 1
      },
      {
        "q": "“soat” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "холодный",
          "нога",
          "рука",
          "часы"
        ],
        "c": 3
      },
      {
        "q": "“savol” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "страна",
          "вопрос",
          "ответ",
          "язык"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “savol” ma’nosini bildiradi?",
        "a": [
          "среда",
          "пятница",
          "вопрос",
          "четверг"
        ],
        "c": 2
      },
      {
        "q": "“вопрос” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "savol",
          "зима",
          "осень",
          "дождь"
        ],
        "c": 0
      },
      {
        "q": "“savol” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "голова",
          "рука",
          "вопрос",
          "нога"
        ],
        "c": 2
      },
      {
        "q": "“javob” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "язык",
          "страна",
          "ответ",
          "Узбекистан"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “javob” ma’nosini bildiradi?",
        "a": [
          "суббота",
          "четверг",
          "пятница",
          "ответ"
        ],
        "c": 3
      },
      {
        "q": "“ответ” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "дождь",
          "javob",
          "зима",
          "снег"
        ],
        "c": 1
      },
      {
        "q": "“javob” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "глаз",
          "голова",
          "рука",
          "ответ"
        ],
        "c": 3
      },
      {
        "q": "“til” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "Узбекистан",
          "Ташкент",
          "язык",
          "страна"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “til” ma’nosini bildiradi?",
        "a": [
          "воскресенье",
          "пятница",
          "язык",
          "суббота"
        ],
        "c": 2
      },
      {
        "q": "“язык” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "снег",
          "ветер",
          "дождь",
          "til"
        ],
        "c": 3
      },
      {
        "q": "“til” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "ухо",
          "глаз",
          "голова",
          "язык"
        ],
        "c": 3
      },
      {
        "q": "“mamlakat” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "понедельник",
          "Узбекистан",
          "Ташкент",
          "страна"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “mamlakat” ma’nosini bildiradi?",
        "a": [
          "страна",
          "воскресенье",
          "весна",
          "суббота"
        ],
        "c": 0
      },
      {
        "q": "“страна” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "жаркий",
          "ветер",
          "снег",
          "mamlakat"
        ],
        "c": 3
      },
      {
        "q": "“mamlakat” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "ухо",
          "нос",
          "глаз",
          "страна"
        ],
        "c": 3
      },
      {
        "q": "“O‘zbekiston” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "Узбекистан",
          "понедельник",
          "Ташкент",
          "вторник"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “O‘zbekiston” ma’nosini bildiradi?",
        "a": [
          "весна",
          "лето",
          "воскресенье",
          "Узбекистан"
        ],
        "c": 3
      },
      {
        "q": "“Узбекистан” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "жаркий",
          "холодный",
          "O‘zbekiston",
          "ветер"
        ],
        "c": 2
      },
      {
        "q": "“O‘zbekiston” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "сердце",
          "нос",
          "Узбекистан",
          "ухо"
        ],
        "c": 2
      },
      {
        "q": "“Toshkent” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "Ташкент",
          "среда",
          "понедельник",
          "вторник"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “Toshkent” ma’nosini bildiradi?",
        "a": [
          "лето",
          "весна",
          "осень",
          "Ташкент"
        ],
        "c": 3
      },
      {
        "q": "“Ташкент” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "жаркий",
          "Toshkent",
          "холодный",
          "нога"
        ],
        "c": 1
      },
      {
        "q": "“Toshkent” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "Ташкент",
          "нос",
          "сердце",
          "одежда"
        ],
        "c": 0
      },
      {
        "q": "“dushanba” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "понедельник",
          "среда",
          "четверг",
          "вторник"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “dushanba” ma’nosini bildiradi?",
        "a": [
          "лето",
          "зима",
          "понедельник",
          "осень"
        ],
        "c": 2
      },
      {
        "q": "“понедельник” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "нога",
          "dushanba",
          "рука",
          "холодный"
        ],
        "c": 1
      },
      {
        "q": "“dushanba” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "сердце",
          "понедельник",
          "одежда",
          "платье"
        ],
        "c": 1
      },
      {
        "q": "“seshanba” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "среда",
          "вторник",
          "четверг",
          "пятница"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “seshanba” ma’nosini bildiradi?",
        "a": [
          "вторник",
          "осень",
          "зима",
          "дождь"
        ],
        "c": 0
      },
      {
        "q": "“вторник” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "seshanba",
          "нога",
          "рука",
          "голова"
        ],
        "c": 0
      },
      {
        "q": "“seshanba” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "брюки",
          "вторник",
          "одежда",
          "платье"
        ],
        "c": 1
      },
      {
        "q": "“chorshanba” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "четверг",
          "среда",
          "пятница",
          "суббота"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “chorshanba” ma’nosini bildiradi?",
        "a": [
          "дождь",
          "среда",
          "зима",
          "снег"
        ],
        "c": 1
      },
      {
        "q": "“среда” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "рука",
          "глаз",
          "голова",
          "chorshanba"
        ],
        "c": 3
      },
      {
        "q": "“chorshanba” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "брюки",
          "обувь",
          "платье",
          "среда"
        ],
        "c": 3
      },
      {
        "q": "“payshanba” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "воскресенье",
          "пятница",
          "суббота",
          "четверг"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “payshanba” ma’nosini bildiradi?",
        "a": [
          "ветер",
          "снег",
          "четверг",
          "дождь"
        ],
        "c": 2
      },
      {
        "q": "“четверг” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "ухо",
          "глаз",
          "payshanba",
          "голова"
        ],
        "c": 2
      },
      {
        "q": "“payshanba” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "четверг",
          "завтрак",
          "обувь",
          "брюки"
        ],
        "c": 0
      },
      {
        "q": "“juma” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "воскресенье",
          "суббота",
          "пятница",
          "весна"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “juma” ma’nosini bildiradi?",
        "a": [
          "жаркий",
          "снег",
          "ветер",
          "пятница"
        ],
        "c": 3
      },
      {
        "q": "“пятница” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "juma",
          "ухо",
          "глаз",
          "нос"
        ],
        "c": 0
      },
      {
        "q": "“juma” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "пятница",
          "обед",
          "завтрак",
          "обувь"
        ],
        "c": 0
      },
      {
        "q": "“shanba” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "суббота",
          "воскресенье",
          "лето",
          "весна"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “shanba” ma’nosini bildiradi?",
        "a": [
          "холодный",
          "суббота",
          "жаркий",
          "ветер"
        ],
        "c": 1
      },
      {
        "q": "“суббота” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "нос",
          "shanba",
          "сердце",
          "ухо"
        ],
        "c": 1
      },
      {
        "q": "“shanba” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "завтрак",
          "суббота",
          "обед",
          "ужин"
        ],
        "c": 1
      },
      {
        "q": "“yakshanba” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "осень",
          "лето",
          "воскресенье",
          "весна"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “yakshanba” ma’nosini bildiradi?",
        "a": [
          "жаркий",
          "нога",
          "воскресенье",
          "холодный"
        ],
        "c": 2
      },
      {
        "q": "“воскресенье” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "нос",
          "одежда",
          "yakshanba",
          "сердце"
        ],
        "c": 2
      },
      {
        "q": "“yakshanba” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "игра",
          "воскресенье",
          "обед",
          "ужин"
        ],
        "c": 1
      },
      {
        "q": "“bahor” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "лето",
          "весна",
          "зима",
          "осень"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “bahor” ma’nosini bildiradi?",
        "a": [
          "холодный",
          "весна",
          "нога",
          "рука"
        ],
        "c": 1
      },
      {
        "q": "“весна” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "bahor",
          "одежда",
          "сердце",
          "платье"
        ],
        "c": 0
      },
      {
        "q": "“bahor” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "весна",
          "игра",
          "урок",
          "ужин"
        ],
        "c": 0
      },
      {
        "q": "“yoz” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "лето",
          "дождь",
          "зима",
          "осень"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “yoz” ma’nosini bildiradi?",
        "a": [
          "голова",
          "нога",
          "рука",
          "лето"
        ],
        "c": 3
      },
      {
        "q": "“лето” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "одежда",
          "платье",
          "брюки",
          "yoz"
        ],
        "c": 3
      },
      {
        "q": "“yoz” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "каникулы",
          "игра",
          "урок",
          "лето"
        ],
        "c": 3
      },
      {
        "q": "“kuz” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "снег",
          "зима",
          "осень",
          "дождь"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “kuz” ma’nosini bildiradi?",
        "a": [
          "осень",
          "голова",
          "рука",
          "глаз"
        ],
        "c": 0
      },
      {
        "q": "“осень” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "kuz",
          "платье",
          "брюки",
          "обувь"
        ],
        "c": 0
      },
      {
        "q": "“kuz” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "библиотека",
          "урок",
          "осень",
          "каникулы"
        ],
        "c": 2
      },
      {
        "q": "“qish” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "дождь",
          "зима",
          "ветер",
          "снег"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “qish” ma’nosini bildiradi?",
        "a": [
          "ухо",
          "глаз",
          "голова",
          "зима"
        ],
        "c": 3
      },
      {
        "q": "“зима” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "завтрак",
          "обувь",
          "qish",
          "брюки"
        ],
        "c": 2
      },
      {
        "q": "“qish” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "компьютер",
          "зима",
          "каникулы",
          "библиотека"
        ],
        "c": 1
      },
      {
        "q": "“yomg‘ir” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "дождь",
          "снег",
          "жаркий",
          "ветер"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “yomg‘ir” ma’nosini bildiradi?",
        "a": [
          "нос",
          "глаз",
          "ухо",
          "дождь"
        ],
        "c": 3
      },
      {
        "q": "“дождь” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "обед",
          "обувь",
          "завтрак",
          "yomg‘ir"
        ],
        "c": 3
      },
      {
        "q": "“yomg‘ir” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "компьютер",
          "библиотека",
          "дождь",
          "поезд"
        ],
        "c": 2
      },
      {
        "q": "“qor” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "холодный",
          "жаркий",
          "ветер",
          "снег"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “qor” ma’nosini bildiradi?",
        "a": [
          "ухо",
          "снег",
          "сердце",
          "нос"
        ],
        "c": 1
      },
      {
        "q": "“снег” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "обед",
          "завтрак",
          "ужин",
          "qor"
        ],
        "c": 3
      },
      {
        "q": "“qor” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "компьютер",
          "врач",
          "поезд",
          "снег"
        ],
        "c": 3
      },
      {
        "q": "“shamol” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "холодный",
          "жаркий",
          "ветер",
          "нога"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “shamol” ma’nosini bildiradi?",
        "a": [
          "ветер",
          "сердце",
          "нос",
          "одежда"
        ],
        "c": 0
      },
      {
        "q": "“ветер” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "shamol",
          "игра",
          "обед",
          "ужин"
        ],
        "c": 0
      },
      {
        "q": "“shamol” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "врач",
          "ветер",
          "поезд",
          "магазин"
        ],
        "c": 1
      },
      {
        "q": "“issiq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "холодный",
          "нога",
          "рука",
          "жаркий"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “issiq” ma’nosini bildiradi?",
        "a": [
          "платье",
          "жаркий",
          "одежда",
          "сердце"
        ],
        "c": 1
      },
      {
        "q": "“жаркий” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "issiq",
          "ужин",
          "игра",
          "урок"
        ],
        "c": 0
      },
      {
        "q": "“issiq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "врач",
          "магазин",
          "больница",
          "жаркий"
        ],
        "c": 3
      },
      {
        "q": "“sovuq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "нога",
          "голова",
          "рука",
          "холодный"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “sovuq” ma’nosini bildiradi?",
        "a": [
          "холодный",
          "брюки",
          "одежда",
          "платье"
        ],
        "c": 0
      },
      {
        "q": "“холодный” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "sovuq",
          "каникулы",
          "игра",
          "урок"
        ],
        "c": 0
      },
      {
        "q": "“sovuq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "больница",
          "футбол",
          "холодный",
          "магазин"
        ],
        "c": 2
      },
      {
        "q": "“oyoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "глаз",
          "голова",
          "рука",
          "нога"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “oyoq” ma’nosini bildiradi?",
        "a": [
          "обувь",
          "брюки",
          "нога",
          "платье"
        ],
        "c": 2
      },
      {
        "q": "“нога” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "каникулы",
          "библиотека",
          "oyoq",
          "урок"
        ],
        "c": 2
      },
      {
        "q": "“oyoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "нога",
          "футбол",
          "музыка",
          "больница"
        ],
        "c": 0
      },
      {
        "q": "“qo‘l” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "голова",
          "рука",
          "глаз",
          "ухо"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “qo‘l” ma’nosini bildiradi?",
        "a": [
          "завтрак",
          "рука",
          "брюки",
          "обувь"
        ],
        "c": 1
      },
      {
        "q": "“рука” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "компьютер",
          "каникулы",
          "qo‘l",
          "библиотека"
        ],
        "c": 2
      },
      {
        "q": "“qo‘l” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "рука",
          "рисунок",
          "музыка",
          "футбол"
        ],
        "c": 0
      },
      {
        "q": "“bosh” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "глаз",
          "ухо",
          "голова",
          "нос"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “bosh” ma’nosini bildiradi?",
        "a": [
          "обувь",
          "завтрак",
          "голова",
          "обед"
        ],
        "c": 2
      },
      {
        "q": "“голова” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "поезд",
          "компьютер",
          "библиотека",
          "bosh"
        ],
        "c": 3
      },
      {
        "q": "“bosh” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "голова",
          "время",
          "музыка",
          "рисунок"
        ],
        "c": 0
      },
      {
        "q": "“ko‘z” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "сердце",
          "нос",
          "глаз",
          "ухо"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “ko‘z” ma’nosini bildiradi?",
        "a": [
          "завтрак",
          "ужин",
          "обед",
          "глаз"
        ],
        "c": 3
      },
      {
        "q": "“глаз” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "врач",
          "поезд",
          "ko‘z",
          "компьютер"
        ],
        "c": 2
      },
      {
        "q": "“ko‘z” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "время",
          "глаз",
          "часы",
          "рисунок"
        ],
        "c": 1
      },
      {
        "q": "“quloq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "ухо",
          "сердце",
          "нос",
          "одежда"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “quloq” ma’nosini bildiradi?",
        "a": [
          "ужин",
          "ухо",
          "игра",
          "обед"
        ],
        "c": 1
      },
      {
        "q": "“ухо” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "поезд",
          "магазин",
          "врач",
          "quloq"
        ],
        "c": 3
      },
      {
        "q": "“quloq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "вопрос",
          "ухо",
          "время",
          "часы"
        ],
        "c": 1
      },
      {
        "q": "“burun” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "сердце",
          "платье",
          "одежда",
          "нос"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “burun” ma’nosini bildiradi?",
        "a": [
          "нос",
          "игра",
          "урок",
          "ужин"
        ],
        "c": 0
      },
      {
        "q": "“нос” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "магазин",
          "burun",
          "больница",
          "врач"
        ],
        "c": 1
      },
      {
        "q": "“burun” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "нос",
          "ответ",
          "вопрос",
          "часы"
        ],
        "c": 0
      },
      {
        "q": "“yurak” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "одежда",
          "платье",
          "брюки",
          "сердце"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “yurak” ma’nosini bildiradi?",
        "a": [
          "урок",
          "игра",
          "каникулы",
          "сердце"
        ],
        "c": 3
      },
      {
        "q": "“сердце” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "магазин",
          "футбол",
          "yurak",
          "больница"
        ],
        "c": 2
      },
      {
        "q": "“yurak” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "сердце",
          "вопрос",
          "ответ",
          "язык"
        ],
        "c": 0
      },
      {
        "q": "“kiyim” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "брюки",
          "платье",
          "обувь",
          "одежда"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “kiyim” ma’nosini bildiradi?",
        "a": [
          "одежда",
          "каникулы",
          "урок",
          "библиотека"
        ],
        "c": 0
      },
      {
        "q": "“одежда” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "больница",
          "kiyim",
          "футбол",
          "музыка"
        ],
        "c": 1
      },
      {
        "q": "“kiyim” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "страна",
          "одежда",
          "язык",
          "ответ"
        ],
        "c": 1
      },
      {
        "q": "“ko‘ylak” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "платье",
          "обувь",
          "брюки",
          "завтрак"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “ko‘ylak” ma’nosini bildiradi?",
        "a": [
          "платье",
          "компьютер",
          "библиотека",
          "каникулы"
        ],
        "c": 0
      },
      {
        "q": "“платье” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "рисунок",
          "футбол",
          "ko‘ylak",
          "музыка"
        ],
        "c": 2
      },
      {
        "q": "“ko‘ylak” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "страна",
          "язык",
          "Узбекистан",
          "платье"
        ],
        "c": 3
      },
      {
        "q": "“shim” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "брюки",
          "обувь",
          "завтрак",
          "обед"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “shim” ma’nosini bildiradi?",
        "a": [
          "компьютер",
          "поезд",
          "брюки",
          "библиотека"
        ],
        "c": 2
      },
      {
        "q": "“брюки” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "время",
          "shim",
          "музыка",
          "рисунок"
        ],
        "c": 1
      },
      {
        "q": "“shim” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "страна",
          "Ташкент",
          "Узбекистан",
          "брюки"
        ],
        "c": 3
      },
      {
        "q": "“oyoq kiyim” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "ужин",
          "обед",
          "обувь",
          "завтрак"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “oyoq kiyim” ma’nosini bildiradi?",
        "a": [
          "обувь",
          "компьютер",
          "поезд",
          "врач"
        ],
        "c": 0
      },
      {
        "q": "“обувь” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "рисунок",
          "время",
          "часы",
          "oyoq kiyim"
        ],
        "c": 3
      },
      {
        "q": "“oyoq kiyim” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "обувь",
          "Ташкент",
          "понедельник",
          "Узбекистан"
        ],
        "c": 0
      },
      {
        "q": "“nonushta” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "обед",
          "игра",
          "завтрак",
          "ужин"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “nonushta” ma’nosini bildiradi?",
        "a": [
          "магазин",
          "поезд",
          "завтрак",
          "врач"
        ],
        "c": 2
      },
      {
        "q": "“завтрак” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "nonushta",
          "часы",
          "вопрос",
          "время"
        ],
        "c": 0
      },
      {
        "q": "“nonushta” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "Ташкент",
          "завтрак",
          "понедельник",
          "вторник"
        ],
        "c": 1
      },
      {
        "q": "“tushlik” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "ужин",
          "обед",
          "игра",
          "урок"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “tushlik” ma’nosini bildiradi?",
        "a": [
          "обед",
          "магазин",
          "больница",
          "врач"
        ],
        "c": 0
      },
      {
        "q": "“обед” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "вопрос",
          "ответ",
          "часы",
          "tushlik"
        ],
        "c": 3
      },
      {
        "q": "“tushlik” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "обед",
          "среда",
          "понедельник",
          "вторник"
        ],
        "c": 0
      },
      {
        "q": "“kechki ovqat” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "игра",
          "урок",
          "каникулы",
          "ужин"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “kechki ovqat” ma’nosini bildiradi?",
        "a": [
          "больница",
          "футбол",
          "ужин",
          "магазин"
        ],
        "c": 2
      },
      {
        "q": "“ужин” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "язык",
          "kechki ovqat",
          "вопрос",
          "ответ"
        ],
        "c": 1
      },
      {
        "q": "“kechki ovqat” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "вторник",
          "ужин",
          "четверг",
          "среда"
        ],
        "c": 1
      },
      {
        "q": "“o‘yin” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "каникулы",
          "библиотека",
          "игра",
          "урок"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “o‘yin” ma’nosini bildiradi?",
        "a": [
          "музыка",
          "игра",
          "футбол",
          "больница"
        ],
        "c": 1
      },
      {
        "q": "“игра” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "страна",
          "o‘yin",
          "ответ",
          "язык"
        ],
        "c": 1
      },
      {
        "q": "“o‘yin” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "пятница",
          "среда",
          "игра",
          "четверг"
        ],
        "c": 2
      },
      {
        "q": "“dars” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "каникулы",
          "урок",
          "компьютер",
          "библиотека"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “dars” ma’nosini bildiradi?",
        "a": [
          "рисунок",
          "музыка",
          "футбол",
          "урок"
        ],
        "c": 3
      },
      {
        "q": "“урок” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "Узбекистан",
          "dars",
          "страна",
          "язык"
        ],
        "c": 1
      },
      {
        "q": "“dars” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "пятница",
          "суббота",
          "четверг",
          "урок"
        ],
        "c": 3
      },
      {
        "q": "“ta’til” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "поезд",
          "библиотека",
          "компьютер",
          "каникулы"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “ta’til” ma’nosini bildiradi?",
        "a": [
          "музыка",
          "время",
          "рисунок",
          "каникулы"
        ],
        "c": 3
      },
      {
        "q": "“каникулы” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "страна",
          "Ташкент",
          "ta’til",
          "Узбекистан"
        ],
        "c": 2
      },
      {
        "q": "“ta’til” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "пятница",
          "суббота",
          "воскресенье",
          "каникулы"
        ],
        "c": 3
      },
      {
        "q": "“kutubxona” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "поезд",
          "врач",
          "библиотека",
          "компьютер"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “kutubxona” ma’nosini bildiradi?",
        "a": [
          "время",
          "рисунок",
          "часы",
          "библиотека"
        ],
        "c": 3
      },
      {
        "q": "“библиотека” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "Ташкент",
          "понедельник",
          "Узбекистан",
          "kutubxona"
        ],
        "c": 3
      },
      {
        "q": "“kutubxona” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "библиотека",
          "весна",
          "суббота",
          "воскресенье"
        ],
        "c": 0
      },
      {
        "q": "“kompyuter” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "магазин",
          "поезд",
          "компьютер",
          "врач"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “kompyuter” ma’nosini bildiradi?",
        "a": [
          "часы",
          "компьютер",
          "время",
          "вопрос"
        ],
        "c": 1
      },
      {
        "q": "“компьютер” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "Ташкент",
          "kompyuter",
          "понедельник",
          "вторник"
        ],
        "c": 1
      },
      {
        "q": "“kompyuter” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "компьютер",
          "весна",
          "воскресенье",
          "лето"
        ],
        "c": 0
      }
    ],
    "Ingliz tili": [
      {
        "q": "“poyezd” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "train",
          "shop",
          "doctor",
          "hospital"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “poyezd” ma’nosini bildiradi?",
        "a": [
          "question",
          "clock",
          "answer",
          "train"
        ],
        "c": 3
      },
      {
        "q": "“train” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "poyezd",
          "Monday",
          "Tuesday",
          "Wednesday"
        ],
        "c": 0
      },
      {
        "q": "“poyezd” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "summer",
          "autumn",
          "train",
          "spring"
        ],
        "c": 2
      },
      {
        "q": "“shifokor” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "doctor",
          "hospital",
          "football",
          "shop"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “shifokor” ma’nosini bildiradi?",
        "a": [
          "language",
          "question",
          "answer",
          "doctor"
        ],
        "c": 3
      },
      {
        "q": "“doctor” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "Tuesday",
          "Thursday",
          "shifokor",
          "Wednesday"
        ],
        "c": 2
      },
      {
        "q": "“shifokor” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "autumn",
          "doctor",
          "winter",
          "summer"
        ],
        "c": 1
      },
      {
        "q": "“do‘kon” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "music",
          "shop",
          "football",
          "hospital"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “do‘kon” ma’nosini bildiradi?",
        "a": [
          "answer",
          "language",
          "shop",
          "country"
        ],
        "c": 2
      },
      {
        "q": "“shop” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "Thursday",
          "do‘kon",
          "Friday",
          "Wednesday"
        ],
        "c": 1
      },
      {
        "q": "“do‘kon” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "autumn",
          "rain",
          "shop",
          "winter"
        ],
        "c": 2
      },
      {
        "q": "“kasalxona” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "music",
          "picture",
          "hospital",
          "football"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “kasalxona” ma’nosini bildiradi?",
        "a": [
          "country",
          "Uzbekistan",
          "language",
          "hospital"
        ],
        "c": 3
      },
      {
        "q": "“hospital” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "Thursday",
          "Friday",
          "Saturday",
          "kasalxona"
        ],
        "c": 3
      },
      {
        "q": "“kasalxona” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "rain",
          "snow",
          "winter",
          "hospital"
        ],
        "c": 3
      },
      {
        "q": "“futbol” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "music",
          "picture",
          "time",
          "football"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “futbol” ma’nosini bildiradi?",
        "a": [
          "Tashkent",
          "football",
          "Uzbekistan",
          "country"
        ],
        "c": 1
      },
      {
        "q": "“football” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "Friday",
          "futbol",
          "Sunday",
          "Saturday"
        ],
        "c": 1
      },
      {
        "q": "“futbol” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "snow",
          "wind",
          "football",
          "rain"
        ],
        "c": 2
      },
      {
        "q": "“musiqa” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "time",
          "picture",
          "music",
          "clock"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “musiqa” ma’nosini bildiradi?",
        "a": [
          "Tashkent",
          "Uzbekistan",
          "music",
          "Monday"
        ],
        "c": 2
      },
      {
        "q": "“music” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "musiqa",
          "Sunday",
          "spring",
          "Saturday"
        ],
        "c": 0
      },
      {
        "q": "“musiqa” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "wind",
          "snow",
          "hot",
          "music"
        ],
        "c": 3
      },
      {
        "q": "“rasm” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "clock",
          "time",
          "picture",
          "question"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “rasm” ma’nosini bildiradi?",
        "a": [
          "Tashkent",
          "Tuesday",
          "Monday",
          "picture"
        ],
        "c": 3
      },
      {
        "q": "“picture” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "spring",
          "Sunday",
          "rasm",
          "summer"
        ],
        "c": 2
      },
      {
        "q": "“rasm” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "picture",
          "wind",
          "hot",
          "cold"
        ],
        "c": 0
      },
      {
        "q": "“vaqt” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "answer",
          "time",
          "clock",
          "question"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “vaqt” ma’nosini bildiradi?",
        "a": [
          "Wednesday",
          "time",
          "Tuesday",
          "Monday"
        ],
        "c": 1
      },
      {
        "q": "“time” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "autumn",
          "spring",
          "summer",
          "vaqt"
        ],
        "c": 3
      },
      {
        "q": "“vaqt” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "cold",
          "hot",
          "foot",
          "time"
        ],
        "c": 3
      },
      {
        "q": "“soat” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "question",
          "answer",
          "clock",
          "language"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “soat” ma’nosini bildiradi?",
        "a": [
          "Thursday",
          "Tuesday",
          "Wednesday",
          "clock"
        ],
        "c": 3
      },
      {
        "q": "“clock” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "winter",
          "summer",
          "soat",
          "autumn"
        ],
        "c": 2
      },
      {
        "q": "“soat” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "cold",
          "foot",
          "clock",
          "hand"
        ],
        "c": 2
      },
      {
        "q": "“savol” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "answer",
          "country",
          "question",
          "language"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “savol” ma’nosini bildiradi?",
        "a": [
          "question",
          "Wednesday",
          "Thursday",
          "Friday"
        ],
        "c": 0
      },
      {
        "q": "“question” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "autumn",
          "savol",
          "winter",
          "rain"
        ],
        "c": 1
      },
      {
        "q": "“savol” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "question",
          "hand",
          "head",
          "foot"
        ],
        "c": 0
      },
      {
        "q": "“javob” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "answer",
          "language",
          "Uzbekistan",
          "country"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “javob” ma’nosini bildiradi?",
        "a": [
          "Thursday",
          "answer",
          "Friday",
          "Saturday"
        ],
        "c": 1
      },
      {
        "q": "“answer” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "javob",
          "rain",
          "winter",
          "snow"
        ],
        "c": 0
      },
      {
        "q": "“javob” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "head",
          "hand",
          "eye",
          "answer"
        ],
        "c": 3
      },
      {
        "q": "“til” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "Uzbekistan",
          "country",
          "language",
          "Tashkent"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “til” ma’nosini bildiradi?",
        "a": [
          "Saturday",
          "Sunday",
          "language",
          "Friday"
        ],
        "c": 2
      },
      {
        "q": "“language” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "rain",
          "snow",
          "wind",
          "til"
        ],
        "c": 3
      },
      {
        "q": "“til” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "language",
          "ear",
          "head",
          "eye"
        ],
        "c": 0
      },
      {
        "q": "“mamlakat” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "Uzbekistan",
          "Monday",
          "country",
          "Tashkent"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “mamlakat” ma’nosini bildiradi?",
        "a": [
          "spring",
          "Saturday",
          "Sunday",
          "country"
        ],
        "c": 3
      },
      {
        "q": "“country” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "wind",
          "mamlakat",
          "snow",
          "hot"
        ],
        "c": 1
      },
      {
        "q": "“mamlakat” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "country",
          "ear",
          "eye",
          "nose"
        ],
        "c": 0
      },
      {
        "q": "“O‘zbekiston” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "Uzbekistan",
          "Monday",
          "Tashkent",
          "Tuesday"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “O‘zbekiston” ma’nosini bildiradi?",
        "a": [
          "spring",
          "Uzbekistan",
          "Sunday",
          "summer"
        ],
        "c": 1
      },
      {
        "q": "“Uzbekistan” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "hot",
          "cold",
          "wind",
          "O‘zbekiston"
        ],
        "c": 3
      },
      {
        "q": "“O‘zbekiston” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "ear",
          "Uzbekistan",
          "heart",
          "nose"
        ],
        "c": 1
      },
      {
        "q": "“Toshkent” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "Tashkent",
          "Wednesday",
          "Tuesday",
          "Monday"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “Toshkent” ma’nosini bildiradi?",
        "a": [
          "spring",
          "autumn",
          "Tashkent",
          "summer"
        ],
        "c": 2
      },
      {
        "q": "“Tashkent” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "hot",
          "foot",
          "cold",
          "Toshkent"
        ],
        "c": 3
      },
      {
        "q": "“Toshkent” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "nose",
          "clothes",
          "heart",
          "Tashkent"
        ],
        "c": 3
      },
      {
        "q": "“dushanba” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "Monday",
          "Thursday",
          "Tuesday",
          "Wednesday"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “dushanba” ma’nosini bildiradi?",
        "a": [
          "Monday",
          "winter",
          "autumn",
          "summer"
        ],
        "c": 0
      },
      {
        "q": "“Monday” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "hand",
          "foot",
          "cold",
          "dushanba"
        ],
        "c": 3
      },
      {
        "q": "“dushanba” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "Monday",
          "clothes",
          "heart",
          "dress"
        ],
        "c": 0
      },
      {
        "q": "“seshanba” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "Tuesday",
          "Friday",
          "Wednesday",
          "Thursday"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “seshanba” ma’nosini bildiradi?",
        "a": [
          "Tuesday",
          "autumn",
          "rain",
          "winter"
        ],
        "c": 0
      },
      {
        "q": "“Tuesday” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "head",
          "hand",
          "seshanba",
          "foot"
        ],
        "c": 2
      },
      {
        "q": "“seshanba” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "clothes",
          "dress",
          "Tuesday",
          "trousers"
        ],
        "c": 2
      },
      {
        "q": "“chorshanba” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "Saturday",
          "Friday",
          "Thursday",
          "Wednesday"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “chorshanba” ma’nosini bildiradi?",
        "a": [
          "Wednesday",
          "rain",
          "snow",
          "winter"
        ],
        "c": 0
      },
      {
        "q": "“Wednesday” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "hand",
          "eye",
          "head",
          "chorshanba"
        ],
        "c": 3
      },
      {
        "q": "“chorshanba” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "Wednesday",
          "trousers",
          "dress",
          "shoes"
        ],
        "c": 0
      },
      {
        "q": "“payshanba” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "Friday",
          "Sunday",
          "Saturday",
          "Thursday"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “payshanba” ma’nosini bildiradi?",
        "a": [
          "Thursday",
          "rain",
          "snow",
          "wind"
        ],
        "c": 0
      },
      {
        "q": "“Thursday” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "ear",
          "payshanba",
          "eye",
          "head"
        ],
        "c": 1
      },
      {
        "q": "“payshanba” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "shoes",
          "Thursday",
          "trousers",
          "breakfast"
        ],
        "c": 1
      },
      {
        "q": "“juma” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "Saturday",
          "spring",
          "Sunday",
          "Friday"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “juma” ma’nosini bildiradi?",
        "a": [
          "Friday",
          "wind",
          "snow",
          "hot"
        ],
        "c": 0
      },
      {
        "q": "“Friday” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "eye",
          "ear",
          "juma",
          "nose"
        ],
        "c": 2
      },
      {
        "q": "“juma” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "lunch",
          "Friday",
          "breakfast",
          "shoes"
        ],
        "c": 1
      },
      {
        "q": "“shanba” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "Sunday",
          "summer",
          "Saturday",
          "spring"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “shanba” ma’nosini bildiradi?",
        "a": [
          "wind",
          "hot",
          "Saturday",
          "cold"
        ],
        "c": 2
      },
      {
        "q": "“Saturday” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "heart",
          "ear",
          "shanba",
          "nose"
        ],
        "c": 2
      },
      {
        "q": "“shanba” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "Saturday",
          "dinner",
          "breakfast",
          "lunch"
        ],
        "c": 0
      },
      {
        "q": "“yakshanba” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "spring",
          "autumn",
          "summer",
          "Sunday"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “yakshanba” ma’nosini bildiradi?",
        "a": [
          "foot",
          "cold",
          "Sunday",
          "hot"
        ],
        "c": 2
      },
      {
        "q": "“Sunday” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "clothes",
          "yakshanba",
          "heart",
          "nose"
        ],
        "c": 1
      },
      {
        "q": "“yakshanba” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "dinner",
          "lunch",
          "Sunday",
          "game"
        ],
        "c": 2
      },
      {
        "q": "“bahor” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "spring",
          "summer",
          "autumn",
          "winter"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “bahor” ma’nosini bildiradi?",
        "a": [
          "foot",
          "spring",
          "hand",
          "cold"
        ],
        "c": 1
      },
      {
        "q": "“spring” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "dress",
          "heart",
          "clothes",
          "bahor"
        ],
        "c": 3
      },
      {
        "q": "“bahor” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "game",
          "dinner",
          "lesson",
          "spring"
        ],
        "c": 3
      },
      {
        "q": "“yoz” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "autumn",
          "winter",
          "rain",
          "summer"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “yoz” ma’nosini bildiradi?",
        "a": [
          "head",
          "foot",
          "hand",
          "summer"
        ],
        "c": 3
      },
      {
        "q": "“summer” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "dress",
          "trousers",
          "clothes",
          "yoz"
        ],
        "c": 3
      },
      {
        "q": "“yoz” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "lesson",
          "holiday",
          "game",
          "summer"
        ],
        "c": 3
      },
      {
        "q": "“kuz” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "snow",
          "rain",
          "autumn",
          "winter"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “kuz” ma’nosini bildiradi?",
        "a": [
          "autumn",
          "head",
          "hand",
          "eye"
        ],
        "c": 0
      },
      {
        "q": "“autumn” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "kuz",
          "dress",
          "shoes",
          "trousers"
        ],
        "c": 0
      },
      {
        "q": "“kuz” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "library",
          "holiday",
          "autumn",
          "lesson"
        ],
        "c": 2
      },
      {
        "q": "“qish” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "rain",
          "wind",
          "winter",
          "snow"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “qish” ma’nosini bildiradi?",
        "a": [
          "eye",
          "winter",
          "ear",
          "head"
        ],
        "c": 1
      },
      {
        "q": "“winter” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "trousers",
          "shoes",
          "qish",
          "breakfast"
        ],
        "c": 2
      },
      {
        "q": "“qish” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "winter",
          "holiday",
          "library",
          "computer"
        ],
        "c": 0
      },
      {
        "q": "“yomg‘ir” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "rain",
          "hot",
          "snow",
          "wind"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “yomg‘ir” ma’nosini bildiradi?",
        "a": [
          "nose",
          "ear",
          "eye",
          "rain"
        ],
        "c": 3
      },
      {
        "q": "“rain” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "lunch",
          "breakfast",
          "yomg‘ir",
          "shoes"
        ],
        "c": 2
      },
      {
        "q": "“yomg‘ir” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "computer",
          "library",
          "rain",
          "train"
        ],
        "c": 2
      },
      {
        "q": "“qor” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "hot",
          "cold",
          "wind",
          "snow"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “qor” ma’nosini bildiradi?",
        "a": [
          "nose",
          "snow",
          "ear",
          "heart"
        ],
        "c": 1
      },
      {
        "q": "“snow” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "qor",
          "lunch",
          "breakfast",
          "dinner"
        ],
        "c": 0
      },
      {
        "q": "“qor” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "snow",
          "doctor",
          "train",
          "computer"
        ],
        "c": 0
      },
      {
        "q": "“shamol” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "cold",
          "hot",
          "wind",
          "foot"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “shamol” ma’nosini bildiradi?",
        "a": [
          "nose",
          "wind",
          "clothes",
          "heart"
        ],
        "c": 1
      },
      {
        "q": "“wind” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "lunch",
          "shamol",
          "dinner",
          "game"
        ],
        "c": 1
      },
      {
        "q": "“shamol” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "shop",
          "doctor",
          "train",
          "wind"
        ],
        "c": 3
      },
      {
        "q": "“issiq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "hand",
          "cold",
          "foot",
          "hot"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “issiq” ma’nosini bildiradi?",
        "a": [
          "hot",
          "heart",
          "dress",
          "clothes"
        ],
        "c": 0
      },
      {
        "q": "“hot” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "issiq",
          "dinner",
          "lesson",
          "game"
        ],
        "c": 0
      },
      {
        "q": "“issiq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "hot",
          "hospital",
          "doctor",
          "shop"
        ],
        "c": 0
      },
      {
        "q": "“sovuq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "hand",
          "foot",
          "cold",
          "head"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “sovuq” ma’nosini bildiradi?",
        "a": [
          "clothes",
          "cold",
          "trousers",
          "dress"
        ],
        "c": 1
      },
      {
        "q": "“cold” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "lesson",
          "holiday",
          "game",
          "sovuq"
        ],
        "c": 3
      },
      {
        "q": "“sovuq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "football",
          "cold",
          "shop",
          "hospital"
        ],
        "c": 1
      },
      {
        "q": "“oyoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "eye",
          "head",
          "hand",
          "foot"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “oyoq” ma’nosini bildiradi?",
        "a": [
          "trousers",
          "shoes",
          "dress",
          "foot"
        ],
        "c": 3
      },
      {
        "q": "“foot” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "holiday",
          "oyoq",
          "lesson",
          "library"
        ],
        "c": 1
      },
      {
        "q": "“oyoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "music",
          "hospital",
          "football",
          "foot"
        ],
        "c": 3
      },
      {
        "q": "“qo‘l” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "hand",
          "eye",
          "ear",
          "head"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “qo‘l” ma’nosini bildiradi?",
        "a": [
          "trousers",
          "breakfast",
          "hand",
          "shoes"
        ],
        "c": 2
      },
      {
        "q": "“hand” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "library",
          "holiday",
          "computer",
          "qo‘l"
        ],
        "c": 3
      },
      {
        "q": "“qo‘l” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "football",
          "picture",
          "music",
          "hand"
        ],
        "c": 3
      },
      {
        "q": "“bosh” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "head",
          "ear",
          "nose",
          "eye"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “bosh” ma’nosini bildiradi?",
        "a": [
          "shoes",
          "lunch",
          "head",
          "breakfast"
        ],
        "c": 2
      },
      {
        "q": "“head” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "bosh",
          "computer",
          "library",
          "train"
        ],
        "c": 0
      },
      {
        "q": "“bosh” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "music",
          "picture",
          "time",
          "head"
        ],
        "c": 3
      },
      {
        "q": "“ko‘z” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "eye",
          "heart",
          "ear",
          "nose"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “ko‘z” ma’nosini bildiradi?",
        "a": [
          "breakfast",
          "eye",
          "lunch",
          "dinner"
        ],
        "c": 1
      },
      {
        "q": "“eye” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "computer",
          "train",
          "doctor",
          "ko‘z"
        ],
        "c": 3
      },
      {
        "q": "“ko‘z” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "picture",
          "eye",
          "clock",
          "time"
        ],
        "c": 1
      },
      {
        "q": "“quloq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "ear",
          "nose",
          "heart",
          "clothes"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “quloq” ma’nosini bildiradi?",
        "a": [
          "ear",
          "lunch",
          "dinner",
          "game"
        ],
        "c": 0
      },
      {
        "q": "“ear” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "quloq",
          "doctor",
          "train",
          "shop"
        ],
        "c": 0
      },
      {
        "q": "“quloq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "clock",
          "time",
          "ear",
          "question"
        ],
        "c": 2
      },
      {
        "q": "“burun” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "heart",
          "nose",
          "clothes",
          "dress"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “burun” ma’nosini bildiradi?",
        "a": [
          "lesson",
          "dinner",
          "game",
          "nose"
        ],
        "c": 3
      },
      {
        "q": "“nose” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "doctor",
          "shop",
          "burun",
          "hospital"
        ],
        "c": 2
      },
      {
        "q": "“burun” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "clock",
          "nose",
          "question",
          "answer"
        ],
        "c": 1
      },
      {
        "q": "“yurak” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "trousers",
          "clothes",
          "heart",
          "dress"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “yurak” ma’nosini bildiradi?",
        "a": [
          "holiday",
          "lesson",
          "game",
          "heart"
        ],
        "c": 3
      },
      {
        "q": "“heart” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "shop",
          "football",
          "hospital",
          "yurak"
        ],
        "c": 3
      },
      {
        "q": "“yurak” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "question",
          "language",
          "heart",
          "answer"
        ],
        "c": 2
      },
      {
        "q": "“kiyim” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "shoes",
          "clothes",
          "dress",
          "trousers"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “kiyim” ma’nosini bildiradi?",
        "a": [
          "library",
          "holiday",
          "clothes",
          "lesson"
        ],
        "c": 2
      },
      {
        "q": "“clothes” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "football",
          "kiyim",
          "hospital",
          "music"
        ],
        "c": 1
      },
      {
        "q": "“kiyim” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "country",
          "language",
          "answer",
          "clothes"
        ],
        "c": 3
      },
      {
        "q": "“ko‘ylak” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "dress",
          "shoes",
          "breakfast",
          "trousers"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “ko‘ylak” ma’nosini bildiradi?",
        "a": [
          "computer",
          "holiday",
          "library",
          "dress"
        ],
        "c": 3
      },
      {
        "q": "“dress” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "ko‘ylak",
          "football",
          "music",
          "picture"
        ],
        "c": 0
      },
      {
        "q": "“ko‘ylak” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "country",
          "Uzbekistan",
          "dress",
          "language"
        ],
        "c": 2
      },
      {
        "q": "“shim” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "shoes",
          "trousers",
          "lunch",
          "breakfast"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “shim” ma’nosini bildiradi?",
        "a": [
          "library",
          "train",
          "trousers",
          "computer"
        ],
        "c": 2
      },
      {
        "q": "“trousers” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "shim",
          "time",
          "music",
          "picture"
        ],
        "c": 0
      },
      {
        "q": "“shim” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "trousers",
          "country",
          "Uzbekistan",
          "Tashkent"
        ],
        "c": 0
      },
      {
        "q": "“oyoq kiyim” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "dinner",
          "lunch",
          "breakfast",
          "shoes"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “oyoq kiyim” ma’nosini bildiradi?",
        "a": [
          "train",
          "computer",
          "shoes",
          "doctor"
        ],
        "c": 2
      },
      {
        "q": "“shoes” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "clock",
          "oyoq kiyim",
          "picture",
          "time"
        ],
        "c": 1
      },
      {
        "q": "“oyoq kiyim” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "Tashkent",
          "Uzbekistan",
          "Monday",
          "shoes"
        ],
        "c": 3
      },
      {
        "q": "“nonushta” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "lunch",
          "breakfast",
          "dinner",
          "game"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “nonushta” ma’nosini bildiradi?",
        "a": [
          "shop",
          "breakfast",
          "doctor",
          "train"
        ],
        "c": 1
      },
      {
        "q": "“breakfast” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "question",
          "nonushta",
          "time",
          "clock"
        ],
        "c": 1
      },
      {
        "q": "“nonushta” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "Monday",
          "Tuesday",
          "breakfast",
          "Tashkent"
        ],
        "c": 2
      },
      {
        "q": "“tushlik” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "game",
          "lunch",
          "lesson",
          "dinner"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “tushlik” ma’nosini bildiradi?",
        "a": [
          "hospital",
          "lunch",
          "shop",
          "doctor"
        ],
        "c": 1
      },
      {
        "q": "“lunch” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "answer",
          "tushlik",
          "question",
          "clock"
        ],
        "c": 1
      },
      {
        "q": "“tushlik” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "lunch"
        ],
        "c": 3
      },
      {
        "q": "“kechki ovqat” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "lesson",
          "game",
          "dinner",
          "holiday"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “kechki ovqat” ma’nosini bildiradi?",
        "a": [
          "dinner",
          "hospital",
          "shop",
          "football"
        ],
        "c": 0
      },
      {
        "q": "“dinner” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "kechki ovqat",
          "question",
          "language",
          "answer"
        ],
        "c": 0
      },
      {
        "q": "“kechki ovqat” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "Thursday",
          "Wednesday",
          "dinner",
          "Tuesday"
        ],
        "c": 2
      },
      {
        "q": "“o‘yin” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "library",
          "holiday",
          "game",
          "lesson"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “o‘yin” ma’nosini bildiradi?",
        "a": [
          "music",
          "hospital",
          "football",
          "game"
        ],
        "c": 3
      },
      {
        "q": "“game” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "o‘yin",
          "answer",
          "country",
          "language"
        ],
        "c": 0
      },
      {
        "q": "“o‘yin” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "game",
          "Wednesday",
          "Friday",
          "Thursday"
        ],
        "c": 0
      },
      {
        "q": "“dars” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "library",
          "lesson",
          "holiday",
          "computer"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “dars” ma’nosini bildiradi?",
        "a": [
          "lesson",
          "football",
          "music",
          "picture"
        ],
        "c": 0
      },
      {
        "q": "“lesson” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "language",
          "dars",
          "Uzbekistan",
          "country"
        ],
        "c": 1
      },
      {
        "q": "“dars” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "Friday",
          "Saturday",
          "Thursday",
          "lesson"
        ],
        "c": 3
      },
      {
        "q": "“ta’til” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "library",
          "holiday",
          "train",
          "computer"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “ta’til” ma’nosini bildiradi?",
        "a": [
          "music",
          "holiday",
          "picture",
          "time"
        ],
        "c": 1
      },
      {
        "q": "“holiday” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "Uzbekistan",
          "ta’til",
          "Tashkent",
          "country"
        ],
        "c": 1
      },
      {
        "q": "“ta’til” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "Saturday",
          "holiday",
          "Friday",
          "Sunday"
        ],
        "c": 1
      },
      {
        "q": "“kutubxona” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "train",
          "computer",
          "library",
          "doctor"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “kutubxona” ma’nosini bildiradi?",
        "a": [
          "time",
          "clock",
          "library",
          "picture"
        ],
        "c": 2
      },
      {
        "q": "“library” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "Uzbekistan",
          "Tashkent",
          "Monday",
          "kutubxona"
        ],
        "c": 3
      },
      {
        "q": "“kutubxona” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "library",
          "Saturday",
          "spring",
          "Sunday"
        ],
        "c": 0
      },
      {
        "q": "“kompyuter” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "train",
          "computer",
          "doctor",
          "shop"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “kompyuter” ma’nosini bildiradi?",
        "a": [
          "computer",
          "time",
          "question",
          "clock"
        ],
        "c": 0
      },
      {
        "q": "“computer” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "kompyuter",
          "Monday",
          "Tuesday",
          "Tashkent"
        ],
        "c": 0
      },
      {
        "q": "“kompyuter” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "computer",
          "Sunday",
          "summer",
          "spring"
        ],
        "c": 0
      }
    ]
  },
  "8": {
    "Rus tili": [
      {
        "q": "“rahmat” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "спасибо",
          "да",
          "нет",
          "пожалуйста"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “rahmat” ma’nosini bildiradi?",
        "a": [
          "класс",
          "спасибо",
          "школа",
          "сумка"
        ],
        "c": 1
      },
      {
        "q": "“спасибо” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "мама",
          "старший брат",
          "rahmat",
          "папа"
        ],
        "c": 2
      },
      {
        "q": "“rahmat” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "окно",
          "комната",
          "дверь",
          "спасибо"
        ],
        "c": 3
      },
      {
        "q": "“iltimos” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "пожалуйста",
          "да",
          "книга",
          "нет"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “iltimos” ma’nosini bildiradi?",
        "a": [
          "учитель",
          "класс",
          "школа",
          "пожалуйста"
        ],
        "c": 3
      },
      {
        "q": "“пожалуйста” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "старшая сестра",
          "папа",
          "iltimos",
          "старший брат"
        ],
        "c": 2
      },
      {
        "q": "“iltimos” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "пожалуйста",
          "окно",
          "стол",
          "дверь"
        ],
        "c": 0
      },
      {
        "q": "“ha” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "книга",
          "тетрадь",
          "да",
          "нет"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “ha” ma’nosini bildiradi?",
        "a": [
          "класс",
          "ученик",
          "да",
          "учитель"
        ],
        "c": 2
      },
      {
        "q": "“да” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "ha",
          "младший брат",
          "старший брат",
          "старшая сестра"
        ],
        "c": 0
      },
      {
        "q": "“ha” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "стул",
          "стол",
          "да",
          "окно"
        ],
        "c": 2
      },
      {
        "q": "“yo‘q” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "тетрадь",
          "книга",
          "карандаш",
          "нет"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “yo‘q” ma’nosini bildiradi?",
        "a": [
          "друг",
          "нет",
          "ученик",
          "учитель"
        ],
        "c": 1
      },
      {
        "q": "“нет” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "yo‘q",
          "старшая сестра",
          "младший брат",
          "младшая сестра"
        ],
        "c": 0
      },
      {
        "q": "“yo‘q” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "стул",
          "кровать",
          "нет",
          "стол"
        ],
        "c": 2
      },
      {
        "q": "“kitob” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "ручка",
          "тетрадь",
          "книга",
          "карандаш"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “kitob” ma’nosini bildiradi?",
        "a": [
          "книга",
          "ученик",
          "друг",
          "семья"
        ],
        "c": 0
      },
      {
        "q": "“книга” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "младшая сестра",
          "дом",
          "младший брат",
          "kitob"
        ],
        "c": 3
      },
      {
        "q": "“kitob” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "книга",
          "вода",
          "кровать",
          "стул"
        ],
        "c": 0
      },
      {
        "q": "“daftar” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "тетрадь",
          "сумка",
          "ручка",
          "карандаш"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “daftar” ma’nosini bildiradi?",
        "a": [
          "тетрадь",
          "семья",
          "друг",
          "мама"
        ],
        "c": 0
      },
      {
        "q": "“тетрадь” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "младшая сестра",
          "дом",
          "комната",
          "daftar"
        ],
        "c": 3
      },
      {
        "q": "“daftar” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "хлеб",
          "кровать",
          "вода",
          "тетрадь"
        ],
        "c": 3
      },
      {
        "q": "“qalam” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "ручка",
          "сумка",
          "карандаш",
          "школа"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “qalam” ma’nosini bildiradi?",
        "a": [
          "папа",
          "семья",
          "карандаш",
          "мама"
        ],
        "c": 2
      },
      {
        "q": "“карандаш” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "дверь",
          "qalam",
          "дом",
          "комната"
        ],
        "c": 1
      },
      {
        "q": "“qalam” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "молоко",
          "хлеб",
          "карандаш",
          "вода"
        ],
        "c": 2
      },
      {
        "q": "“ruchka” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "ручка",
          "школа",
          "сумка",
          "класс"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “ruchka” ma’nosini bildiradi?",
        "a": [
          "старший брат",
          "папа",
          "ручка",
          "мама"
        ],
        "c": 2
      },
      {
        "q": "“ручка” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "дверь",
          "комната",
          "окно",
          "ruchka"
        ],
        "c": 3
      },
      {
        "q": "“ruchka” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "молоко",
          "ручка",
          "хлеб",
          "яблоко"
        ],
        "c": 1
      },
      {
        "q": "“sumka” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "сумка",
          "класс",
          "учитель",
          "школа"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “sumka” ma’nosini bildiradi?",
        "a": [
          "старшая сестра",
          "сумка",
          "старший брат",
          "папа"
        ],
        "c": 1
      },
      {
        "q": "“сумка” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "дверь",
          "окно",
          "sumka",
          "стол"
        ],
        "c": 2
      },
      {
        "q": "“sumka” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "банан",
          "яблоко",
          "молоко",
          "сумка"
        ],
        "c": 3
      },
      {
        "q": "“maktab” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "учитель",
          "школа",
          "класс",
          "ученик"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “maktab” ma’nosini bildiradi?",
        "a": [
          "младший брат",
          "старшая сестра",
          "старший брат",
          "школа"
        ],
        "c": 3
      },
      {
        "q": "“школа” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "стул",
          "стол",
          "maktab",
          "окно"
        ],
        "c": 2
      },
      {
        "q": "“maktab” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "яблоко",
          "банан",
          "виноград",
          "школа"
        ],
        "c": 3
      },
      {
        "q": "“sinf” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "учитель",
          "класс",
          "друг",
          "ученик"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “sinf” ma’nosini bildiradi?",
        "a": [
          "младший брат",
          "младшая сестра",
          "класс",
          "старшая сестра"
        ],
        "c": 2
      },
      {
        "q": "“класс” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "кровать",
          "sinf",
          "стол",
          "стул"
        ],
        "c": 1
      },
      {
        "q": "“sinf” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "класс",
          "банан",
          "морковь",
          "виноград"
        ],
        "c": 0
      },
      {
        "q": "“o‘qituvchi” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "друг",
          "ученик",
          "семья",
          "учитель"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “o‘qituvchi” ma’nosini bildiradi?",
        "a": [
          "учитель",
          "младший брат",
          "младшая сестра",
          "дом"
        ],
        "c": 0
      },
      {
        "q": "“учитель” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "вода",
          "кровать",
          "стул",
          "o‘qituvchi"
        ],
        "c": 3
      },
      {
        "q": "“o‘qituvchi” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "учитель",
          "морковь",
          "картофель",
          "виноград"
        ],
        "c": 0
      },
      {
        "q": "“o‘quvchi” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "мама",
          "друг",
          "ученик",
          "семья"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “o‘quvchi” ma’nosini bildiradi?",
        "a": [
          "ученик",
          "младшая сестра",
          "дом",
          "комната"
        ],
        "c": 0
      },
      {
        "q": "“ученик” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "хлеб",
          "вода",
          "o‘quvchi",
          "кровать"
        ],
        "c": 2
      },
      {
        "q": "“o‘quvchi” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "морковь",
          "плов",
          "ученик",
          "картофель"
        ],
        "c": 2
      },
      {
        "q": "“do‘st” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "семья",
          "папа",
          "друг",
          "мама"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “do‘st” ma’nosini bildiradi?",
        "a": [
          "друг",
          "дом",
          "дверь",
          "комната"
        ],
        "c": 0
      },
      {
        "q": "“друг” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "do‘st",
          "хлеб",
          "вода",
          "молоко"
        ],
        "c": 0
      },
      {
        "q": "“do‘st” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "друг",
          "картофель",
          "чай",
          "плов"
        ],
        "c": 0
      },
      {
        "q": "“oila” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "мама",
          "папа",
          "семья",
          "старший брат"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “oila” ma’nosini bildiradi?",
        "a": [
          "комната",
          "дверь",
          "окно",
          "семья"
        ],
        "c": 3
      },
      {
        "q": "“семья” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "яблоко",
          "молоко",
          "хлеб",
          "oila"
        ],
        "c": 3
      },
      {
        "q": "“oila” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "семья",
          "сок",
          "плов",
          "чай"
        ],
        "c": 0
      },
      {
        "q": "“ona” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "старшая сестра",
          "папа",
          "мама",
          "старший брат"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “ona” ma’nosini bildiradi?",
        "a": [
          "дверь",
          "стол",
          "мама",
          "окно"
        ],
        "c": 2
      },
      {
        "q": "“мама” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "банан",
          "ona",
          "яблоко",
          "молоко"
        ],
        "c": 1
      },
      {
        "q": "“ona” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "чай",
          "сок",
          "день",
          "мама"
        ],
        "c": 3
      },
      {
        "q": "“ota” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "младший брат",
          "старшая сестра",
          "папа",
          "старший брат"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “ota” ma’nosini bildiradi?",
        "a": [
          "окно",
          "стол",
          "папа",
          "стул"
        ],
        "c": 2
      },
      {
        "q": "“папа” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "ota",
          "яблоко",
          "банан",
          "виноград"
        ],
        "c": 0
      },
      {
        "q": "“ota” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "день",
          "ночь",
          "сок",
          "папа"
        ],
        "c": 3
      },
      {
        "q": "“aka” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "старшая сестра",
          "младший брат",
          "младшая сестра",
          "старший брат"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “aka” ma’nosini bildiradi?",
        "a": [
          "стол",
          "старший брат",
          "кровать",
          "стул"
        ],
        "c": 1
      },
      {
        "q": "“старший брат” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "виноград",
          "банан",
          "aka",
          "морковь"
        ],
        "c": 2
      },
      {
        "q": "“aka” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "день",
          "старший брат",
          "утро",
          "ночь"
        ],
        "c": 1
      },
      {
        "q": "“opa” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "младшая сестра",
          "старшая сестра",
          "дом",
          "младший брат"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “opa” ma’nosini bildiradi?",
        "a": [
          "кровать",
          "вода",
          "стул",
          "старшая сестра"
        ],
        "c": 3
      },
      {
        "q": "“старшая сестра” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "картофель",
          "opa",
          "морковь",
          "виноград"
        ],
        "c": 1
      },
      {
        "q": "“opa” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "ночь",
          "утро",
          "вечер",
          "старшая сестра"
        ],
        "c": 3
      },
      {
        "q": "“uka” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "младшая сестра",
          "комната",
          "младший брат",
          "дом"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “uka” ma’nosini bildiradi?",
        "a": [
          "вода",
          "хлеб",
          "кровать",
          "младший брат"
        ],
        "c": 3
      },
      {
        "q": "“младший брат” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "uka",
          "морковь",
          "картофель",
          "плов"
        ],
        "c": 0
      },
      {
        "q": "“uka” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "вечер",
          "младший брат",
          "утро",
          "сегодня"
        ],
        "c": 1
      },
      {
        "q": "“singil” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "дом",
          "младшая сестра",
          "комната",
          "дверь"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “singil” ma’nosini bildiradi?",
        "a": [
          "вода",
          "младшая сестра",
          "хлеб",
          "молоко"
        ],
        "c": 1
      },
      {
        "q": "“младшая сестра” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "чай",
          "плов",
          "картофель",
          "singil"
        ],
        "c": 3
      },
      {
        "q": "“singil” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "завтра",
          "сегодня",
          "вечер",
          "младшая сестра"
        ],
        "c": 3
      },
      {
        "q": "“uy” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "дверь",
          "дом",
          "комната",
          "окно"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “uy” ma’nosini bildiradi?",
        "a": [
          "яблоко",
          "хлеб",
          "молоко",
          "дом"
        ],
        "c": 3
      },
      {
        "q": "“дом” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "сок",
          "чай",
          "uy",
          "плов"
        ],
        "c": 2
      },
      {
        "q": "“uy” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "вчера",
          "завтра",
          "дом",
          "сегодня"
        ],
        "c": 2
      },
      {
        "q": "“xona” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "стол",
          "дверь",
          "комната",
          "окно"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “xona” ma’nosini bildiradi?",
        "a": [
          "молоко",
          "банан",
          "яблоко",
          "комната"
        ],
        "c": 3
      },
      {
        "q": "“комната” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "чай",
          "день",
          "xona",
          "сок"
        ],
        "c": 2
      },
      {
        "q": "“xona” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "завтра",
          "комната",
          "вчера",
          "один"
        ],
        "c": 1
      },
      {
        "q": "“eshik” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "стул",
          "дверь",
          "стол",
          "окно"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “eshik” ma’nosini bildiradi?",
        "a": [
          "яблоко",
          "виноград",
          "банан",
          "дверь"
        ],
        "c": 3
      },
      {
        "q": "“дверь” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "eshik",
          "день",
          "ночь",
          "сок"
        ],
        "c": 0
      },
      {
        "q": "“eshik” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "один",
          "вчера",
          "дверь",
          "два"
        ],
        "c": 2
      },
      {
        "q": "“deraza” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "стол",
          "окно",
          "стул",
          "кровать"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “deraza” ma’nosini bildiradi?",
        "a": [
          "окно",
          "виноград",
          "морковь",
          "банан"
        ],
        "c": 0
      },
      {
        "q": "“окно” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "deraza",
          "ночь",
          "день",
          "утро"
        ],
        "c": 0
      },
      {
        "q": "“deraza” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "три",
          "окно",
          "один",
          "два"
        ],
        "c": 1
      },
      {
        "q": "“stol” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "кровать",
          "стол",
          "вода",
          "стул"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “stol” ma’nosini bildiradi?",
        "a": [
          "морковь",
          "стол",
          "виноград",
          "картофель"
        ],
        "c": 1
      },
      {
        "q": "“стол” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "утро",
          "ночь",
          "вечер",
          "stol"
        ],
        "c": 3
      },
      {
        "q": "“stol” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "стол",
          "три",
          "два",
          "четыре"
        ],
        "c": 0
      },
      {
        "q": "“stul” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "хлеб",
          "кровать",
          "вода",
          "стул"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “stul” ma’nosini bildiradi?",
        "a": [
          "стул",
          "плов",
          "морковь",
          "картофель"
        ],
        "c": 0
      },
      {
        "q": "“стул” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "сегодня",
          "утро",
          "вечер",
          "stul"
        ],
        "c": 3
      },
      {
        "q": "“stul” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "четыре",
          "три",
          "спасибо",
          "стул"
        ],
        "c": 3
      },
      {
        "q": "“karavot” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "хлеб",
          "кровать",
          "молоко",
          "вода"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “karavot” ma’nosini bildiradi?",
        "a": [
          "чай",
          "картофель",
          "плов",
          "кровать"
        ],
        "c": 3
      },
      {
        "q": "“кровать” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "karavot",
          "завтра",
          "сегодня",
          "вечер"
        ],
        "c": 0
      },
      {
        "q": "“karavot” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "кровать",
          "спасибо",
          "пожалуйста",
          "четыре"
        ],
        "c": 0
      },
      {
        "q": "“suv” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "молоко",
          "вода",
          "яблоко",
          "хлеб"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “suv” ma’nosini bildiradi?",
        "a": [
          "вода",
          "сок",
          "чай",
          "плов"
        ],
        "c": 0
      },
      {
        "q": "“вода” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "suv",
          "завтра",
          "сегодня",
          "вчера"
        ],
        "c": 0
      },
      {
        "q": "“suv” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "да",
          "спасибо",
          "вода",
          "пожалуйста"
        ],
        "c": 2
      },
      {
        "q": "“non” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "банан",
          "хлеб",
          "молоко",
          "яблоко"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “non” ma’nosini bildiradi?",
        "a": [
          "хлеб",
          "сок",
          "день",
          "чай"
        ],
        "c": 0
      },
      {
        "q": "“хлеб” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "non",
          "один",
          "вчера",
          "завтра"
        ],
        "c": 0
      },
      {
        "q": "“non” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "пожалуйста",
          "да",
          "хлеб",
          "нет"
        ],
        "c": 2
      },
      {
        "q": "“sut” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "молоко",
          "виноград",
          "яблоко",
          "банан"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “sut” ma’nosini bildiradi?",
        "a": [
          "ночь",
          "сок",
          "день",
          "молоко"
        ],
        "c": 3
      },
      {
        "q": "“молоко” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "один",
          "вчера",
          "sut",
          "два"
        ],
        "c": 2
      },
      {
        "q": "“sut” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "нет",
          "книга",
          "молоко",
          "да"
        ],
        "c": 2
      },
      {
        "q": "“olma” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "банан",
          "яблоко",
          "морковь",
          "виноград"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “olma” ma’nosini bildiradi?",
        "a": [
          "ночь",
          "яблоко",
          "день",
          "утро"
        ],
        "c": 1
      },
      {
        "q": "“яблоко” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "два",
          "три",
          "olma",
          "один"
        ],
        "c": 2
      },
      {
        "q": "“olma” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "нет",
          "тетрадь",
          "яблоко",
          "книга"
        ],
        "c": 2
      },
      {
        "q": "“banan” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "виноград",
          "картофель",
          "морковь",
          "банан"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “banan” ma’nosini bildiradi?",
        "a": [
          "утро",
          "вечер",
          "банан",
          "ночь"
        ],
        "c": 2
      },
      {
        "q": "“банан” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "banan",
          "два",
          "три",
          "четыре"
        ],
        "c": 0
      },
      {
        "q": "“banan” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "тетрадь",
          "банан",
          "книга",
          "карандаш"
        ],
        "c": 1
      },
      {
        "q": "“uzum” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "плов",
          "морковь",
          "виноград",
          "картофель"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “uzum” ma’nosini bildiradi?",
        "a": [
          "виноград",
          "вечер",
          "сегодня",
          "утро"
        ],
        "c": 0
      },
      {
        "q": "“виноград” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "спасибо",
          "uzum",
          "четыре",
          "три"
        ],
        "c": 1
      },
      {
        "q": "“uzum” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "тетрадь",
          "виноград",
          "ручка",
          "карандаш"
        ],
        "c": 1
      },
      {
        "q": "“sabzi” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "морковь",
          "чай",
          "плов",
          "картофель"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “sabzi” ma’nosini bildiradi?",
        "a": [
          "завтра",
          "вечер",
          "сегодня",
          "морковь"
        ],
        "c": 3
      },
      {
        "q": "“морковь” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "четыре",
          "спасибо",
          "пожалуйста",
          "sabzi"
        ],
        "c": 3
      },
      {
        "q": "“sabzi” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "сумка",
          "карандаш",
          "морковь",
          "ручка"
        ],
        "c": 2
      },
      {
        "q": "“kartoshka” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "чай",
          "сок",
          "плов",
          "картофель"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “kartoshka” ma’nosini bildiradi?",
        "a": [
          "вчера",
          "завтра",
          "картофель",
          "сегодня"
        ],
        "c": 2
      },
      {
        "q": "“картофель” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "kartoshka",
          "спасибо",
          "пожалуйста",
          "да"
        ],
        "c": 0
      },
      {
        "q": "“kartoshka” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "сумка",
          "картофель",
          "школа",
          "ручка"
        ],
        "c": 1
      },
      {
        "q": "“osh” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "день",
          "плов",
          "чай",
          "сок"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “osh” ma’nosini bildiradi?",
        "a": [
          "один",
          "плов",
          "вчера",
          "завтра"
        ],
        "c": 1
      },
      {
        "q": "“плов” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "да",
          "нет",
          "osh",
          "пожалуйста"
        ],
        "c": 2
      },
      {
        "q": "“osh” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "школа",
          "сумка",
          "плов",
          "класс"
        ],
        "c": 2
      },
      {
        "q": "“choy” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "сок",
          "день",
          "чай",
          "ночь"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “choy” ma’nosini bildiradi?",
        "a": [
          "вчера",
          "один",
          "чай",
          "два"
        ],
        "c": 2
      },
      {
        "q": "“чай” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "да",
          "нет",
          "книга",
          "choy"
        ],
        "c": 3
      },
      {
        "q": "“choy” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "класс",
          "школа",
          "учитель",
          "чай"
        ],
        "c": 3
      },
      {
        "q": "“sharbat” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "сок",
          "утро",
          "ночь",
          "день"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “sharbat” ma’nosini bildiradi?",
        "a": [
          "три",
          "сок",
          "два",
          "один"
        ],
        "c": 1
      },
      {
        "q": "“сок” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "sharbat",
          "книга",
          "нет",
          "тетрадь"
        ],
        "c": 0
      },
      {
        "q": "“sharbat” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "сок",
          "класс",
          "ученик",
          "учитель"
        ],
        "c": 0
      },
      {
        "q": "“kun” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "вечер",
          "день",
          "утро",
          "ночь"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “kun” ma’nosini bildiradi?",
        "a": [
          "день",
          "три",
          "два",
          "четыре"
        ],
        "c": 0
      },
      {
        "q": "“день” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "тетрадь",
          "книга",
          "kun",
          "карандаш"
        ],
        "c": 2
      },
      {
        "q": "“kun” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "ученик",
          "учитель",
          "друг",
          "день"
        ],
        "c": 3
      },
      {
        "q": "“tun” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "ночь",
          "вечер",
          "сегодня",
          "утро"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “tun” ma’nosini bildiradi?",
        "a": [
          "три",
          "спасибо",
          "ночь",
          "четыре"
        ],
        "c": 2
      },
      {
        "q": "“ночь” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "карандаш",
          "tun",
          "тетрадь",
          "ручка"
        ],
        "c": 1
      },
      {
        "q": "“tun” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "друг",
          "ученик",
          "семья",
          "ночь"
        ],
        "c": 3
      },
      {
        "q": "“ertalab” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "сегодня",
          "завтра",
          "утро",
          "вечер"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “ertalab” ma’nosini bildiradi?",
        "a": [
          "пожалуйста",
          "утро",
          "четыре",
          "спасибо"
        ],
        "c": 1
      },
      {
        "q": "“утро” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "ручка",
          "ertalab",
          "сумка",
          "карандаш"
        ],
        "c": 1
      },
      {
        "q": "“ertalab” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "мама",
          "семья",
          "утро",
          "друг"
        ],
        "c": 2
      },
      {
        "q": "“kechqurun” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "вчера",
          "сегодня",
          "вечер",
          "завтра"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “kechqurun” ma’nosini bildiradi?",
        "a": [
          "вечер",
          "пожалуйста",
          "да",
          "спасибо"
        ],
        "c": 0
      },
      {
        "q": "“вечер” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "ручка",
          "сумка",
          "школа",
          "kechqurun"
        ],
        "c": 3
      },
      {
        "q": "“kechqurun” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "семья",
          "вечер",
          "мама",
          "папа"
        ],
        "c": 1
      },
      {
        "q": "“bugun” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "завтра",
          "сегодня",
          "вчера",
          "один"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “bugun” ma’nosini bildiradi?",
        "a": [
          "нет",
          "сегодня",
          "да",
          "пожалуйста"
        ],
        "c": 1
      },
      {
        "q": "“сегодня” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "сумка",
          "школа",
          "bugun",
          "класс"
        ],
        "c": 2
      },
      {
        "q": "“bugun” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "мама",
          "папа",
          "сегодня",
          "старший брат"
        ],
        "c": 2
      },
      {
        "q": "“ertaga” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "два",
          "один",
          "вчера",
          "завтра"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “ertaga” ma’nosini bildiradi?",
        "a": [
          "нет",
          "да",
          "книга",
          "завтра"
        ],
        "c": 3
      },
      {
        "q": "“завтра” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "школа",
          "ertaga",
          "учитель",
          "класс"
        ],
        "c": 1
      },
      {
        "q": "“ertaga” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "старший брат",
          "старшая сестра",
          "папа",
          "завтра"
        ],
        "c": 3
      },
      {
        "q": "“kecha” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "один",
          "три",
          "вчера",
          "два"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “kecha” ma’nosini bildiradi?",
        "a": [
          "тетрадь",
          "нет",
          "вчера",
          "книга"
        ],
        "c": 2
      },
      {
        "q": "“вчера” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "kecha",
          "класс",
          "учитель",
          "ученик"
        ],
        "c": 0
      },
      {
        "q": "“kecha” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "старшая сестра",
          "младший брат",
          "вчера",
          "старший брат"
        ],
        "c": 2
      },
      {
        "q": "“bir” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "один",
          "два",
          "четыре",
          "три"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “bir” ma’nosini bildiradi?",
        "a": [
          "тетрадь",
          "карандаш",
          "книга",
          "один"
        ],
        "c": 3
      },
      {
        "q": "“один” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "друг",
          "учитель",
          "bir",
          "ученик"
        ],
        "c": 2
      },
      {
        "q": "“bir” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "старшая сестра",
          "один",
          "младшая сестра",
          "младший брат"
        ],
        "c": 1
      },
      {
        "q": "“ikki” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "два",
          "четыре",
          "три",
          "спасибо"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “ikki” ma’nosini bildiradi?",
        "a": [
          "ручка",
          "карандаш",
          "тетрадь",
          "два"
        ],
        "c": 3
      },
      {
        "q": "“два” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "друг",
          "ученик",
          "семья",
          "ikki"
        ],
        "c": 3
      },
      {
        "q": "“ikki” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "два",
          "младший брат",
          "дом",
          "младшая сестра"
        ],
        "c": 0
      },
      {
        "q": "“uch” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "три",
          "спасибо",
          "четыре",
          "пожалуйста"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “uch” ma’nosini bildiradi?",
        "a": [
          "сумка",
          "карандаш",
          "три",
          "ручка"
        ],
        "c": 2
      },
      {
        "q": "“три” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "друг",
          "мама",
          "uch",
          "семья"
        ],
        "c": 2
      },
      {
        "q": "“uch” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "дом",
          "три",
          "комната",
          "младшая сестра"
        ],
        "c": 1
      },
      {
        "q": "“to‘rt” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "пожалуйста",
          "четыре",
          "да",
          "спасибо"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “to‘rt” ma’nosini bildiradi?",
        "a": [
          "четыре",
          "ручка",
          "сумка",
          "школа"
        ],
        "c": 0
      },
      {
        "q": "“четыре” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to‘rt",
          "папа",
          "мама",
          "семья"
        ],
        "c": 0
      },
      {
        "q": "“to‘rt” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "дверь",
          "четыре",
          "комната",
          "дом"
        ],
        "c": 1
      }
    ],
    "Ingliz tili": [
      {
        "q": "“rahmat” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "yes",
          "thank you",
          "please",
          "no"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “rahmat” ma’nosini bildiradi?",
        "a": [
          "school",
          "bag",
          "classroom",
          "thank you"
        ],
        "c": 3
      },
      {
        "q": "“thank you” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "mother",
          "rahmat",
          "father",
          "older brother"
        ],
        "c": 1
      },
      {
        "q": "“rahmat” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "thank you",
          "window",
          "door",
          "room"
        ],
        "c": 0
      },
      {
        "q": "“iltimos” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "no",
          "book",
          "yes",
          "please"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “iltimos” ma’nosini bildiradi?",
        "a": [
          "school",
          "teacher",
          "please",
          "classroom"
        ],
        "c": 2
      },
      {
        "q": "“please” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "iltimos",
          "older brother",
          "father",
          "older sister"
        ],
        "c": 0
      },
      {
        "q": "“iltimos” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "door",
          "please",
          "window",
          "table"
        ],
        "c": 1
      },
      {
        "q": "“ha” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "yes",
          "notebook",
          "no",
          "book"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “ha” ma’nosini bildiradi?",
        "a": [
          "yes",
          "teacher",
          "student",
          "classroom"
        ],
        "c": 0
      },
      {
        "q": "“yes” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "younger brother",
          "older brother",
          "ha",
          "older sister"
        ],
        "c": 2
      },
      {
        "q": "“ha” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "yes",
          "table",
          "chair",
          "window"
        ],
        "c": 0
      },
      {
        "q": "“yo‘q” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "pencil",
          "notebook",
          "book",
          "no"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “yo‘q” ma’nosini bildiradi?",
        "a": [
          "teacher",
          "friend",
          "no",
          "student"
        ],
        "c": 2
      },
      {
        "q": "“no” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "younger brother",
          "yo‘q",
          "younger sister",
          "older sister"
        ],
        "c": 1
      },
      {
        "q": "“yo‘q” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "no",
          "table",
          "bed",
          "chair"
        ],
        "c": 0
      },
      {
        "q": "“kitob” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "book",
          "notebook",
          "pen",
          "pencil"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “kitob” ma’nosini bildiradi?",
        "a": [
          "student",
          "book",
          "friend",
          "family"
        ],
        "c": 1
      },
      {
        "q": "“book” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "house",
          "younger brother",
          "younger sister",
          "kitob"
        ],
        "c": 3
      },
      {
        "q": "“kitob” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "water",
          "chair",
          "bed",
          "book"
        ],
        "c": 3
      },
      {
        "q": "“daftar” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "bag",
          "notebook",
          "pen",
          "pencil"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “daftar” ma’nosini bildiradi?",
        "a": [
          "mother",
          "family",
          "friend",
          "notebook"
        ],
        "c": 3
      },
      {
        "q": "“notebook” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "younger sister",
          "room",
          "daftar",
          "house"
        ],
        "c": 2
      },
      {
        "q": "“daftar” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "water",
          "bed",
          "notebook",
          "bread"
        ],
        "c": 2
      },
      {
        "q": "“qalam” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "school",
          "pencil",
          "bag",
          "pen"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “qalam” ma’nosini bildiradi?",
        "a": [
          "pencil",
          "mother",
          "family",
          "father"
        ],
        "c": 0
      },
      {
        "q": "“pencil” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "door",
          "house",
          "qalam",
          "room"
        ],
        "c": 2
      },
      {
        "q": "“qalam” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "water",
          "milk",
          "bread",
          "pencil"
        ],
        "c": 3
      },
      {
        "q": "“ruchka” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "bag",
          "classroom",
          "pen",
          "school"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “ruchka” ma’nosini bildiradi?",
        "a": [
          "father",
          "mother",
          "older brother",
          "pen"
        ],
        "c": 3
      },
      {
        "q": "“pen” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "door",
          "ruchka",
          "room",
          "window"
        ],
        "c": 1
      },
      {
        "q": "“ruchka” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "apple",
          "pen",
          "milk",
          "bread"
        ],
        "c": 1
      },
      {
        "q": "“sumka” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "bag",
          "school",
          "classroom",
          "teacher"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “sumka” ma’nosini bildiradi?",
        "a": [
          "bag",
          "older brother",
          "father",
          "older sister"
        ],
        "c": 0
      },
      {
        "q": "“bag” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "sumka",
          "door",
          "table",
          "window"
        ],
        "c": 0
      },
      {
        "q": "“sumka” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "banana",
          "milk",
          "apple",
          "bag"
        ],
        "c": 3
      },
      {
        "q": "“maktab” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "teacher",
          "classroom",
          "student",
          "school"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “maktab” ma’nosini bildiradi?",
        "a": [
          "school",
          "older sister",
          "younger brother",
          "older brother"
        ],
        "c": 0
      },
      {
        "q": "“school” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "chair",
          "maktab",
          "table",
          "window"
        ],
        "c": 1
      },
      {
        "q": "“maktab” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "apple",
          "banana",
          "school",
          "grapes"
        ],
        "c": 2
      },
      {
        "q": "“sinf” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "student",
          "teacher",
          "classroom",
          "friend"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “sinf” ma’nosini bildiradi?",
        "a": [
          "older sister",
          "younger sister",
          "classroom",
          "younger brother"
        ],
        "c": 2
      },
      {
        "q": "“classroom” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "table",
          "sinf",
          "bed",
          "chair"
        ],
        "c": 1
      },
      {
        "q": "“sinf” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "grapes",
          "banana",
          "classroom",
          "carrot"
        ],
        "c": 2
      },
      {
        "q": "“o‘qituvchi” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "family",
          "student",
          "teacher",
          "friend"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “o‘qituvchi” ma’nosini bildiradi?",
        "a": [
          "teacher",
          "house",
          "younger sister",
          "younger brother"
        ],
        "c": 0
      },
      {
        "q": "“teacher” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "o‘qituvchi",
          "chair",
          "water",
          "bed"
        ],
        "c": 0
      },
      {
        "q": "“o‘qituvchi” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "potato",
          "teacher",
          "grapes",
          "carrot"
        ],
        "c": 1
      },
      {
        "q": "“o‘quvchi” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "mother",
          "friend",
          "family",
          "student"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “o‘quvchi” ma’nosini bildiradi?",
        "a": [
          "student",
          "house",
          "room",
          "younger sister"
        ],
        "c": 0
      },
      {
        "q": "“student” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "o‘quvchi",
          "water",
          "bread",
          "bed"
        ],
        "c": 0
      },
      {
        "q": "“o‘quvchi” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "potato",
          "rice pilaf",
          "carrot",
          "student"
        ],
        "c": 3
      },
      {
        "q": "“do‘st” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "family",
          "friend",
          "mother",
          "father"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “do‘st” ma’nosini bildiradi?",
        "a": [
          "room",
          "friend",
          "house",
          "door"
        ],
        "c": 1
      },
      {
        "q": "“friend” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "milk",
          "bread",
          "do‘st",
          "water"
        ],
        "c": 2
      },
      {
        "q": "“do‘st” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "rice pilaf",
          "friend",
          "potato",
          "tea"
        ],
        "c": 1
      },
      {
        "q": "“oila” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "older brother",
          "mother",
          "father",
          "family"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “oila” ma’nosini bildiradi?",
        "a": [
          "room",
          "family",
          "door",
          "window"
        ],
        "c": 1
      },
      {
        "q": "“family” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "apple",
          "oila",
          "bread",
          "milk"
        ],
        "c": 1
      },
      {
        "q": "“oila” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "tea",
          "rice pilaf",
          "family",
          "juice"
        ],
        "c": 2
      },
      {
        "q": "“ona” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "father",
          "mother",
          "older brother",
          "older sister"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “ona” ma’nosini bildiradi?",
        "a": [
          "mother",
          "table",
          "window",
          "door"
        ],
        "c": 0
      },
      {
        "q": "“mother” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "apple",
          "ona",
          "milk",
          "banana"
        ],
        "c": 1
      },
      {
        "q": "“ona” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "mother",
          "day",
          "juice",
          "tea"
        ],
        "c": 0
      },
      {
        "q": "“ota” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "older brother",
          "father",
          "younger brother",
          "older sister"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “ota” ma’nosini bildiradi?",
        "a": [
          "window",
          "table",
          "chair",
          "father"
        ],
        "c": 3
      },
      {
        "q": "“father” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "apple",
          "ota",
          "grapes",
          "banana"
        ],
        "c": 1
      },
      {
        "q": "“ota” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "day",
          "night",
          "father",
          "juice"
        ],
        "c": 2
      },
      {
        "q": "“aka” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "younger sister",
          "older sister",
          "older brother",
          "younger brother"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “aka” ma’nosini bildiradi?",
        "a": [
          "table",
          "chair",
          "older brother",
          "bed"
        ],
        "c": 2
      },
      {
        "q": "“older brother” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "banana",
          "aka",
          "carrot",
          "grapes"
        ],
        "c": 1
      },
      {
        "q": "“aka” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "day",
          "night",
          "morning",
          "older brother"
        ],
        "c": 3
      },
      {
        "q": "“opa” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "younger sister",
          "house",
          "younger brother",
          "older sister"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “opa” ma’nosini bildiradi?",
        "a": [
          "bed",
          "chair",
          "water",
          "older sister"
        ],
        "c": 3
      },
      {
        "q": "“older sister” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "carrot",
          "grapes",
          "potato",
          "opa"
        ],
        "c": 3
      },
      {
        "q": "“opa” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "night",
          "older sister",
          "evening",
          "morning"
        ],
        "c": 1
      },
      {
        "q": "“uka” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "house",
          "younger sister",
          "younger brother",
          "room"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “uka” ma’nosini bildiradi?",
        "a": [
          "bread",
          "water",
          "younger brother",
          "bed"
        ],
        "c": 2
      },
      {
        "q": "“younger brother” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "rice pilaf",
          "uka",
          "potato",
          "carrot"
        ],
        "c": 1
      },
      {
        "q": "“uka” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "evening",
          "younger brother",
          "today",
          "morning"
        ],
        "c": 1
      },
      {
        "q": "“singil” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "younger sister",
          "room",
          "door",
          "house"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “singil” ma’nosini bildiradi?",
        "a": [
          "bread",
          "younger sister",
          "water",
          "milk"
        ],
        "c": 1
      },
      {
        "q": "“younger sister” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "potato",
          "tea",
          "singil",
          "rice pilaf"
        ],
        "c": 2
      },
      {
        "q": "“singil” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "today",
          "younger sister",
          "tomorrow",
          "evening"
        ],
        "c": 1
      },
      {
        "q": "“uy” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "house",
          "room",
          "window",
          "door"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “uy” ma’nosini bildiradi?",
        "a": [
          "milk",
          "bread",
          "house",
          "apple"
        ],
        "c": 2
      },
      {
        "q": "“house” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "rice pilaf",
          "juice",
          "uy",
          "tea"
        ],
        "c": 2
      },
      {
        "q": "“uy” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "today",
          "tomorrow",
          "yesterday",
          "house"
        ],
        "c": 3
      },
      {
        "q": "“xona” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "table",
          "door",
          "room",
          "window"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “xona” ma’nosini bildiradi?",
        "a": [
          "apple",
          "room",
          "banana",
          "milk"
        ],
        "c": 1
      },
      {
        "q": "“room” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "day",
          "juice",
          "xona",
          "tea"
        ],
        "c": 2
      },
      {
        "q": "“xona” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "one",
          "room",
          "tomorrow",
          "yesterday"
        ],
        "c": 1
      },
      {
        "q": "“eshik” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "table",
          "chair",
          "window",
          "door"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “eshik” ma’nosini bildiradi?",
        "a": [
          "banana",
          "apple",
          "door",
          "grapes"
        ],
        "c": 2
      },
      {
        "q": "“door” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "juice",
          "eshik",
          "day",
          "night"
        ],
        "c": 1
      },
      {
        "q": "“eshik” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "one",
          "two",
          "door",
          "yesterday"
        ],
        "c": 2
      },
      {
        "q": "“deraza” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "window",
          "table",
          "bed",
          "chair"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “deraza” ma’nosini bildiradi?",
        "a": [
          "grapes",
          "banana",
          "carrot",
          "window"
        ],
        "c": 3
      },
      {
        "q": "“window” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "night",
          "morning",
          "day",
          "deraza"
        ],
        "c": 3
      },
      {
        "q": "“deraza” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "two",
          "window",
          "three",
          "one"
        ],
        "c": 1
      },
      {
        "q": "“stol” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "water",
          "bed",
          "chair",
          "table"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “stol” ma’nosini bildiradi?",
        "a": [
          "potato",
          "carrot",
          "grapes",
          "table"
        ],
        "c": 3
      },
      {
        "q": "“table” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "evening",
          "morning",
          "stol",
          "night"
        ],
        "c": 2
      },
      {
        "q": "“stol” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "table",
          "four",
          "three",
          "two"
        ],
        "c": 0
      },
      {
        "q": "“stul” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "water",
          "chair",
          "bread",
          "bed"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “stul” ma’nosini bildiradi?",
        "a": [
          "rice pilaf",
          "carrot",
          "potato",
          "chair"
        ],
        "c": 3
      },
      {
        "q": "“chair” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "stul",
          "evening",
          "today",
          "morning"
        ],
        "c": 0
      },
      {
        "q": "“stul” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "four",
          "chair",
          "three",
          "thank you"
        ],
        "c": 1
      },
      {
        "q": "“karavot” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "milk",
          "bread",
          "water",
          "bed"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “karavot” ma’nosini bildiradi?",
        "a": [
          "bed",
          "potato",
          "tea",
          "rice pilaf"
        ],
        "c": 0
      },
      {
        "q": "“bed” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "evening",
          "tomorrow",
          "karavot",
          "today"
        ],
        "c": 2
      },
      {
        "q": "“karavot” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "please",
          "four",
          "thank you",
          "bed"
        ],
        "c": 3
      },
      {
        "q": "“suv” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "apple",
          "bread",
          "water",
          "milk"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “suv” ma’nosini bildiradi?",
        "a": [
          "rice pilaf",
          "water",
          "tea",
          "juice"
        ],
        "c": 1
      },
      {
        "q": "“water” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "suv",
          "yesterday",
          "tomorrow",
          "today"
        ],
        "c": 0
      },
      {
        "q": "“suv” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "water",
          "thank you",
          "yes",
          "please"
        ],
        "c": 0
      },
      {
        "q": "“non” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "milk",
          "apple",
          "banana",
          "bread"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “non” ma’nosini bildiradi?",
        "a": [
          "juice",
          "tea",
          "day",
          "bread"
        ],
        "c": 3
      },
      {
        "q": "“bread” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "non",
          "tomorrow",
          "one",
          "yesterday"
        ],
        "c": 0
      },
      {
        "q": "“non” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "bread",
          "yes",
          "no",
          "please"
        ],
        "c": 0
      },
      {
        "q": "“sut” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "milk",
          "grapes",
          "banana",
          "apple"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “sut” ma’nosini bildiradi?",
        "a": [
          "night",
          "juice",
          "milk",
          "day"
        ],
        "c": 2
      },
      {
        "q": "“milk” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "sut",
          "one",
          "two",
          "yesterday"
        ],
        "c": 0
      },
      {
        "q": "“sut” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "milk",
          "yes",
          "book",
          "no"
        ],
        "c": 0
      },
      {
        "q": "“olma” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "banana",
          "carrot",
          "apple",
          "grapes"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “olma” ma’nosini bildiradi?",
        "a": [
          "night",
          "day",
          "apple",
          "morning"
        ],
        "c": 2
      },
      {
        "q": "“apple” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "olma",
          "one",
          "two",
          "three"
        ],
        "c": 0
      },
      {
        "q": "“olma” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "notebook",
          "apple",
          "book",
          "no"
        ],
        "c": 1
      },
      {
        "q": "“banan” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "potato",
          "grapes",
          "carrot",
          "banana"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “banan” ma’nosini bildiradi?",
        "a": [
          "evening",
          "banana",
          "morning",
          "night"
        ],
        "c": 1
      },
      {
        "q": "“banana” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "four",
          "three",
          "two",
          "banan"
        ],
        "c": 3
      },
      {
        "q": "“banan” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "pencil",
          "book",
          "notebook",
          "banana"
        ],
        "c": 3
      },
      {
        "q": "“uzum” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "rice pilaf",
          "carrot",
          "potato",
          "grapes"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “uzum” ma’nosini bildiradi?",
        "a": [
          "evening",
          "today",
          "morning",
          "grapes"
        ],
        "c": 3
      },
      {
        "q": "“grapes” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "three",
          "four",
          "thank you",
          "uzum"
        ],
        "c": 3
      },
      {
        "q": "“uzum” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "pen",
          "notebook",
          "grapes",
          "pencil"
        ],
        "c": 2
      },
      {
        "q": "“sabzi” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "rice pilaf",
          "potato",
          "tea",
          "carrot"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “sabzi” ma’nosini bildiradi?",
        "a": [
          "today",
          "carrot",
          "tomorrow",
          "evening"
        ],
        "c": 1
      },
      {
        "q": "“carrot” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "please",
          "four",
          "sabzi",
          "thank you"
        ],
        "c": 2
      },
      {
        "q": "“sabzi” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "pencil",
          "carrot",
          "pen",
          "bag"
        ],
        "c": 1
      },
      {
        "q": "“kartoshka” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "rice pilaf",
          "tea",
          "juice",
          "potato"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “kartoshka” ma’nosini bildiradi?",
        "a": [
          "today",
          "potato",
          "yesterday",
          "tomorrow"
        ],
        "c": 1
      },
      {
        "q": "“potato” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "please",
          "yes",
          "kartoshka",
          "thank you"
        ],
        "c": 2
      },
      {
        "q": "“kartoshka” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "potato",
          "bag",
          "pen",
          "school"
        ],
        "c": 0
      },
      {
        "q": "“osh” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "juice",
          "tea",
          "day",
          "rice pilaf"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “osh” ma’nosini bildiradi?",
        "a": [
          "one",
          "yesterday",
          "rice pilaf",
          "tomorrow"
        ],
        "c": 2
      },
      {
        "q": "“rice pilaf” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "no",
          "osh",
          "yes",
          "please"
        ],
        "c": 1
      },
      {
        "q": "“osh” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "bag",
          "classroom",
          "school",
          "rice pilaf"
        ],
        "c": 3
      },
      {
        "q": "“choy” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "juice",
          "night",
          "day",
          "tea"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “choy” ma’nosini bildiradi?",
        "a": [
          "one",
          "tea",
          "two",
          "yesterday"
        ],
        "c": 1
      },
      {
        "q": "“tea” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "yes",
          "no",
          "choy",
          "book"
        ],
        "c": 2
      },
      {
        "q": "“choy” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "teacher",
          "tea",
          "school",
          "classroom"
        ],
        "c": 1
      },
      {
        "q": "“sharbat” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "juice",
          "day",
          "morning",
          "night"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “sharbat” ma’nosini bildiradi?",
        "a": [
          "three",
          "juice",
          "one",
          "two"
        ],
        "c": 1
      },
      {
        "q": "“juice” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "sharbat",
          "notebook",
          "no",
          "book"
        ],
        "c": 0
      },
      {
        "q": "“sharbat” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "student",
          "juice",
          "classroom",
          "teacher"
        ],
        "c": 1
      },
      {
        "q": "“kun” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "night",
          "day",
          "evening",
          "morning"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “kun” ma’nosini bildiradi?",
        "a": [
          "three",
          "day",
          "two",
          "four"
        ],
        "c": 1
      },
      {
        "q": "“day” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "notebook",
          "pencil",
          "book",
          "kun"
        ],
        "c": 3
      },
      {
        "q": "“kun” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "day",
          "teacher",
          "friend",
          "student"
        ],
        "c": 0
      },
      {
        "q": "“tun” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "evening",
          "morning",
          "today",
          "night"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “tun” ma’nosini bildiradi?",
        "a": [
          "three",
          "night",
          "four",
          "thank you"
        ],
        "c": 1
      },
      {
        "q": "“night” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "pen",
          "tun",
          "notebook",
          "pencil"
        ],
        "c": 1
      },
      {
        "q": "“tun” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "family",
          "student",
          "friend",
          "night"
        ],
        "c": 3
      },
      {
        "q": "“ertalab” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "morning",
          "tomorrow",
          "evening",
          "today"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “ertalab” ma’nosini bildiradi?",
        "a": [
          "thank you",
          "four",
          "morning",
          "please"
        ],
        "c": 2
      },
      {
        "q": "“morning” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "pen",
          "pencil",
          "bag",
          "ertalab"
        ],
        "c": 3
      },
      {
        "q": "“ertalab” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "friend",
          "morning",
          "mother",
          "family"
        ],
        "c": 1
      },
      {
        "q": "“kechqurun” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "today",
          "evening",
          "tomorrow",
          "yesterday"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “kechqurun” ma’nosini bildiradi?",
        "a": [
          "yes",
          "please",
          "evening",
          "thank you"
        ],
        "c": 2
      },
      {
        "q": "“evening” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "kechqurun",
          "school",
          "bag",
          "pen"
        ],
        "c": 0
      },
      {
        "q": "“kechqurun” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "mother",
          "evening",
          "father",
          "family"
        ],
        "c": 1
      },
      {
        "q": "“bugun” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "one",
          "today",
          "yesterday",
          "tomorrow"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “bugun” ma’nosini bildiradi?",
        "a": [
          "no",
          "please",
          "yes",
          "today"
        ],
        "c": 3
      },
      {
        "q": "“today” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "bag",
          "bugun",
          "classroom",
          "school"
        ],
        "c": 1
      },
      {
        "q": "“bugun” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "today",
          "mother",
          "father",
          "older brother"
        ],
        "c": 0
      },
      {
        "q": "“ertaga” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "one",
          "two",
          "tomorrow",
          "yesterday"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “ertaga” ma’nosini bildiradi?",
        "a": [
          "tomorrow",
          "yes",
          "no",
          "book"
        ],
        "c": 0
      },
      {
        "q": "“tomorrow” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "school",
          "classroom",
          "ertaga",
          "teacher"
        ],
        "c": 2
      },
      {
        "q": "“ertaga” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "older brother",
          "older sister",
          "father",
          "tomorrow"
        ],
        "c": 3
      },
      {
        "q": "“kecha” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "three",
          "two",
          "yesterday",
          "one"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “kecha” ma’nosini bildiradi?",
        "a": [
          "notebook",
          "book",
          "yesterday",
          "no"
        ],
        "c": 2
      },
      {
        "q": "“yesterday” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "classroom",
          "kecha",
          "student",
          "teacher"
        ],
        "c": 1
      },
      {
        "q": "“kecha” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "younger brother",
          "older sister",
          "older brother",
          "yesterday"
        ],
        "c": 3
      },
      {
        "q": "“bir” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "one",
          "three",
          "four",
          "two"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “bir” ma’nosini bildiradi?",
        "a": [
          "one",
          "notebook",
          "pencil",
          "book"
        ],
        "c": 0
      },
      {
        "q": "“one” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "student",
          "bir",
          "teacher",
          "friend"
        ],
        "c": 1
      },
      {
        "q": "“bir” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "older sister",
          "younger brother",
          "one",
          "younger sister"
        ],
        "c": 2
      },
      {
        "q": "“ikki” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "four",
          "thank you",
          "three",
          "two"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “ikki” ma’nosini bildiradi?",
        "a": [
          "notebook",
          "pencil",
          "pen",
          "two"
        ],
        "c": 3
      },
      {
        "q": "“two” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "family",
          "student",
          "friend",
          "ikki"
        ],
        "c": 3
      },
      {
        "q": "“ikki” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "two",
          "younger brother",
          "younger sister",
          "house"
        ],
        "c": 0
      },
      {
        "q": "“uch” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "please",
          "thank you",
          "four",
          "three"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “uch” ma’nosini bildiradi?",
        "a": [
          "pen",
          "bag",
          "pencil",
          "three"
        ],
        "c": 3
      },
      {
        "q": "“three” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "family",
          "uch",
          "mother",
          "friend"
        ],
        "c": 1
      },
      {
        "q": "“uch” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "three",
          "house",
          "room",
          "younger sister"
        ],
        "c": 0
      },
      {
        "q": "“to‘rt” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "thank you",
          "please",
          "four",
          "yes"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “to‘rt” ma’nosini bildiradi?",
        "a": [
          "school",
          "pen",
          "bag",
          "four"
        ],
        "c": 3
      },
      {
        "q": "“four” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "father",
          "family",
          "mother",
          "to‘rt"
        ],
        "c": 3
      },
      {
        "q": "“to‘rt” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "four",
          "house",
          "room",
          "door"
        ],
        "c": 0
      }
    ]
  },
  "9": {
    "Rus tili": [
      {
        "q": "“aka” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "младший брат",
          "старшая сестра",
          "младшая сестра",
          "старший брат"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “aka” ma’nosini bildiradi?",
        "a": [
          "кровать",
          "стол",
          "старший брат",
          "стул"
        ],
        "c": 2
      },
      {
        "q": "“старший брат” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "банан",
          "aka",
          "виноград",
          "морковь"
        ],
        "c": 1
      },
      {
        "q": "“aka” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "утро",
          "день",
          "ночь",
          "старший брат"
        ],
        "c": 3
      },
      {
        "q": "“opa” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "младший брат",
          "дом",
          "младшая сестра",
          "старшая сестра"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “opa” ma’nosini bildiradi?",
        "a": [
          "вода",
          "старшая сестра",
          "кровать",
          "стул"
        ],
        "c": 1
      },
      {
        "q": "“старшая сестра” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "морковь",
          "картофель",
          "виноград",
          "opa"
        ],
        "c": 3
      },
      {
        "q": "“opa” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "старшая сестра",
          "утро",
          "вечер",
          "ночь"
        ],
        "c": 0
      },
      {
        "q": "“uka” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "комната",
          "младший брат",
          "младшая сестра",
          "дом"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “uka” ma’nosini bildiradi?",
        "a": [
          "вода",
          "хлеб",
          "кровать",
          "младший брат"
        ],
        "c": 3
      },
      {
        "q": "“младший брат” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "картофель",
          "uka",
          "морковь",
          "плов"
        ],
        "c": 1
      },
      {
        "q": "“uka” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "младший брат",
          "вечер",
          "сегодня",
          "утро"
        ],
        "c": 0
      },
      {
        "q": "“singil” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "дверь",
          "комната",
          "дом",
          "младшая сестра"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “singil” ma’nosini bildiradi?",
        "a": [
          "молоко",
          "хлеб",
          "младшая сестра",
          "вода"
        ],
        "c": 2
      },
      {
        "q": "“младшая сестра” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "плов",
          "singil",
          "чай",
          "картофель"
        ],
        "c": 1
      },
      {
        "q": "“singil” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "младшая сестра",
          "сегодня",
          "завтра",
          "вечер"
        ],
        "c": 0
      },
      {
        "q": "“uy” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "окно",
          "комната",
          "дом",
          "дверь"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “uy” ma’nosini bildiradi?",
        "a": [
          "яблоко",
          "хлеб",
          "дом",
          "молоко"
        ],
        "c": 2
      },
      {
        "q": "“дом” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "uy",
          "сок",
          "чай",
          "плов"
        ],
        "c": 0
      },
      {
        "q": "“uy” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "завтра",
          "вчера",
          "дом",
          "сегодня"
        ],
        "c": 2
      },
      {
        "q": "“xona” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "окно",
          "дверь",
          "комната",
          "стол"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “xona” ma’nosini bildiradi?",
        "a": [
          "банан",
          "молоко",
          "комната",
          "яблоко"
        ],
        "c": 2
      },
      {
        "q": "“комната” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "чай",
          "сок",
          "день",
          "xona"
        ],
        "c": 3
      },
      {
        "q": "“xona” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "один",
          "вчера",
          "завтра",
          "комната"
        ],
        "c": 3
      },
      {
        "q": "“eshik” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "стол",
          "окно",
          "дверь",
          "стул"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “eshik” ma’nosini bildiradi?",
        "a": [
          "виноград",
          "банан",
          "дверь",
          "яблоко"
        ],
        "c": 2
      },
      {
        "q": "“дверь” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "eshik",
          "день",
          "ночь",
          "сок"
        ],
        "c": 0
      },
      {
        "q": "“eshik” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "один",
          "дверь",
          "вчера",
          "два"
        ],
        "c": 1
      },
      {
        "q": "“deraza” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "окно",
          "стул",
          "стол",
          "кровать"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “deraza” ma’nosini bildiradi?",
        "a": [
          "морковь",
          "банан",
          "виноград",
          "окно"
        ],
        "c": 3
      },
      {
        "q": "“окно” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "день",
          "deraza",
          "ночь",
          "утро"
        ],
        "c": 1
      },
      {
        "q": "“deraza” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "два",
          "окно",
          "три",
          "один"
        ],
        "c": 1
      },
      {
        "q": "“stol” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "стол",
          "кровать",
          "стул",
          "вода"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “stol” ma’nosini bildiradi?",
        "a": [
          "морковь",
          "стол",
          "картофель",
          "виноград"
        ],
        "c": 1
      },
      {
        "q": "“стол” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "stol",
          "вечер",
          "утро",
          "ночь"
        ],
        "c": 0
      },
      {
        "q": "“stol” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "стол",
          "три",
          "два",
          "четыре"
        ],
        "c": 0
      },
      {
        "q": "“stul” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "кровать",
          "хлеб",
          "вода",
          "стул"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “stul” ma’nosini bildiradi?",
        "a": [
          "плов",
          "картофель",
          "стул",
          "морковь"
        ],
        "c": 2
      },
      {
        "q": "“стул” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "stul",
          "вечер",
          "сегодня",
          "утро"
        ],
        "c": 0
      },
      {
        "q": "“stul” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "пять",
          "три",
          "четыре",
          "стул"
        ],
        "c": 3
      },
      {
        "q": "“karavot” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "молоко",
          "вода",
          "кровать",
          "хлеб"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “karavot” ma’nosini bildiradi?",
        "a": [
          "плов",
          "чай",
          "картофель",
          "кровать"
        ],
        "c": 3
      },
      {
        "q": "“кровать” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "сегодня",
          "завтра",
          "karavot",
          "вечер"
        ],
        "c": 2
      },
      {
        "q": "“karavot” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "шесть",
          "кровать",
          "четыре",
          "пять"
        ],
        "c": 1
      },
      {
        "q": "“suv” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "яблоко",
          "хлеб",
          "вода",
          "молоко"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “suv” ma’nosini bildiradi?",
        "a": [
          "плов",
          "вода",
          "сок",
          "чай"
        ],
        "c": 1
      },
      {
        "q": "“вода” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "suv",
          "завтра",
          "вчера",
          "сегодня"
        ],
        "c": 0
      },
      {
        "q": "“suv” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "семь",
          "шесть",
          "пять",
          "вода"
        ],
        "c": 3
      },
      {
        "q": "“non” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "хлеб",
          "яблоко",
          "молоко",
          "банан"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “non” ma’nosini bildiradi?",
        "a": [
          "сок",
          "чай",
          "хлеб",
          "день"
        ],
        "c": 2
      },
      {
        "q": "“хлеб” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "один",
          "вчера",
          "завтра",
          "non"
        ],
        "c": 3
      },
      {
        "q": "“non” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "хлеб",
          "шесть",
          "восемь",
          "семь"
        ],
        "c": 0
      },
      {
        "q": "“sut” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "молоко",
          "яблоко",
          "виноград",
          "банан"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “sut” ma’nosini bildiradi?",
        "a": [
          "молоко",
          "ночь",
          "сок",
          "день"
        ],
        "c": 0
      },
      {
        "q": "“молоко” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "один",
          "sut",
          "два",
          "вчера"
        ],
        "c": 1
      },
      {
        "q": "“sut” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "семь",
          "восемь",
          "девять",
          "молоко"
        ],
        "c": 3
      },
      {
        "q": "“olma” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "морковь",
          "виноград",
          "яблоко",
          "банан"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “olma” ma’nosini bildiradi?",
        "a": [
          "яблоко",
          "утро",
          "день",
          "ночь"
        ],
        "c": 0
      },
      {
        "q": "“яблоко” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "olma",
          "один",
          "три",
          "два"
        ],
        "c": 0
      },
      {
        "q": "“olma” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "восемь",
          "десять",
          "девять",
          "яблоко"
        ],
        "c": 3
      },
      {
        "q": "“banan” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "картофель",
          "виноград",
          "морковь",
          "банан"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “banan” ma’nosini bildiradi?",
        "a": [
          "банан",
          "ночь",
          "утро",
          "вечер"
        ],
        "c": 0
      },
      {
        "q": "“банан” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "четыре",
          "два",
          "banan",
          "три"
        ],
        "c": 2
      },
      {
        "q": "“banan” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "девять",
          "десять",
          "банан",
          "красный"
        ],
        "c": 2
      },
      {
        "q": "“uzum” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "виноград",
          "плов",
          "морковь",
          "картофель"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “uzum” ma’nosini bildiradi?",
        "a": [
          "сегодня",
          "вечер",
          "виноград",
          "утро"
        ],
        "c": 2
      },
      {
        "q": "“виноград” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "три",
          "четыре",
          "uzum",
          "пять"
        ],
        "c": 2
      },
      {
        "q": "“uzum” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "синий",
          "красный",
          "виноград",
          "десять"
        ],
        "c": 2
      },
      {
        "q": "“sabzi” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "морковь",
          "картофель",
          "плов",
          "чай"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “sabzi” ma’nosini bildiradi?",
        "a": [
          "завтра",
          "сегодня",
          "морковь",
          "вечер"
        ],
        "c": 2
      },
      {
        "q": "“морковь” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "пять",
          "шесть",
          "sabzi",
          "четыре"
        ],
        "c": 2
      },
      {
        "q": "“sabzi” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "красный",
          "синий",
          "зелёный",
          "морковь"
        ],
        "c": 3
      },
      {
        "q": "“kartoshka” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "плов",
          "чай",
          "картофель",
          "сок"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “kartoshka” ma’nosini bildiradi?",
        "a": [
          "картофель",
          "вчера",
          "завтра",
          "сегодня"
        ],
        "c": 0
      },
      {
        "q": "“картофель” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "шесть",
          "семь",
          "пять",
          "kartoshka"
        ],
        "c": 3
      },
      {
        "q": "“kartoshka” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "жёлтый",
          "синий",
          "зелёный",
          "картофель"
        ],
        "c": 3
      },
      {
        "q": "“osh” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "день",
          "чай",
          "сок",
          "плов"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “osh” ma’nosini bildiradi?",
        "a": [
          "один",
          "плов",
          "завтра",
          "вчера"
        ],
        "c": 1
      },
      {
        "q": "“плов” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "osh",
          "семь",
          "восемь",
          "шесть"
        ],
        "c": 0
      },
      {
        "q": "“osh” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "жёлтый",
          "плов",
          "белый",
          "зелёный"
        ],
        "c": 1
      },
      {
        "q": "“choy” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "ночь",
          "чай",
          "сок",
          "день"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “choy” ma’nosini bildiradi?",
        "a": [
          "один",
          "вчера",
          "чай",
          "два"
        ],
        "c": 2
      },
      {
        "q": "“чай” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "семь",
          "choy",
          "восемь",
          "девять"
        ],
        "c": 1
      },
      {
        "q": "“choy” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "чай",
          "жёлтый",
          "чёрный",
          "белый"
        ],
        "c": 0
      },
      {
        "q": "“sharbat” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "сок",
          "утро",
          "день",
          "ночь"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “sharbat” ma’nosini bildiradi?",
        "a": [
          "два",
          "три",
          "сок",
          "один"
        ],
        "c": 2
      },
      {
        "q": "“сок” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "девять",
          "десять",
          "восемь",
          "sharbat"
        ],
        "c": 3
      },
      {
        "q": "“sharbat” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "белый",
          "большой",
          "чёрный",
          "сок"
        ],
        "c": 3
      },
      {
        "q": "“kun” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "утро",
          "вечер",
          "ночь",
          "день"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “kun” ma’nosini bildiradi?",
        "a": [
          "три",
          "четыре",
          "день",
          "два"
        ],
        "c": 2
      },
      {
        "q": "“день” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "красный",
          "девять",
          "kun",
          "десять"
        ],
        "c": 2
      },
      {
        "q": "“kun” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "большой",
          "день",
          "маленький",
          "чёрный"
        ],
        "c": 1
      },
      {
        "q": "“tun” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "сегодня",
          "ночь",
          "утро",
          "вечер"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “tun” ma’nosini bildiradi?",
        "a": [
          "четыре",
          "три",
          "ночь",
          "пять"
        ],
        "c": 2
      },
      {
        "q": "“ночь” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "синий",
          "красный",
          "десять",
          "tun"
        ],
        "c": 3
      },
      {
        "q": "“tun” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "длинный",
          "большой",
          "ночь",
          "маленький"
        ],
        "c": 2
      },
      {
        "q": "“ertalab” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "сегодня",
          "вечер",
          "утро",
          "завтра"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “ertalab” ma’nosini bildiradi?",
        "a": [
          "четыре",
          "утро",
          "шесть",
          "пять"
        ],
        "c": 1
      },
      {
        "q": "“утро” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "красный",
          "зелёный",
          "ertalab",
          "синий"
        ],
        "c": 2
      },
      {
        "q": "“ertalab” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "короткий",
          "маленький",
          "утро",
          "длинный"
        ],
        "c": 2
      },
      {
        "q": "“kechqurun” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "вчера",
          "сегодня",
          "вечер",
          "завтра"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “kechqurun” ma’nosini bildiradi?",
        "a": [
          "вечер",
          "пять",
          "семь",
          "шесть"
        ],
        "c": 0
      },
      {
        "q": "“вечер” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "kechqurun",
          "зелёный",
          "синий",
          "жёлтый"
        ],
        "c": 0
      },
      {
        "q": "“kechqurun” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "хороший",
          "длинный",
          "короткий",
          "вечер"
        ],
        "c": 3
      },
      {
        "q": "“bugun” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "завтра",
          "вчера",
          "сегодня",
          "один"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “bugun” ma’nosini bildiradi?",
        "a": [
          "сегодня",
          "шесть",
          "семь",
          "восемь"
        ],
        "c": 0
      },
      {
        "q": "“сегодня” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "белый",
          "зелёный",
          "жёлтый",
          "bugun"
        ],
        "c": 3
      },
      {
        "q": "“bugun” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "сегодня",
          "короткий",
          "старший брат",
          "хороший"
        ],
        "c": 0
      },
      {
        "q": "“ertaga” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "вчера",
          "два",
          "один",
          "завтра"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “ertaga” ma’nosini bildiradi?",
        "a": [
          "девять",
          "восемь",
          "семь",
          "завтра"
        ],
        "c": 3
      },
      {
        "q": "“завтра” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "чёрный",
          "жёлтый",
          "ertaga",
          "белый"
        ],
        "c": 2
      },
      {
        "q": "“ertaga” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "старший брат",
          "старшая сестра",
          "завтра",
          "хороший"
        ],
        "c": 2
      },
      {
        "q": "“kecha” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "вчера",
          "один",
          "три",
          "два"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “kecha” ma’nosini bildiradi?",
        "a": [
          "девять",
          "вчера",
          "восемь",
          "десять"
        ],
        "c": 1
      },
      {
        "q": "“вчера” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "kecha",
          "большой",
          "чёрный",
          "белый"
        ],
        "c": 0
      },
      {
        "q": "“kecha” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "младший брат",
          "вчера",
          "старшая сестра",
          "старший брат"
        ],
        "c": 1
      },
      {
        "q": "“bir” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "два",
          "один",
          "четыре",
          "три"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “bir” ma’nosini bildiradi?",
        "a": [
          "девять",
          "красный",
          "один",
          "десять"
        ],
        "c": 2
      },
      {
        "q": "“один” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "маленький",
          "чёрный",
          "bir",
          "большой"
        ],
        "c": 2
      },
      {
        "q": "“bir” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "старшая сестра",
          "младший брат",
          "младшая сестра",
          "один"
        ],
        "c": 3
      },
      {
        "q": "“ikki” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "пять",
          "два",
          "четыре",
          "три"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “ikki” ma’nosini bildiradi?",
        "a": [
          "красный",
          "синий",
          "два",
          "десять"
        ],
        "c": 2
      },
      {
        "q": "“два” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "ikki",
          "большой",
          "маленький",
          "длинный"
        ],
        "c": 0
      },
      {
        "q": "“ikki” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "младший брат",
          "два",
          "дом",
          "младшая сестра"
        ],
        "c": 1
      },
      {
        "q": "“uch” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "три",
          "шесть",
          "пять",
          "четыре"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “uch” ma’nosini bildiradi?",
        "a": [
          "три",
          "зелёный",
          "красный",
          "синий"
        ],
        "c": 0
      },
      {
        "q": "“три” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "длинный",
          "uch",
          "короткий",
          "маленький"
        ],
        "c": 1
      },
      {
        "q": "“uch” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "младшая сестра",
          "три",
          "комната",
          "дом"
        ],
        "c": 1
      },
      {
        "q": "“to‘rt” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "пять",
          "четыре",
          "шесть",
          "семь"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “to‘rt” ma’nosini bildiradi?",
        "a": [
          "зелёный",
          "жёлтый",
          "четыре",
          "синий"
        ],
        "c": 2
      },
      {
        "q": "“четыре” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "короткий",
          "длинный",
          "хороший",
          "to‘rt"
        ],
        "c": 3
      },
      {
        "q": "“to‘rt” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "четыре",
          "дом",
          "комната",
          "дверь"
        ],
        "c": 0
      },
      {
        "q": "“besh” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "семь",
          "пять",
          "восемь",
          "шесть"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “besh” ma’nosini bildiradi?",
        "a": [
          "пять",
          "зелёный",
          "белый",
          "жёлтый"
        ],
        "c": 0
      },
      {
        "q": "“пять” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "старший брат",
          "хороший",
          "короткий",
          "besh"
        ],
        "c": 3
      },
      {
        "q": "“besh” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "окно",
          "дверь",
          "пять",
          "комната"
        ],
        "c": 2
      },
      {
        "q": "“olti” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "шесть",
          "восемь",
          "семь",
          "девять"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “olti” ma’nosini bildiradi?",
        "a": [
          "белый",
          "жёлтый",
          "шесть",
          "чёрный"
        ],
        "c": 2
      },
      {
        "q": "“шесть” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "хороший",
          "старшая сестра",
          "старший брат",
          "olti"
        ],
        "c": 3
      },
      {
        "q": "“olti” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "шесть",
          "окно",
          "дверь",
          "стол"
        ],
        "c": 0
      },
      {
        "q": "“yetti” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "десять",
          "девять",
          "семь",
          "восемь"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “yetti” ma’nosini bildiradi?",
        "a": [
          "большой",
          "семь",
          "чёрный",
          "белый"
        ],
        "c": 1
      },
      {
        "q": "“семь” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "младший брат",
          "yetti",
          "старший брат",
          "старшая сестра"
        ],
        "c": 1
      },
      {
        "q": "“yetti” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "стол",
          "окно",
          "стул",
          "семь"
        ],
        "c": 3
      },
      {
        "q": "“sakkiz” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "десять",
          "восемь",
          "девять",
          "красный"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “sakkiz” ma’nosini bildiradi?",
        "a": [
          "большой",
          "маленький",
          "чёрный",
          "восемь"
        ],
        "c": 3
      },
      {
        "q": "“восемь” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "старшая сестра",
          "младший брат",
          "младшая сестра",
          "sakkiz"
        ],
        "c": 3
      },
      {
        "q": "“sakkiz” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "стол",
          "восемь",
          "кровать",
          "стул"
        ],
        "c": 1
      },
      {
        "q": "“to‘qqiz” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "синий",
          "десять",
          "девять",
          "красный"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “to‘qqiz” ma’nosini bildiradi?",
        "a": [
          "большой",
          "маленький",
          "длинный",
          "девять"
        ],
        "c": 3
      },
      {
        "q": "“девять” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "младшая сестра",
          "младший брат",
          "to‘qqiz",
          "дом"
        ],
        "c": 2
      },
      {
        "q": "“to‘qqiz” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "стул",
          "вода",
          "кровать",
          "девять"
        ],
        "c": 3
      },
      {
        "q": "“o‘n” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "синий",
          "зелёный",
          "красный",
          "десять"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “o‘n” ma’nosini bildiradi?",
        "a": [
          "десять",
          "маленький",
          "короткий",
          "длинный"
        ],
        "c": 0
      },
      {
        "q": "“десять” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "комната",
          "младшая сестра",
          "дом",
          "o‘n"
        ],
        "c": 3
      },
      {
        "q": "“o‘n” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "кровать",
          "десять",
          "хлеб",
          "вода"
        ],
        "c": 1
      },
      {
        "q": "“qizil” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "красный",
          "синий",
          "зелёный",
          "жёлтый"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “qizil” ma’nosini bildiradi?",
        "a": [
          "хороший",
          "длинный",
          "короткий",
          "красный"
        ],
        "c": 3
      },
      {
        "q": "“красный” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "дом",
          "qizil",
          "дверь",
          "комната"
        ],
        "c": 1
      },
      {
        "q": "“qizil” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "красный",
          "хлеб",
          "молоко",
          "вода"
        ],
        "c": 0
      },
      {
        "q": "“ko‘k” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "зелёный",
          "синий",
          "жёлтый",
          "белый"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “ko‘k” ma’nosini bildiradi?",
        "a": [
          "хороший",
          "короткий",
          "синий",
          "старший брат"
        ],
        "c": 2
      },
      {
        "q": "“синий” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "ko‘k",
          "комната",
          "окно",
          "дверь"
        ],
        "c": 0
      },
      {
        "q": "“ko‘k” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "яблоко",
          "молоко",
          "хлеб",
          "синий"
        ],
        "c": 3
      },
      {
        "q": "“yashil” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "жёлтый",
          "зелёный",
          "чёрный",
          "белый"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “yashil” ma’nosini bildiradi?",
        "a": [
          "старший брат",
          "зелёный",
          "старшая сестра",
          "хороший"
        ],
        "c": 1
      },
      {
        "q": "“зелёный” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "стол",
          "дверь",
          "yashil",
          "окно"
        ],
        "c": 2
      },
      {
        "q": "“yashil” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "молоко",
          "яблоко",
          "зелёный",
          "банан"
        ],
        "c": 2
      },
      {
        "q": "“sariq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "чёрный",
          "жёлтый",
          "белый",
          "большой"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “sariq” ma’nosini bildiradi?",
        "a": [
          "жёлтый",
          "старшая сестра",
          "младший брат",
          "старший брат"
        ],
        "c": 0
      },
      {
        "q": "“жёлтый” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "окно",
          "стул",
          "стол",
          "sariq"
        ],
        "c": 3
      },
      {
        "q": "“sariq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "банан",
          "виноград",
          "яблоко",
          "жёлтый"
        ],
        "c": 3
      },
      {
        "q": "“oq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "чёрный",
          "большой",
          "белый",
          "маленький"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “oq” ma’nosini bildiradi?",
        "a": [
          "младший брат",
          "старшая сестра",
          "белый",
          "младшая сестра"
        ],
        "c": 2
      },
      {
        "q": "“белый” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "кровать",
          "oq",
          "стол",
          "стул"
        ],
        "c": 1
      },
      {
        "q": "“oq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "белый",
          "виноград",
          "морковь",
          "банан"
        ],
        "c": 0
      },
      {
        "q": "“qora” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "длинный",
          "маленький",
          "большой",
          "чёрный"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “qora” ma’nosini bildiradi?",
        "a": [
          "младшая сестра",
          "чёрный",
          "дом",
          "младший брат"
        ],
        "c": 1
      },
      {
        "q": "“чёрный” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "стул",
          "кровать",
          "qora",
          "вода"
        ],
        "c": 2
      },
      {
        "q": "“qora” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "картофель",
          "чёрный",
          "виноград",
          "морковь"
        ],
        "c": 1
      },
      {
        "q": "“katta” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "большой",
          "длинный",
          "короткий",
          "маленький"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “katta” ma’nosini bildiradi?",
        "a": [
          "дом",
          "большой",
          "комната",
          "младшая сестра"
        ],
        "c": 1
      },
      {
        "q": "“большой” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "хлеб",
          "katta",
          "кровать",
          "вода"
        ],
        "c": 1
      },
      {
        "q": "“katta” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "плов",
          "большой",
          "морковь",
          "картофель"
        ],
        "c": 1
      },
      {
        "q": "“kichik” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "хороший",
          "длинный",
          "маленький",
          "короткий"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “kichik” ma’nosini bildiradi?",
        "a": [
          "комната",
          "дверь",
          "дом",
          "маленький"
        ],
        "c": 3
      },
      {
        "q": "“маленький” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "вода",
          "хлеб",
          "kichik",
          "молоко"
        ],
        "c": 2
      },
      {
        "q": "“kichik” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "маленький",
          "чай",
          "плов",
          "картофель"
        ],
        "c": 0
      },
      {
        "q": "“uzun” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "старший брат",
          "длинный",
          "хороший",
          "короткий"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “uzun” ma’nosini bildiradi?",
        "a": [
          "дверь",
          "длинный",
          "окно",
          "комната"
        ],
        "c": 1
      },
      {
        "q": "“длинный” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "хлеб",
          "молоко",
          "яблоко",
          "uzun"
        ],
        "c": 3
      },
      {
        "q": "“uzun” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "длинный",
          "чай",
          "сок",
          "плов"
        ],
        "c": 0
      },
      {
        "q": "“qisqa” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "хороший",
          "старший брат",
          "короткий",
          "старшая сестра"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “qisqa” ma’nosini bildiradi?",
        "a": [
          "окно",
          "короткий",
          "дверь",
          "стол"
        ],
        "c": 1
      },
      {
        "q": "“короткий” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "молоко",
          "qisqa",
          "банан",
          "яблоко"
        ],
        "c": 1
      },
      {
        "q": "“qisqa” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "чай",
          "день",
          "короткий",
          "сок"
        ],
        "c": 2
      },
      {
        "q": "“yaxshi” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "старший брат",
          "младший брат",
          "хороший",
          "старшая сестра"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “yaxshi” ma’nosini bildiradi?",
        "a": [
          "стул",
          "окно",
          "стол",
          "хороший"
        ],
        "c": 3
      },
      {
        "q": "“хороший” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "банан",
          "yaxshi",
          "яблоко",
          "виноград"
        ],
        "c": 1
      },
      {
        "q": "“yaxshi” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "хороший",
          "день",
          "ночь",
          "сок"
        ],
        "c": 0
      }
    ],
    "Ingliz tili": [
      {
        "q": "“aka” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "younger brother",
          "older sister",
          "younger sister",
          "older brother"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “aka” ma’nosini bildiradi?",
        "a": [
          "table",
          "chair",
          "bed",
          "older brother"
        ],
        "c": 3
      },
      {
        "q": "“older brother” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "aka",
          "carrot",
          "grapes",
          "banana"
        ],
        "c": 0
      },
      {
        "q": "“aka” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "older brother",
          "night",
          "morning",
          "day"
        ],
        "c": 0
      },
      {
        "q": "“opa” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "house",
          "older sister",
          "younger sister",
          "younger brother"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “opa” ma’nosini bildiradi?",
        "a": [
          "chair",
          "bed",
          "water",
          "older sister"
        ],
        "c": 3
      },
      {
        "q": "“older sister” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "opa",
          "potato",
          "grapes",
          "carrot"
        ],
        "c": 0
      },
      {
        "q": "“opa” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "morning",
          "older sister",
          "evening",
          "night"
        ],
        "c": 1
      },
      {
        "q": "“uka” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "younger sister",
          "younger brother",
          "room",
          "house"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “uka” ma’nosini bildiradi?",
        "a": [
          "water",
          "bed",
          "younger brother",
          "bread"
        ],
        "c": 2
      },
      {
        "q": "“younger brother” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "potato",
          "carrot",
          "rice pilaf",
          "uka"
        ],
        "c": 3
      },
      {
        "q": "“uka” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "morning",
          "today",
          "evening",
          "younger brother"
        ],
        "c": 3
      },
      {
        "q": "“singil” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "house",
          "room",
          "door",
          "younger sister"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “singil” ma’nosini bildiradi?",
        "a": [
          "milk",
          "water",
          "younger sister",
          "bread"
        ],
        "c": 2
      },
      {
        "q": "“younger sister” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "singil",
          "rice pilaf",
          "potato",
          "tea"
        ],
        "c": 0
      },
      {
        "q": "“singil” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "evening",
          "younger sister",
          "today",
          "tomorrow"
        ],
        "c": 1
      },
      {
        "q": "“uy” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "house",
          "room",
          "door",
          "window"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “uy” ma’nosini bildiradi?",
        "a": [
          "apple",
          "bread",
          "milk",
          "house"
        ],
        "c": 3
      },
      {
        "q": "“house” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "rice pilaf",
          "juice",
          "uy",
          "tea"
        ],
        "c": 2
      },
      {
        "q": "“uy” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "house",
          "today",
          "tomorrow",
          "yesterday"
        ],
        "c": 0
      },
      {
        "q": "“xona” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "door",
          "table",
          "window",
          "room"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “xona” ma’nosini bildiradi?",
        "a": [
          "room",
          "milk",
          "apple",
          "banana"
        ],
        "c": 0
      },
      {
        "q": "“room” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "juice",
          "xona",
          "tea",
          "day"
        ],
        "c": 1
      },
      {
        "q": "“xona” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "tomorrow",
          "one",
          "room",
          "yesterday"
        ],
        "c": 2
      },
      {
        "q": "“eshik” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "door",
          "table",
          "chair",
          "window"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “eshik” ma’nosini bildiradi?",
        "a": [
          "door",
          "apple",
          "banana",
          "grapes"
        ],
        "c": 0
      },
      {
        "q": "“door” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "night",
          "day",
          "juice",
          "eshik"
        ],
        "c": 3
      },
      {
        "q": "“eshik” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "yesterday",
          "one",
          "door",
          "two"
        ],
        "c": 2
      },
      {
        "q": "“deraza” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "window",
          "bed",
          "table",
          "chair"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “deraza” ma’nosini bildiradi?",
        "a": [
          "carrot",
          "banana",
          "window",
          "grapes"
        ],
        "c": 2
      },
      {
        "q": "“window” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "night",
          "morning",
          "day",
          "deraza"
        ],
        "c": 3
      },
      {
        "q": "“deraza” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "three",
          "two",
          "window",
          "one"
        ],
        "c": 2
      },
      {
        "q": "“stol” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "water",
          "bed",
          "chair",
          "table"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “stol” ma’nosini bildiradi?",
        "a": [
          "carrot",
          "potato",
          "table",
          "grapes"
        ],
        "c": 2
      },
      {
        "q": "“table” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "night",
          "stol",
          "morning",
          "evening"
        ],
        "c": 1
      },
      {
        "q": "“stol” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "three",
          "two",
          "table",
          "four"
        ],
        "c": 2
      },
      {
        "q": "“stul” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "bed",
          "bread",
          "chair",
          "water"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “stul” ma’nosini bildiradi?",
        "a": [
          "rice pilaf",
          "chair",
          "carrot",
          "potato"
        ],
        "c": 1
      },
      {
        "q": "“chair” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "today",
          "morning",
          "evening",
          "stul"
        ],
        "c": 3
      },
      {
        "q": "“stul” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "four",
          "five",
          "chair",
          "three"
        ],
        "c": 2
      },
      {
        "q": "“karavot” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "bread",
          "milk",
          "water",
          "bed"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “karavot” ma’nosini bildiradi?",
        "a": [
          "rice pilaf",
          "tea",
          "bed",
          "potato"
        ],
        "c": 2
      },
      {
        "q": "“bed” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "today",
          "tomorrow",
          "evening",
          "karavot"
        ],
        "c": 3
      },
      {
        "q": "“karavot” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "bed",
          "six",
          "four",
          "five"
        ],
        "c": 0
      },
      {
        "q": "“suv” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "bread",
          "milk",
          "water",
          "apple"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “suv” ma’nosini bildiradi?",
        "a": [
          "rice pilaf",
          "tea",
          "juice",
          "water"
        ],
        "c": 3
      },
      {
        "q": "“water” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "tomorrow",
          "suv",
          "today",
          "yesterday"
        ],
        "c": 1
      },
      {
        "q": "“suv” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "five",
          "water",
          "six",
          "seven"
        ],
        "c": 1
      },
      {
        "q": "“non” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "milk",
          "apple",
          "bread",
          "banana"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “non” ma’nosini bildiradi?",
        "a": [
          "day",
          "tea",
          "bread",
          "juice"
        ],
        "c": 2
      },
      {
        "q": "“bread” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "yesterday",
          "non",
          "tomorrow",
          "one"
        ],
        "c": 1
      },
      {
        "q": "“non” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "eight",
          "seven",
          "bread",
          "six"
        ],
        "c": 2
      },
      {
        "q": "“sut” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "milk",
          "grapes",
          "apple",
          "banana"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “sut” ma’nosini bildiradi?",
        "a": [
          "juice",
          "milk",
          "night",
          "day"
        ],
        "c": 1
      },
      {
        "q": "“milk” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "two",
          "one",
          "sut",
          "yesterday"
        ],
        "c": 2
      },
      {
        "q": "“sut” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "milk",
          "eight",
          "seven",
          "nine"
        ],
        "c": 0
      },
      {
        "q": "“olma” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "banana",
          "apple",
          "carrot",
          "grapes"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “olma” ma’nosini bildiradi?",
        "a": [
          "night",
          "apple",
          "day",
          "morning"
        ],
        "c": 1
      },
      {
        "q": "“apple” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "olma",
          "one",
          "two",
          "three"
        ],
        "c": 0
      },
      {
        "q": "“olma” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "eight",
          "nine",
          "apple",
          "ten"
        ],
        "c": 2
      },
      {
        "q": "“banan” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "carrot",
          "potato",
          "grapes",
          "banana"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “banan” ma’nosini bildiradi?",
        "a": [
          "banana",
          "morning",
          "evening",
          "night"
        ],
        "c": 0
      },
      {
        "q": "“banana” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "three",
          "four",
          "two",
          "banan"
        ],
        "c": 3
      },
      {
        "q": "“banan” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "nine",
          "banana",
          "red",
          "ten"
        ],
        "c": 1
      },
      {
        "q": "“uzum” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "rice pilaf",
          "potato",
          "carrot",
          "grapes"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “uzum” ma’nosini bildiradi?",
        "a": [
          "grapes",
          "morning",
          "today",
          "evening"
        ],
        "c": 0
      },
      {
        "q": "“grapes” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "uzum",
          "three",
          "four",
          "five"
        ],
        "c": 0
      },
      {
        "q": "“uzum” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "red",
          "blue",
          "grapes",
          "ten"
        ],
        "c": 2
      },
      {
        "q": "“sabzi” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "potato",
          "carrot",
          "tea",
          "rice pilaf"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “sabzi” ma’nosini bildiradi?",
        "a": [
          "today",
          "tomorrow",
          "evening",
          "carrot"
        ],
        "c": 3
      },
      {
        "q": "“carrot” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "five",
          "sabzi",
          "four",
          "six"
        ],
        "c": 1
      },
      {
        "q": "“sabzi” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "green",
          "blue",
          "carrot",
          "red"
        ],
        "c": 2
      },
      {
        "q": "“kartoshka” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "potato",
          "juice",
          "tea",
          "rice pilaf"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “kartoshka” ma’nosini bildiradi?",
        "a": [
          "potato",
          "yesterday",
          "today",
          "tomorrow"
        ],
        "c": 0
      },
      {
        "q": "“potato” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "five",
          "kartoshka",
          "six",
          "seven"
        ],
        "c": 1
      },
      {
        "q": "“kartoshka” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "yellow",
          "potato",
          "blue",
          "green"
        ],
        "c": 1
      },
      {
        "q": "“osh” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "day",
          "rice pilaf",
          "juice",
          "tea"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “osh” ma’nosini bildiradi?",
        "a": [
          "one",
          "rice pilaf",
          "tomorrow",
          "yesterday"
        ],
        "c": 1
      },
      {
        "q": "“rice pilaf” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "eight",
          "osh",
          "six",
          "seven"
        ],
        "c": 1
      },
      {
        "q": "“osh” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "yellow",
          "white",
          "rice pilaf",
          "green"
        ],
        "c": 2
      },
      {
        "q": "“choy” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "night",
          "day",
          "tea",
          "juice"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “choy” ma’nosini bildiradi?",
        "a": [
          "tea",
          "one",
          "two",
          "yesterday"
        ],
        "c": 0
      },
      {
        "q": "“tea” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "choy",
          "eight",
          "nine",
          "seven"
        ],
        "c": 0
      },
      {
        "q": "“choy” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "black",
          "white",
          "tea",
          "yellow"
        ],
        "c": 2
      },
      {
        "q": "“sharbat” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "juice",
          "morning",
          "day",
          "night"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “sharbat” ma’nosini bildiradi?",
        "a": [
          "two",
          "three",
          "juice",
          "one"
        ],
        "c": 2
      },
      {
        "q": "“juice” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "ten",
          "sharbat",
          "eight",
          "nine"
        ],
        "c": 1
      },
      {
        "q": "“sharbat” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "black",
          "white",
          "big",
          "juice"
        ],
        "c": 3
      },
      {
        "q": "“kun” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "day",
          "evening",
          "morning",
          "night"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “kun” ma’nosini bildiradi?",
        "a": [
          "day",
          "four",
          "three",
          "two"
        ],
        "c": 0
      },
      {
        "q": "“day” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "nine",
          "ten",
          "kun",
          "red"
        ],
        "c": 2
      },
      {
        "q": "“kun” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "day",
          "small",
          "big",
          "black"
        ],
        "c": 0
      },
      {
        "q": "“tun” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "evening",
          "night",
          "morning",
          "today"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “tun” ma’nosini bildiradi?",
        "a": [
          "five",
          "three",
          "night",
          "four"
        ],
        "c": 2
      },
      {
        "q": "“night” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "blue",
          "red",
          "tun",
          "ten"
        ],
        "c": 2
      },
      {
        "q": "“tun” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "long",
          "small",
          "night",
          "big"
        ],
        "c": 2
      },
      {
        "q": "“ertalab” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "tomorrow",
          "today",
          "morning",
          "evening"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “ertalab” ma’nosini bildiradi?",
        "a": [
          "morning",
          "five",
          "six",
          "four"
        ],
        "c": 0
      },
      {
        "q": "“morning” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "red",
          "ertalab",
          "blue",
          "green"
        ],
        "c": 1
      },
      {
        "q": "“ertalab” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "long",
          "small",
          "short",
          "morning"
        ],
        "c": 3
      },
      {
        "q": "“kechqurun” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "evening",
          "yesterday",
          "tomorrow",
          "today"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “kechqurun” ma’nosini bildiradi?",
        "a": [
          "seven",
          "evening",
          "five",
          "six"
        ],
        "c": 1
      },
      {
        "q": "“evening” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "blue",
          "kechqurun",
          "yellow",
          "green"
        ],
        "c": 1
      },
      {
        "q": "“kechqurun” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "short",
          "good",
          "long",
          "evening"
        ],
        "c": 3
      },
      {
        "q": "“bugun” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "yesterday",
          "tomorrow",
          "one",
          "today"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “bugun” ma’nosini bildiradi?",
        "a": [
          "seven",
          "today",
          "six",
          "eight"
        ],
        "c": 1
      },
      {
        "q": "“today” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "yellow",
          "white",
          "green",
          "bugun"
        ],
        "c": 3
      },
      {
        "q": "“bugun” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "good",
          "older brother",
          "short",
          "today"
        ],
        "c": 3
      },
      {
        "q": "“ertaga” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "two",
          "yesterday",
          "one",
          "tomorrow"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “ertaga” ma’nosini bildiradi?",
        "a": [
          "eight",
          "seven",
          "tomorrow",
          "nine"
        ],
        "c": 2
      },
      {
        "q": "“tomorrow” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "black",
          "white",
          "ertaga",
          "yellow"
        ],
        "c": 2
      },
      {
        "q": "“ertaga” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "older brother",
          "older sister",
          "tomorrow",
          "good"
        ],
        "c": 2
      },
      {
        "q": "“kecha” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "yesterday",
          "three",
          "two",
          "one"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “kecha” ma’nosini bildiradi?",
        "a": [
          "nine",
          "ten",
          "yesterday",
          "eight"
        ],
        "c": 2
      },
      {
        "q": "“yesterday” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "black",
          "kecha",
          "big",
          "white"
        ],
        "c": 1
      },
      {
        "q": "“kecha” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "younger brother",
          "older sister",
          "older brother",
          "yesterday"
        ],
        "c": 3
      },
      {
        "q": "“bir” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "two",
          "one",
          "three",
          "four"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “bir” ma’nosini bildiradi?",
        "a": [
          "nine",
          "ten",
          "red",
          "one"
        ],
        "c": 3
      },
      {
        "q": "“one” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "bir",
          "black",
          "small",
          "big"
        ],
        "c": 0
      },
      {
        "q": "“bir” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "older sister",
          "younger sister",
          "younger brother",
          "one"
        ],
        "c": 3
      },
      {
        "q": "“ikki” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "five",
          "two",
          "three",
          "four"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “ikki” ma’nosini bildiradi?",
        "a": [
          "two",
          "red",
          "blue",
          "ten"
        ],
        "c": 0
      },
      {
        "q": "“two” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "ikki",
          "big",
          "small",
          "long"
        ],
        "c": 0
      },
      {
        "q": "“ikki” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "two",
          "house",
          "younger sister",
          "younger brother"
        ],
        "c": 0
      },
      {
        "q": "“uch” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "three",
          "four",
          "five",
          "six"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “uch” ma’nosini bildiradi?",
        "a": [
          "three",
          "red",
          "green",
          "blue"
        ],
        "c": 0
      },
      {
        "q": "“three” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "short",
          "uch",
          "long",
          "small"
        ],
        "c": 1
      },
      {
        "q": "“uch” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "younger sister",
          "room",
          "three",
          "house"
        ],
        "c": 2
      },
      {
        "q": "“to‘rt” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "seven",
          "four",
          "six",
          "five"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “to‘rt” ma’nosini bildiradi?",
        "a": [
          "four",
          "yellow",
          "green",
          "blue"
        ],
        "c": 0
      },
      {
        "q": "“four” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "short",
          "long",
          "good",
          "to‘rt"
        ],
        "c": 3
      },
      {
        "q": "“to‘rt” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "house",
          "four",
          "room",
          "door"
        ],
        "c": 1
      },
      {
        "q": "“besh” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "five",
          "six",
          "eight",
          "seven"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “besh” ma’nosini bildiradi?",
        "a": [
          "five",
          "green",
          "yellow",
          "white"
        ],
        "c": 0
      },
      {
        "q": "“five” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "besh",
          "short",
          "older brother",
          "good"
        ],
        "c": 0
      },
      {
        "q": "“besh” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "room",
          "five",
          "door",
          "window"
        ],
        "c": 1
      },
      {
        "q": "“olti” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "six",
          "seven",
          "nine",
          "eight"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “olti” ma’nosini bildiradi?",
        "a": [
          "white",
          "black",
          "yellow",
          "six"
        ],
        "c": 3
      },
      {
        "q": "“six” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "older sister",
          "good",
          "older brother",
          "olti"
        ],
        "c": 3
      },
      {
        "q": "“olti” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "door",
          "six",
          "table",
          "window"
        ],
        "c": 1
      },
      {
        "q": "“yetti” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "seven",
          "ten",
          "nine",
          "eight"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “yetti” ma’nosini bildiradi?",
        "a": [
          "seven",
          "white",
          "big",
          "black"
        ],
        "c": 0
      },
      {
        "q": "“seven” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "older brother",
          "younger brother",
          "yetti",
          "older sister"
        ],
        "c": 2
      },
      {
        "q": "“yetti” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "chair",
          "window",
          "table",
          "seven"
        ],
        "c": 3
      },
      {
        "q": "“sakkiz” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "ten",
          "eight",
          "nine",
          "red"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “sakkiz” ma’nosini bildiradi?",
        "a": [
          "eight",
          "small",
          "black",
          "big"
        ],
        "c": 0
      },
      {
        "q": "“eight” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "younger sister",
          "older sister",
          "younger brother",
          "sakkiz"
        ],
        "c": 3
      },
      {
        "q": "“sakkiz” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "table",
          "bed",
          "eight",
          "chair"
        ],
        "c": 2
      },
      {
        "q": "“to‘qqiz” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "nine",
          "red",
          "ten",
          "blue"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “to‘qqiz” ma’nosini bildiradi?",
        "a": [
          "nine",
          "small",
          "big",
          "long"
        ],
        "c": 0
      },
      {
        "q": "“nine” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "younger brother",
          "to‘qqiz",
          "younger sister",
          "house"
        ],
        "c": 1
      },
      {
        "q": "“to‘qqiz” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "bed",
          "nine",
          "chair",
          "water"
        ],
        "c": 1
      },
      {
        "q": "“o‘n” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "ten",
          "red",
          "green",
          "blue"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “o‘n” ma’nosini bildiradi?",
        "a": [
          "small",
          "short",
          "ten",
          "long"
        ],
        "c": 2
      },
      {
        "q": "“ten” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "room",
          "house",
          "o‘n",
          "younger sister"
        ],
        "c": 2
      },
      {
        "q": "“o‘n” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "ten",
          "bed",
          "water",
          "bread"
        ],
        "c": 0
      },
      {
        "q": "“qizil” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "red",
          "blue",
          "yellow",
          "green"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “qizil” ma’nosini bildiradi?",
        "a": [
          "red",
          "short",
          "long",
          "good"
        ],
        "c": 0
      },
      {
        "q": "“red” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "house",
          "qizil",
          "room",
          "door"
        ],
        "c": 1
      },
      {
        "q": "“qizil” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "bread",
          "red",
          "water",
          "milk"
        ],
        "c": 1
      },
      {
        "q": "“ko‘k” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "yellow",
          "white",
          "blue",
          "green"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “ko‘k” ma’nosini bildiradi?",
        "a": [
          "short",
          "good",
          "older brother",
          "blue"
        ],
        "c": 3
      },
      {
        "q": "“blue” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "window",
          "door",
          "room",
          "ko‘k"
        ],
        "c": 3
      },
      {
        "q": "“ko‘k” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "milk",
          "blue",
          "apple",
          "bread"
        ],
        "c": 1
      },
      {
        "q": "“yashil” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "yellow",
          "black",
          "green",
          "white"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “yashil” ma’nosini bildiradi?",
        "a": [
          "green",
          "older brother",
          "older sister",
          "good"
        ],
        "c": 0
      },
      {
        "q": "“green” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "door",
          "yashil",
          "window",
          "table"
        ],
        "c": 1
      },
      {
        "q": "“yashil” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "apple",
          "milk",
          "banana",
          "green"
        ],
        "c": 3
      },
      {
        "q": "“sariq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "black",
          "yellow",
          "big",
          "white"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “sariq” ma’nosini bildiradi?",
        "a": [
          "yellow",
          "younger brother",
          "older sister",
          "older brother"
        ],
        "c": 0
      },
      {
        "q": "“yellow” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "chair",
          "sariq",
          "window",
          "table"
        ],
        "c": 1
      },
      {
        "q": "“sariq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "grapes",
          "yellow",
          "apple",
          "banana"
        ],
        "c": 1
      },
      {
        "q": "“oq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "small",
          "white",
          "black",
          "big"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “oq” ma’nosini bildiradi?",
        "a": [
          "younger brother",
          "white",
          "older sister",
          "younger sister"
        ],
        "c": 1
      },
      {
        "q": "“white” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "table",
          "oq",
          "chair",
          "bed"
        ],
        "c": 1
      },
      {
        "q": "“oq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "carrot",
          "banana",
          "white",
          "grapes"
        ],
        "c": 2
      },
      {
        "q": "“qora” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "black",
          "big",
          "long",
          "small"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “qora” ma’nosini bildiradi?",
        "a": [
          "younger brother",
          "house",
          "black",
          "younger sister"
        ],
        "c": 2
      },
      {
        "q": "“black” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "chair",
          "water",
          "qora",
          "bed"
        ],
        "c": 2
      },
      {
        "q": "“qora” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "potato",
          "carrot",
          "black",
          "grapes"
        ],
        "c": 2
      },
      {
        "q": "“katta” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "short",
          "small",
          "big",
          "long"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “katta” ma’nosini bildiradi?",
        "a": [
          "younger sister",
          "big",
          "room",
          "house"
        ],
        "c": 1
      },
      {
        "q": "“big” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "katta",
          "water",
          "bread",
          "bed"
        ],
        "c": 0
      },
      {
        "q": "“katta” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "potato",
          "big",
          "rice pilaf",
          "carrot"
        ],
        "c": 1
      },
      {
        "q": "“kichik” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "long",
          "short",
          "small",
          "good"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “kichik” ma’nosini bildiradi?",
        "a": [
          "door",
          "house",
          "room",
          "small"
        ],
        "c": 3
      },
      {
        "q": "“small” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "water",
          "bread",
          "kichik",
          "milk"
        ],
        "c": 2
      },
      {
        "q": "“kichik” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "small",
          "rice pilaf",
          "potato",
          "tea"
        ],
        "c": 0
      },
      {
        "q": "“uzun” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "good",
          "long",
          "older brother",
          "short"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “uzun” ma’nosini bildiradi?",
        "a": [
          "door",
          "room",
          "window",
          "long"
        ],
        "c": 3
      },
      {
        "q": "“long” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "uzun",
          "apple",
          "milk",
          "bread"
        ],
        "c": 0
      },
      {
        "q": "“uzun” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "long",
          "rice pilaf",
          "tea",
          "juice"
        ],
        "c": 0
      },
      {
        "q": "“qisqa” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "older sister",
          "older brother",
          "good",
          "short"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “qisqa” ma’nosini bildiradi?",
        "a": [
          "short",
          "table",
          "door",
          "window"
        ],
        "c": 0
      },
      {
        "q": "“short” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "qisqa",
          "apple",
          "milk",
          "banana"
        ],
        "c": 0
      },
      {
        "q": "“qisqa” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "juice",
          "tea",
          "day",
          "short"
        ],
        "c": 3
      },
      {
        "q": "“yaxshi” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "older brother",
          "older sister",
          "good",
          "younger brother"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “yaxshi” ma’nosini bildiradi?",
        "a": [
          "chair",
          "window",
          "table",
          "good"
        ],
        "c": 3
      },
      {
        "q": "“good” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "banana",
          "grapes",
          "apple",
          "yaxshi"
        ],
        "c": 3
      },
      {
        "q": "“yaxshi” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "juice",
          "day",
          "good",
          "night"
        ],
        "c": 2
      }
    ]
  },
  "10": {
    "Rus tili": [
      {
        "q": "“sabzi” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "плов",
          "картофель",
          "морковь",
          "чай"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “sabzi” ma’nosini bildiradi?",
        "a": [
          "вечер",
          "завтра",
          "морковь",
          "сегодня"
        ],
        "c": 2
      },
      {
        "q": "“морковь” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "пять",
          "четыре",
          "sabzi",
          "шесть"
        ],
        "c": 2
      },
      {
        "q": "“sabzi” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "морковь",
          "синий",
          "красный",
          "зелёный"
        ],
        "c": 0
      },
      {
        "q": "“kartoshka” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "сок",
          "плов",
          "картофель",
          "чай"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “kartoshka” ma’nosini bildiradi?",
        "a": [
          "картофель",
          "сегодня",
          "вчера",
          "завтра"
        ],
        "c": 0
      },
      {
        "q": "“картофель” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "пять",
          "шесть",
          "семь",
          "kartoshka"
        ],
        "c": 3
      },
      {
        "q": "“kartoshka” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "жёлтый",
          "картофель",
          "зелёный",
          "синий"
        ],
        "c": 1
      },
      {
        "q": "“osh” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "плов",
          "день",
          "сок",
          "чай"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “osh” ma’nosini bildiradi?",
        "a": [
          "плов",
          "один",
          "вчера",
          "завтра"
        ],
        "c": 0
      },
      {
        "q": "“плов” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "восемь",
          "семь",
          "шесть",
          "osh"
        ],
        "c": 3
      },
      {
        "q": "“osh” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "плов",
          "зелёный",
          "жёлтый",
          "белый"
        ],
        "c": 0
      },
      {
        "q": "“choy” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "день",
          "чай",
          "ночь",
          "сок"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “choy” ma’nosini bildiradi?",
        "a": [
          "один",
          "чай",
          "два",
          "вчера"
        ],
        "c": 1
      },
      {
        "q": "“чай” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "восемь",
          "девять",
          "семь",
          "choy"
        ],
        "c": 3
      },
      {
        "q": "“choy” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "чай",
          "чёрный",
          "белый",
          "жёлтый"
        ],
        "c": 0
      },
      {
        "q": "“sharbat” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "сок",
          "день",
          "утро",
          "ночь"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “sharbat” ma’nosini bildiradi?",
        "a": [
          "три",
          "сок",
          "два",
          "один"
        ],
        "c": 1
      },
      {
        "q": "“сок” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "sharbat",
          "восемь",
          "десять",
          "девять"
        ],
        "c": 0
      },
      {
        "q": "“sharbat” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "белый",
          "чёрный",
          "большой",
          "сок"
        ],
        "c": 3
      },
      {
        "q": "“kun” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "ночь",
          "день",
          "вечер",
          "утро"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “kun” ma’nosini bildiradi?",
        "a": [
          "четыре",
          "три",
          "два",
          "день"
        ],
        "c": 3
      },
      {
        "q": "“день” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "десять",
          "kun",
          "красный",
          "девять"
        ],
        "c": 1
      },
      {
        "q": "“kun” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "день",
          "большой",
          "чёрный",
          "маленький"
        ],
        "c": 0
      },
      {
        "q": "“tun” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "сегодня",
          "ночь",
          "вечер",
          "утро"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “tun” ma’nosini bildiradi?",
        "a": [
          "четыре",
          "ночь",
          "пять",
          "три"
        ],
        "c": 1
      },
      {
        "q": "“ночь” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "tun",
          "десять",
          "красный",
          "синий"
        ],
        "c": 0
      },
      {
        "q": "“tun” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "длинный",
          "ночь",
          "маленький",
          "большой"
        ],
        "c": 1
      },
      {
        "q": "“ertalab” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "завтра",
          "утро",
          "сегодня",
          "вечер"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “ertalab” ma’nosini bildiradi?",
        "a": [
          "шесть",
          "утро",
          "пять",
          "четыре"
        ],
        "c": 1
      },
      {
        "q": "“утро” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "ertalab",
          "зелёный",
          "синий",
          "красный"
        ],
        "c": 0
      },
      {
        "q": "“ertalab” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "короткий",
          "длинный",
          "утро",
          "маленький"
        ],
        "c": 2
      },
      {
        "q": "“kechqurun” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "сегодня",
          "вчера",
          "вечер",
          "завтра"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “kechqurun” ma’nosini bildiradi?",
        "a": [
          "семь",
          "вечер",
          "шесть",
          "пять"
        ],
        "c": 1
      },
      {
        "q": "“вечер” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "kechqurun",
          "синий",
          "зелёный",
          "жёлтый"
        ],
        "c": 0
      },
      {
        "q": "“kechqurun” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "вечер",
          "короткий",
          "длинный",
          "хороший"
        ],
        "c": 0
      },
      {
        "q": "“bugun” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "один",
          "вчера",
          "завтра",
          "сегодня"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “bugun” ma’nosini bildiradi?",
        "a": [
          "восемь",
          "шесть",
          "семь",
          "сегодня"
        ],
        "c": 3
      },
      {
        "q": "“сегодня” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "белый",
          "жёлтый",
          "bugun",
          "зелёный"
        ],
        "c": 2
      },
      {
        "q": "“bugun” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "короткий",
          "плохой",
          "сегодня",
          "хороший"
        ],
        "c": 2
      },
      {
        "q": "“ertaga” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "завтра",
          "вчера",
          "один",
          "два"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “ertaga” ma’nosini bildiradi?",
        "a": [
          "восемь",
          "семь",
          "завтра",
          "девять"
        ],
        "c": 2
      },
      {
        "q": "“завтра” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "белый",
          "чёрный",
          "ertaga",
          "жёлтый"
        ],
        "c": 2
      },
      {
        "q": "“ertaga” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "красивый",
          "завтра",
          "хороший",
          "плохой"
        ],
        "c": 1
      },
      {
        "q": "“kecha” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "один",
          "два",
          "три",
          "вчера"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “kecha” ma’nosini bildiradi?",
        "a": [
          "восемь",
          "десять",
          "вчера",
          "девять"
        ],
        "c": 2
      },
      {
        "q": "“вчера” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "белый",
          "чёрный",
          "большой",
          "kecha"
        ],
        "c": 3
      },
      {
        "q": "“kecha” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "вчера",
          "плохой",
          "быстрый",
          "красивый"
        ],
        "c": 0
      },
      {
        "q": "“bir” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "три",
          "четыре",
          "два",
          "один"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “bir” ma’nosini bildiradi?",
        "a": [
          "красный",
          "девять",
          "десять",
          "один"
        ],
        "c": 3
      },
      {
        "q": "“один” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "чёрный",
          "маленький",
          "bir",
          "большой"
        ],
        "c": 2
      },
      {
        "q": "“bir” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "медленный",
          "красивый",
          "один",
          "быстрый"
        ],
        "c": 2
      },
      {
        "q": "“ikki” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "четыре",
          "пять",
          "три",
          "два"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “ikki” ma’nosini bildiradi?",
        "a": [
          "синий",
          "красный",
          "десять",
          "два"
        ],
        "c": 3
      },
      {
        "q": "“два” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "ikki",
          "большой",
          "маленький",
          "длинный"
        ],
        "c": 0
      },
      {
        "q": "“ikki” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "медленный",
          "бегать",
          "быстрый",
          "два"
        ],
        "c": 3
      },
      {
        "q": "“uch” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "три",
          "пять",
          "четыре",
          "шесть"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “uch” ma’nosini bildiradi?",
        "a": [
          "синий",
          "три",
          "красный",
          "зелёный"
        ],
        "c": 1
      },
      {
        "q": "“три” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "маленький",
          "uch",
          "короткий",
          "длинный"
        ],
        "c": 1
      },
      {
        "q": "“uch” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "медленный",
          "три",
          "бегать",
          "читать"
        ],
        "c": 1
      },
      {
        "q": "“to‘rt” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "шесть",
          "четыре",
          "семь",
          "пять"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “to‘rt” ma’nosini bildiradi?",
        "a": [
          "четыре",
          "зелёный",
          "жёлтый",
          "синий"
        ],
        "c": 0
      },
      {
        "q": "“четыре” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to‘rt",
          "короткий",
          "длинный",
          "хороший"
        ],
        "c": 0
      },
      {
        "q": "“to‘rt” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "четыре",
          "писать",
          "читать",
          "бегать"
        ],
        "c": 0
      },
      {
        "q": "“besh” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "семь",
          "восемь",
          "шесть",
          "пять"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “besh” ma’nosini bildiradi?",
        "a": [
          "пять",
          "белый",
          "жёлтый",
          "зелёный"
        ],
        "c": 0
      },
      {
        "q": "“пять” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "хороший",
          "короткий",
          "плохой",
          "besh"
        ],
        "c": 3
      },
      {
        "q": "“besh” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "читать",
          "говорить",
          "писать",
          "пять"
        ],
        "c": 3
      },
      {
        "q": "“olti” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "семь",
          "девять",
          "восемь",
          "шесть"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “olti” ma’nosini bildiradi?",
        "a": [
          "чёрный",
          "жёлтый",
          "белый",
          "шесть"
        ],
        "c": 3
      },
      {
        "q": "“шесть” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "красивый",
          "olti",
          "плохой",
          "хороший"
        ],
        "c": 1
      },
      {
        "q": "“olti” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "шесть",
          "говорить",
          "слушать",
          "писать"
        ],
        "c": 0
      },
      {
        "q": "“yetti” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "семь",
          "восемь",
          "девять",
          "десять"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “yetti” ma’nosini bildiradi?",
        "a": [
          "семь",
          "белый",
          "большой",
          "чёрный"
        ],
        "c": 0
      },
      {
        "q": "“семь” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "красивый",
          "быстрый",
          "плохой",
          "yetti"
        ],
        "c": 3
      },
      {
        "q": "“yetti” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "семь",
          "говорить",
          "слушать",
          "видеть"
        ],
        "c": 0
      },
      {
        "q": "“sakkiz” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "красный",
          "десять",
          "восемь",
          "девять"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “sakkiz” ma’nosini bildiradi?",
        "a": [
          "чёрный",
          "восемь",
          "маленький",
          "большой"
        ],
        "c": 1
      },
      {
        "q": "“восемь” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "sakkiz",
          "медленный",
          "быстрый",
          "красивый"
        ],
        "c": 0
      },
      {
        "q": "“sakkiz” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "восемь",
          "видеть",
          "слушать",
          "идти"
        ],
        "c": 0
      },
      {
        "q": "“to‘qqiz” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "красный",
          "синий",
          "десять",
          "девять"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “to‘qqiz” ma’nosini bildiradi?",
        "a": [
          "маленький",
          "длинный",
          "большой",
          "девять"
        ],
        "c": 3
      },
      {
        "q": "“девять” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "быстрый",
          "бегать",
          "медленный",
          "to‘qqiz"
        ],
        "c": 3
      },
      {
        "q": "“to‘qqiz” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "видеть",
          "идти",
          "девять",
          "приходить"
        ],
        "c": 2
      },
      {
        "q": "“o‘n” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "синий",
          "красный",
          "зелёный",
          "десять"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “o‘n” ma’nosini bildiradi?",
        "a": [
          "короткий",
          "маленький",
          "десять",
          "длинный"
        ],
        "c": 2
      },
      {
        "q": "“десять” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "медленный",
          "бегать",
          "читать",
          "o‘n"
        ],
        "c": 3
      },
      {
        "q": "“o‘n” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "есть",
          "десять",
          "идти",
          "приходить"
        ],
        "c": 1
      },
      {
        "q": "“qizil” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "синий",
          "красный",
          "зелёный",
          "жёлтый"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “qizil” ma’nosini bildiradi?",
        "a": [
          "хороший",
          "красный",
          "длинный",
          "короткий"
        ],
        "c": 1
      },
      {
        "q": "“красный” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "бегать",
          "писать",
          "читать",
          "qizil"
        ],
        "c": 3
      },
      {
        "q": "“qizil” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "приходить",
          "пить",
          "красный",
          "есть"
        ],
        "c": 2
      },
      {
        "q": "“ko‘k” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "синий",
          "жёлтый",
          "зелёный",
          "белый"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “ko‘k” ma’nosini bildiradi?",
        "a": [
          "хороший",
          "плохой",
          "короткий",
          "синий"
        ],
        "c": 3
      },
      {
        "q": "“синий” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "говорить",
          "писать",
          "читать",
          "ko‘k"
        ],
        "c": 3
      },
      {
        "q": "“ko‘k” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "пить",
          "спать",
          "есть",
          "синий"
        ],
        "c": 3
      },
      {
        "q": "“yashil” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "белый",
          "чёрный",
          "зелёный",
          "жёлтый"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “yashil” ma’nosini bildiradi?",
        "a": [
          "красивый",
          "зелёный",
          "плохой",
          "хороший"
        ],
        "c": 1
      },
      {
        "q": "“зелёный” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "yashil",
          "писать",
          "слушать",
          "говорить"
        ],
        "c": 0
      },
      {
        "q": "“yashil” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "спать",
          "зелёный",
          "играть",
          "пить"
        ],
        "c": 1
      },
      {
        "q": "“sariq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "белый",
          "большой",
          "чёрный",
          "жёлтый"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “sariq” ma’nosini bildiradi?",
        "a": [
          "красивый",
          "быстрый",
          "жёлтый",
          "плохой"
        ],
        "c": 2
      },
      {
        "q": "“жёлтый” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "sariq",
          "видеть",
          "говорить",
          "слушать"
        ],
        "c": 0
      },
      {
        "q": "“sariq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "жёлтый",
          "кошка",
          "играть",
          "спать"
        ],
        "c": 0
      },
      {
        "q": "“oq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "маленький",
          "большой",
          "чёрный",
          "белый"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “oq” ma’nosini bildiradi?",
        "a": [
          "быстрый",
          "красивый",
          "медленный",
          "белый"
        ],
        "c": 3
      },
      {
        "q": "“белый” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "видеть",
          "идти",
          "слушать",
          "oq"
        ],
        "c": 3
      },
      {
        "q": "“oq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "белый",
          "кошка",
          "играть",
          "морковь"
        ],
        "c": 0
      },
      {
        "q": "“qora” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "маленький",
          "большой",
          "длинный",
          "чёрный"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “qora” ma’nosini bildiradi?",
        "a": [
          "чёрный",
          "быстрый",
          "медленный",
          "бегать"
        ],
        "c": 0
      },
      {
        "q": "“чёрный” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "идти",
          "приходить",
          "видеть",
          "qora"
        ],
        "c": 3
      },
      {
        "q": "“qora” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "кошка",
          "чёрный",
          "морковь",
          "картофель"
        ],
        "c": 1
      },
      {
        "q": "“katta” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "большой",
          "маленький",
          "длинный",
          "короткий"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “katta” ma’nosini bildiradi?",
        "a": [
          "большой",
          "медленный",
          "бегать",
          "читать"
        ],
        "c": 0
      },
      {
        "q": "“большой” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "идти",
          "приходить",
          "есть",
          "katta"
        ],
        "c": 3
      },
      {
        "q": "“katta” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "картофель",
          "плов",
          "морковь",
          "большой"
        ],
        "c": 3
      },
      {
        "q": "“kichik” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "длинный",
          "хороший",
          "короткий",
          "маленький"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “kichik” ma’nosini bildiradi?",
        "a": [
          "маленький",
          "читать",
          "бегать",
          "писать"
        ],
        "c": 0
      },
      {
        "q": "“маленький” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "есть",
          "пить",
          "приходить",
          "kichik"
        ],
        "c": 3
      },
      {
        "q": "“kichik” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "картофель",
          "маленький",
          "плов",
          "чай"
        ],
        "c": 1
      },
      {
        "q": "“uzun” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "плохой",
          "длинный",
          "хороший",
          "короткий"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “uzun” ma’nosini bildiradi?",
        "a": [
          "читать",
          "говорить",
          "длинный",
          "писать"
        ],
        "c": 2
      },
      {
        "q": "“длинный” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "спать",
          "есть",
          "пить",
          "uzun"
        ],
        "c": 3
      },
      {
        "q": "“uzun” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "чай",
          "сок",
          "длинный",
          "плов"
        ],
        "c": 2
      },
      {
        "q": "“qisqa” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "красивый",
          "хороший",
          "плохой",
          "короткий"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “qisqa” ma’nosini bildiradi?",
        "a": [
          "слушать",
          "писать",
          "говорить",
          "короткий"
        ],
        "c": 3
      },
      {
        "q": "“короткий” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "пить",
          "qisqa",
          "играть",
          "спать"
        ],
        "c": 1
      },
      {
        "q": "“qisqa” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "день",
          "короткий",
          "чай",
          "сок"
        ],
        "c": 1
      },
      {
        "q": "“yaxshi” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "хороший",
          "быстрый",
          "плохой",
          "красивый"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “yaxshi” ma’nosini bildiradi?",
        "a": [
          "хороший",
          "говорить",
          "видеть",
          "слушать"
        ],
        "c": 0
      },
      {
        "q": "“хороший” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "кошка",
          "играть",
          "спать",
          "yaxshi"
        ],
        "c": 3
      },
      {
        "q": "“yaxshi” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "ночь",
          "сок",
          "хороший",
          "день"
        ],
        "c": 2
      },
      {
        "q": "“yomon” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "красивый",
          "медленный",
          "плохой",
          "быстрый"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “yomon” ma’nosini bildiradi?",
        "a": [
          "идти",
          "слушать",
          "видеть",
          "плохой"
        ],
        "c": 3
      },
      {
        "q": "“плохой” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "кошка",
          "морковь",
          "играть",
          "yomon"
        ],
        "c": 3
      },
      {
        "q": "“yomon” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "день",
          "плохой",
          "утро",
          "ночь"
        ],
        "c": 1
      },
      {
        "q": "“chiroyli” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "бегать",
          "медленный",
          "красивый",
          "быстрый"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “chiroyli” ma’nosini bildiradi?",
        "a": [
          "красивый",
          "видеть",
          "идти",
          "приходить"
        ],
        "c": 0
      },
      {
        "q": "“красивый” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "chiroyli",
          "картофель",
          "морковь",
          "кошка"
        ],
        "c": 0
      },
      {
        "q": "“chiroyli” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "красивый",
          "ночь",
          "утро",
          "вечер"
        ],
        "c": 0
      },
      {
        "q": "“tez” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "бегать",
          "читать",
          "быстрый",
          "медленный"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “tez” ma’nosini bildiradi?",
        "a": [
          "быстрый",
          "есть",
          "идти",
          "приходить"
        ],
        "c": 0
      },
      {
        "q": "“быстрый” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "плов",
          "картофель",
          "tez",
          "морковь"
        ],
        "c": 2
      },
      {
        "q": "“tez” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "утро",
          "быстрый",
          "вечер",
          "сегодня"
        ],
        "c": 1
      },
      {
        "q": "“sekin” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "читать",
          "бегать",
          "медленный",
          "писать"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “sekin” ma’nosini bildiradi?",
        "a": [
          "есть",
          "приходить",
          "пить",
          "медленный"
        ],
        "c": 3
      },
      {
        "q": "“медленный” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "плов",
          "sekin",
          "картофель",
          "чай"
        ],
        "c": 1
      },
      {
        "q": "“sekin” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "сегодня",
          "медленный",
          "вечер",
          "завтра"
        ],
        "c": 1
      },
      {
        "q": "“yugurmoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "читать",
          "писать",
          "говорить",
          "бегать"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “yugurmoq” ma’nosini bildiradi?",
        "a": [
          "пить",
          "бегать",
          "есть",
          "спать"
        ],
        "c": 1
      },
      {
        "q": "“бегать” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "чай",
          "плов",
          "сок",
          "yugurmoq"
        ],
        "c": 3
      },
      {
        "q": "“yugurmoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "вчера",
          "сегодня",
          "бегать",
          "завтра"
        ],
        "c": 2
      },
      {
        "q": "“o‘qimoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "говорить",
          "слушать",
          "читать",
          "писать"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “o‘qimoq” ma’nosini bildiradi?",
        "a": [
          "играть",
          "читать",
          "спать",
          "пить"
        ],
        "c": 1
      },
      {
        "q": "“читать” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "сок",
          "чай",
          "день",
          "o‘qimoq"
        ],
        "c": 3
      },
      {
        "q": "“o‘qimoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "вчера",
          "один",
          "читать",
          "завтра"
        ],
        "c": 2
      },
      {
        "q": "“yozmoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "говорить",
          "слушать",
          "видеть",
          "писать"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “yozmoq” ma’nosini bildiradi?",
        "a": [
          "спать",
          "писать",
          "кошка",
          "играть"
        ],
        "c": 1
      },
      {
        "q": "“писать” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "ночь",
          "yozmoq",
          "сок",
          "день"
        ],
        "c": 1
      },
      {
        "q": "“yozmoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "один",
          "писать",
          "два",
          "вчера"
        ],
        "c": 1
      },
      {
        "q": "“gapirmoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "видеть",
          "идти",
          "слушать",
          "говорить"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “gapirmoq” ma’nosini bildiradi?",
        "a": [
          "морковь",
          "говорить",
          "играть",
          "кошка"
        ],
        "c": 1
      },
      {
        "q": "“говорить” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "утро",
          "день",
          "ночь",
          "gapirmoq"
        ],
        "c": 3
      },
      {
        "q": "“gapirmoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "три",
          "один",
          "говорить",
          "два"
        ],
        "c": 2
      },
      {
        "q": "“tinglamoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "приходить",
          "слушать",
          "видеть",
          "идти"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “tinglamoq” ma’nosini bildiradi?",
        "a": [
          "морковь",
          "кошка",
          "слушать",
          "картофель"
        ],
        "c": 2
      },
      {
        "q": "“слушать” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "tinglamoq",
          "утро",
          "вечер",
          "ночь"
        ],
        "c": 0
      },
      {
        "q": "“tinglamoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "два",
          "три",
          "четыре",
          "слушать"
        ],
        "c": 3
      },
      {
        "q": "“ko‘rmoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "есть",
          "идти",
          "видеть",
          "приходить"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “ko‘rmoq” ma’nosini bildiradi?",
        "a": [
          "видеть",
          "плов",
          "картофель",
          "морковь"
        ],
        "c": 0
      },
      {
        "q": "“видеть” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "ko‘rmoq",
          "вечер",
          "утро",
          "сегодня"
        ],
        "c": 0
      },
      {
        "q": "“ko‘rmoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "три",
          "пять",
          "четыре",
          "видеть"
        ],
        "c": 3
      },
      {
        "q": "“bormoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "идти",
          "пить",
          "есть",
          "приходить"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “bormoq” ma’nosini bildiradi?",
        "a": [
          "чай",
          "картофель",
          "идти",
          "плов"
        ],
        "c": 2
      },
      {
        "q": "“идти” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "bormoq",
          "вечер",
          "завтра",
          "сегодня"
        ],
        "c": 0
      },
      {
        "q": "“bormoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "шесть",
          "идти",
          "четыре",
          "пять"
        ],
        "c": 1
      },
      {
        "q": "“kelmoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "приходить",
          "пить",
          "есть",
          "спать"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “kelmoq” ma’nosini bildiradi?",
        "a": [
          "чай",
          "приходить",
          "плов",
          "сок"
        ],
        "c": 1
      },
      {
        "q": "“приходить” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "вчера",
          "сегодня",
          "завтра",
          "kelmoq"
        ],
        "c": 3
      },
      {
        "q": "“kelmoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "приходить",
          "семь",
          "шесть",
          "пять"
        ],
        "c": 0
      },
      {
        "q": "“yemoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "пить",
          "есть",
          "играть",
          "спать"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “yemoq” ma’nosini bildiradi?",
        "a": [
          "сок",
          "есть",
          "день",
          "чай"
        ],
        "c": 1
      },
      {
        "q": "“есть” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "вчера",
          "один",
          "завтра",
          "yemoq"
        ],
        "c": 3
      },
      {
        "q": "“yemoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "есть",
          "восемь",
          "шесть",
          "семь"
        ],
        "c": 0
      },
      {
        "q": "“ichmoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "пить",
          "спать",
          "играть",
          "кошка"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “ichmoq” ma’nosini bildiradi?",
        "a": [
          "сок",
          "ночь",
          "пить",
          "день"
        ],
        "c": 2
      },
      {
        "q": "“пить” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "вчера",
          "два",
          "один",
          "ichmoq"
        ],
        "c": 3
      },
      {
        "q": "“ichmoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "пить",
          "девять",
          "восемь",
          "семь"
        ],
        "c": 0
      },
      {
        "q": "“uxlamoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "морковь",
          "кошка",
          "играть",
          "спать"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “uxlamoq” ma’nosini bildiradi?",
        "a": [
          "ночь",
          "спать",
          "день",
          "утро"
        ],
        "c": 1
      },
      {
        "q": "“спать” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "два",
          "три",
          "uxlamoq",
          "один"
        ],
        "c": 2
      },
      {
        "q": "“uxlamoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "десять",
          "девять",
          "восемь",
          "спать"
        ],
        "c": 3
      },
      {
        "q": "“o‘ynamoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "кошка",
          "картофель",
          "играть",
          "морковь"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “o‘ynamoq” ma’nosini bildiradi?",
        "a": [
          "играть",
          "ночь",
          "вечер",
          "утро"
        ],
        "c": 0
      },
      {
        "q": "“играть” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "два",
          "o‘ynamoq",
          "три",
          "четыре"
        ],
        "c": 1
      },
      {
        "q": "“o‘ynamoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "десять",
          "играть",
          "красный",
          "девять"
        ],
        "c": 1
      },
      {
        "q": "“mushuk” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "кошка",
          "плов",
          "морковь",
          "картофель"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “mushuk” ma’nosini bildiradi?",
        "a": [
          "кошка",
          "сегодня",
          "вечер",
          "утро"
        ],
        "c": 0
      },
      {
        "q": "“кошка” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "четыре",
          "mushuk",
          "три",
          "пять"
        ],
        "c": 1
      },
      {
        "q": "“mushuk” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "красный",
          "синий",
          "десять",
          "кошка"
        ],
        "c": 3
      }
    ],
    "Ingliz tili": [
      {
        "q": "“sabzi” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "rice pilaf",
          "tea",
          "potato",
          "carrot"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “sabzi” ma’nosini bildiradi?",
        "a": [
          "carrot",
          "today",
          "tomorrow",
          "evening"
        ],
        "c": 0
      },
      {
        "q": "“carrot” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "four",
          "six",
          "five",
          "sabzi"
        ],
        "c": 3
      },
      {
        "q": "“sabzi” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "red",
          "blue",
          "green",
          "carrot"
        ],
        "c": 3
      },
      {
        "q": "“kartoshka” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "tea",
          "potato",
          "juice",
          "rice pilaf"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “kartoshka” ma’nosini bildiradi?",
        "a": [
          "yesterday",
          "tomorrow",
          "today",
          "potato"
        ],
        "c": 3
      },
      {
        "q": "“potato” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "five",
          "kartoshka",
          "seven",
          "six"
        ],
        "c": 1
      },
      {
        "q": "“kartoshka” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "yellow",
          "blue",
          "potato",
          "green"
        ],
        "c": 2
      },
      {
        "q": "“osh” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "juice",
          "rice pilaf",
          "tea",
          "day"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “osh” ma’nosini bildiradi?",
        "a": [
          "tomorrow",
          "rice pilaf",
          "yesterday",
          "one"
        ],
        "c": 1
      },
      {
        "q": "“rice pilaf” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "six",
          "seven",
          "osh",
          "eight"
        ],
        "c": 2
      },
      {
        "q": "“osh” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "rice pilaf",
          "green",
          "white",
          "yellow"
        ],
        "c": 0
      },
      {
        "q": "“choy” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "night",
          "tea",
          "day",
          "juice"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “choy” ma’nosini bildiradi?",
        "a": [
          "yesterday",
          "one",
          "tea",
          "two"
        ],
        "c": 2
      },
      {
        "q": "“tea” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "eight",
          "seven",
          "choy",
          "nine"
        ],
        "c": 2
      },
      {
        "q": "“choy” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "tea",
          "white",
          "black",
          "yellow"
        ],
        "c": 0
      },
      {
        "q": "“sharbat” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "day",
          "juice",
          "night",
          "morning"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “sharbat” ma’nosini bildiradi?",
        "a": [
          "two",
          "three",
          "one",
          "juice"
        ],
        "c": 3
      },
      {
        "q": "“juice” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "sharbat",
          "ten",
          "nine",
          "eight"
        ],
        "c": 0
      },
      {
        "q": "“sharbat” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "juice",
          "big",
          "black",
          "white"
        ],
        "c": 0
      },
      {
        "q": "“kun” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "evening",
          "night",
          "morning",
          "day"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “kun” ma’nosini bildiradi?",
        "a": [
          "two",
          "day",
          "four",
          "three"
        ],
        "c": 1
      },
      {
        "q": "“day” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "kun",
          "red",
          "ten",
          "nine"
        ],
        "c": 0
      },
      {
        "q": "“kun” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "black",
          "day",
          "small",
          "big"
        ],
        "c": 1
      },
      {
        "q": "“tun” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "evening",
          "morning",
          "today",
          "night"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “tun” ma’nosini bildiradi?",
        "a": [
          "night",
          "five",
          "three",
          "four"
        ],
        "c": 0
      },
      {
        "q": "“night” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "tun",
          "red",
          "ten",
          "blue"
        ],
        "c": 0
      },
      {
        "q": "“tun” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "long",
          "big",
          "small",
          "night"
        ],
        "c": 3
      },
      {
        "q": "“ertalab” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "evening",
          "today",
          "morning",
          "tomorrow"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “ertalab” ma’nosini bildiradi?",
        "a": [
          "six",
          "four",
          "five",
          "morning"
        ],
        "c": 3
      },
      {
        "q": "“morning” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "ertalab",
          "blue",
          "red",
          "green"
        ],
        "c": 0
      },
      {
        "q": "“ertalab” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "morning",
          "small",
          "short",
          "long"
        ],
        "c": 0
      },
      {
        "q": "“kechqurun” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "evening",
          "yesterday",
          "tomorrow",
          "today"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “kechqurun” ma’nosini bildiradi?",
        "a": [
          "five",
          "six",
          "seven",
          "evening"
        ],
        "c": 3
      },
      {
        "q": "“evening” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "green",
          "blue",
          "yellow",
          "kechqurun"
        ],
        "c": 3
      },
      {
        "q": "“kechqurun” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "long",
          "evening",
          "short",
          "good"
        ],
        "c": 1
      },
      {
        "q": "“bugun” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "yesterday",
          "tomorrow",
          "today",
          "one"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “bugun” ma’nosini bildiradi?",
        "a": [
          "eight",
          "seven",
          "six",
          "today"
        ],
        "c": 3
      },
      {
        "q": "“today” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "white",
          "yellow",
          "green",
          "bugun"
        ],
        "c": 3
      },
      {
        "q": "“bugun” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "today",
          "good",
          "short",
          "bad"
        ],
        "c": 0
      },
      {
        "q": "“ertaga” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "tomorrow",
          "yesterday",
          "two",
          "one"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “ertaga” ma’nosini bildiradi?",
        "a": [
          "eight",
          "nine",
          "tomorrow",
          "seven"
        ],
        "c": 2
      },
      {
        "q": "“tomorrow” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "ertaga",
          "black",
          "yellow",
          "white"
        ],
        "c": 0
      },
      {
        "q": "“ertaga” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "good",
          "bad",
          "beautiful",
          "tomorrow"
        ],
        "c": 3
      },
      {
        "q": "“kecha” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "two",
          "yesterday",
          "three",
          "one"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “kecha” ma’nosini bildiradi?",
        "a": [
          "nine",
          "yesterday",
          "eight",
          "ten"
        ],
        "c": 1
      },
      {
        "q": "“yesterday” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "black",
          "kecha",
          "big",
          "white"
        ],
        "c": 1
      },
      {
        "q": "“kecha” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "yesterday",
          "beautiful",
          "fast",
          "bad"
        ],
        "c": 0
      },
      {
        "q": "“bir” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "four",
          "one",
          "two",
          "three"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “bir” ma’nosini bildiradi?",
        "a": [
          "red",
          "one",
          "nine",
          "ten"
        ],
        "c": 1
      },
      {
        "q": "“one” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "black",
          "small",
          "bir",
          "big"
        ],
        "c": 2
      },
      {
        "q": "“bir” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "one",
          "slow",
          "fast",
          "beautiful"
        ],
        "c": 0
      },
      {
        "q": "“ikki” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "three",
          "four",
          "five",
          "two"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “ikki” ma’nosini bildiradi?",
        "a": [
          "red",
          "blue",
          "ten",
          "two"
        ],
        "c": 3
      },
      {
        "q": "“two” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "big",
          "small",
          "ikki",
          "long"
        ],
        "c": 2
      },
      {
        "q": "“ikki” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "two",
          "to run",
          "fast",
          "slow"
        ],
        "c": 0
      },
      {
        "q": "“uch” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "four",
          "three",
          "six",
          "five"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “uch” ma’nosini bildiradi?",
        "a": [
          "green",
          "red",
          "three",
          "blue"
        ],
        "c": 2
      },
      {
        "q": "“three” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "long",
          "uch",
          "small",
          "short"
        ],
        "c": 1
      },
      {
        "q": "“uch” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "three",
          "slow",
          "to run",
          "to read"
        ],
        "c": 0
      },
      {
        "q": "“to‘rt” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "six",
          "seven",
          "four",
          "five"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “to‘rt” ma’nosini bildiradi?",
        "a": [
          "green",
          "four",
          "blue",
          "yellow"
        ],
        "c": 1
      },
      {
        "q": "“four” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "good",
          "to‘rt",
          "short",
          "long"
        ],
        "c": 1
      },
      {
        "q": "“to‘rt” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to write",
          "to read",
          "to run",
          "four"
        ],
        "c": 3
      },
      {
        "q": "“besh” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "six",
          "seven",
          "five",
          "eight"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “besh” ma’nosini bildiradi?",
        "a": [
          "five",
          "white",
          "yellow",
          "green"
        ],
        "c": 0
      },
      {
        "q": "“five” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "besh",
          "short",
          "bad",
          "good"
        ],
        "c": 0
      },
      {
        "q": "“besh” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to write",
          "five",
          "to read",
          "to speak"
        ],
        "c": 1
      },
      {
        "q": "“olti” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "six",
          "eight",
          "seven",
          "nine"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “olti” ma’nosini bildiradi?",
        "a": [
          "six",
          "yellow",
          "black",
          "white"
        ],
        "c": 0
      },
      {
        "q": "“six” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "bad",
          "beautiful",
          "olti",
          "good"
        ],
        "c": 2
      },
      {
        "q": "“olti” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to speak",
          "to listen",
          "six",
          "to write"
        ],
        "c": 2
      },
      {
        "q": "“yetti” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "seven",
          "ten",
          "eight",
          "nine"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “yetti” ma’nosini bildiradi?",
        "a": [
          "big",
          "seven",
          "black",
          "white"
        ],
        "c": 1
      },
      {
        "q": "“seven” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "beautiful",
          "bad",
          "fast",
          "yetti"
        ],
        "c": 3
      },
      {
        "q": "“yetti” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to speak",
          "to see",
          "to listen",
          "seven"
        ],
        "c": 3
      },
      {
        "q": "“sakkiz” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "eight",
          "red",
          "ten",
          "nine"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “sakkiz” ma’nosini bildiradi?",
        "a": [
          "black",
          "big",
          "eight",
          "small"
        ],
        "c": 2
      },
      {
        "q": "“eight” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "sakkiz",
          "slow",
          "fast",
          "beautiful"
        ],
        "c": 0
      },
      {
        "q": "“sakkiz” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "eight",
          "to listen",
          "to see",
          "to go"
        ],
        "c": 0
      },
      {
        "q": "“to‘qqiz” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "ten",
          "nine",
          "blue",
          "red"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “to‘qqiz” ma’nosini bildiradi?",
        "a": [
          "big",
          "nine",
          "small",
          "long"
        ],
        "c": 1
      },
      {
        "q": "“nine” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "slow",
          "to run",
          "to‘qqiz",
          "fast"
        ],
        "c": 2
      },
      {
        "q": "“to‘qqiz” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "nine",
          "to go",
          "to see",
          "to come"
        ],
        "c": 0
      },
      {
        "q": "“o‘n” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "blue",
          "ten",
          "green",
          "red"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “o‘n” ma’nosini bildiradi?",
        "a": [
          "short",
          "long",
          "small",
          "ten"
        ],
        "c": 3
      },
      {
        "q": "“ten” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to run",
          "slow",
          "o‘n",
          "to read"
        ],
        "c": 2
      },
      {
        "q": "“o‘n” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to come",
          "ten",
          "to eat",
          "to go"
        ],
        "c": 1
      },
      {
        "q": "“qizil” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "green",
          "blue",
          "yellow",
          "red"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “qizil” ma’nosini bildiradi?",
        "a": [
          "short",
          "red",
          "long",
          "good"
        ],
        "c": 1
      },
      {
        "q": "“red” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to write",
          "to read",
          "qizil",
          "to run"
        ],
        "c": 2
      },
      {
        "q": "“qizil” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to eat",
          "to come",
          "red",
          "to drink"
        ],
        "c": 2
      },
      {
        "q": "“ko‘k” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "white",
          "blue",
          "green",
          "yellow"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “ko‘k” ma’nosini bildiradi?",
        "a": [
          "blue",
          "good",
          "short",
          "bad"
        ],
        "c": 0
      },
      {
        "q": "“blue” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to read",
          "to write",
          "to speak",
          "ko‘k"
        ],
        "c": 3
      },
      {
        "q": "“ko‘k” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "blue",
          "to drink",
          "to sleep",
          "to eat"
        ],
        "c": 0
      },
      {
        "q": "“yashil” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "yellow",
          "black",
          "white",
          "green"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “yashil” ma’nosini bildiradi?",
        "a": [
          "good",
          "green",
          "bad",
          "beautiful"
        ],
        "c": 1
      },
      {
        "q": "“green” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to listen",
          "to write",
          "yashil",
          "to speak"
        ],
        "c": 2
      },
      {
        "q": "“yashil” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "green",
          "to sleep",
          "to drink",
          "to play"
        ],
        "c": 0
      },
      {
        "q": "“sariq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "black",
          "yellow",
          "white",
          "big"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “sariq” ma’nosini bildiradi?",
        "a": [
          "bad",
          "fast",
          "yellow",
          "beautiful"
        ],
        "c": 2
      },
      {
        "q": "“yellow” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to speak",
          "to listen",
          "to see",
          "sariq"
        ],
        "c": 3
      },
      {
        "q": "“sariq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to play",
          "to sleep",
          "cat",
          "yellow"
        ],
        "c": 3
      },
      {
        "q": "“oq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "white",
          "small",
          "black",
          "big"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “oq” ma’nosini bildiradi?",
        "a": [
          "white",
          "fast",
          "slow",
          "beautiful"
        ],
        "c": 0
      },
      {
        "q": "“white” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to go",
          "to see",
          "to listen",
          "oq"
        ],
        "c": 3
      },
      {
        "q": "“oq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "cat",
          "carrot",
          "white",
          "to play"
        ],
        "c": 2
      },
      {
        "q": "“qora” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "small",
          "long",
          "big",
          "black"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “qora” ma’nosini bildiradi?",
        "a": [
          "to run",
          "fast",
          "slow",
          "black"
        ],
        "c": 3
      },
      {
        "q": "“black” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to see",
          "to come",
          "to go",
          "qora"
        ],
        "c": 3
      },
      {
        "q": "“qora” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "potato",
          "cat",
          "carrot",
          "black"
        ],
        "c": 3
      },
      {
        "q": "“katta” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "short",
          "big",
          "small",
          "long"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “katta” ma’nosini bildiradi?",
        "a": [
          "to read",
          "to run",
          "slow",
          "big"
        ],
        "c": 3
      },
      {
        "q": "“big” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to go",
          "to come",
          "to eat",
          "katta"
        ],
        "c": 3
      },
      {
        "q": "“katta” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "carrot",
          "big",
          "rice pilaf",
          "potato"
        ],
        "c": 1
      },
      {
        "q": "“kichik” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "long",
          "good",
          "short",
          "small"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “kichik” ma’nosini bildiradi?",
        "a": [
          "small",
          "to run",
          "to read",
          "to write"
        ],
        "c": 0
      },
      {
        "q": "“small” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to eat",
          "to come",
          "kichik",
          "to drink"
        ],
        "c": 2
      },
      {
        "q": "“kichik” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "potato",
          "tea",
          "small",
          "rice pilaf"
        ],
        "c": 2
      },
      {
        "q": "“uzun” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "good",
          "long",
          "short",
          "bad"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “uzun” ma’nosini bildiradi?",
        "a": [
          "to write",
          "long",
          "to read",
          "to speak"
        ],
        "c": 1
      },
      {
        "q": "“long” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "uzun",
          "to sleep",
          "to eat",
          "to drink"
        ],
        "c": 0
      },
      {
        "q": "“uzun” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "tea",
          "juice",
          "rice pilaf",
          "long"
        ],
        "c": 3
      },
      {
        "q": "“qisqa” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "short",
          "bad",
          "good",
          "beautiful"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “qisqa” ma’nosini bildiradi?",
        "a": [
          "short",
          "to speak",
          "to write",
          "to listen"
        ],
        "c": 0
      },
      {
        "q": "“short” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "qisqa",
          "to sleep",
          "to play",
          "to drink"
        ],
        "c": 0
      },
      {
        "q": "“qisqa” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "juice",
          "tea",
          "day",
          "short"
        ],
        "c": 3
      },
      {
        "q": "“yaxshi” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "fast",
          "good",
          "beautiful",
          "bad"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “yaxshi” ma’nosini bildiradi?",
        "a": [
          "to see",
          "to speak",
          "to listen",
          "good"
        ],
        "c": 3
      },
      {
        "q": "“good” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to play",
          "yaxshi",
          "cat",
          "to sleep"
        ],
        "c": 1
      },
      {
        "q": "“yaxshi” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "day",
          "juice",
          "night",
          "good"
        ],
        "c": 3
      },
      {
        "q": "“yomon” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "fast",
          "slow",
          "bad",
          "beautiful"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “yomon” ma’nosini bildiradi?",
        "a": [
          "to listen",
          "to go",
          "to see",
          "bad"
        ],
        "c": 3
      },
      {
        "q": "“bad” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to play",
          "cat",
          "carrot",
          "yomon"
        ],
        "c": 3
      },
      {
        "q": "“yomon” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "morning",
          "bad",
          "night",
          "day"
        ],
        "c": 1
      },
      {
        "q": "“chiroyli” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "slow",
          "fast",
          "beautiful",
          "to run"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “chiroyli” ma’nosini bildiradi?",
        "a": [
          "to come",
          "to go",
          "to see",
          "beautiful"
        ],
        "c": 3
      },
      {
        "q": "“beautiful” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "cat",
          "potato",
          "carrot",
          "chiroyli"
        ],
        "c": 3
      },
      {
        "q": "“chiroyli” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "morning",
          "beautiful",
          "night",
          "evening"
        ],
        "c": 1
      },
      {
        "q": "“tez” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to read",
          "fast",
          "slow",
          "to run"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “tez” ma’nosini bildiradi?",
        "a": [
          "to eat",
          "to go",
          "to come",
          "fast"
        ],
        "c": 3
      },
      {
        "q": "“fast” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "rice pilaf",
          "tez",
          "carrot",
          "potato"
        ],
        "c": 1
      },
      {
        "q": "“tez” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "today",
          "morning",
          "fast",
          "evening"
        ],
        "c": 2
      },
      {
        "q": "“sekin” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to read",
          "to write",
          "to run",
          "slow"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “sekin” ma’nosini bildiradi?",
        "a": [
          "slow",
          "to eat",
          "to come",
          "to drink"
        ],
        "c": 0
      },
      {
        "q": "“slow” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "sekin",
          "rice pilaf",
          "potato",
          "tea"
        ],
        "c": 0
      },
      {
        "q": "“sekin” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "slow",
          "tomorrow",
          "evening",
          "today"
        ],
        "c": 0
      },
      {
        "q": "“yugurmoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to speak",
          "to write",
          "to run",
          "to read"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “yugurmoq” ma’nosini bildiradi?",
        "a": [
          "to sleep",
          "to eat",
          "to drink",
          "to run"
        ],
        "c": 3
      },
      {
        "q": "“to run” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "tea",
          "yugurmoq",
          "juice",
          "rice pilaf"
        ],
        "c": 1
      },
      {
        "q": "“yugurmoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to run",
          "today",
          "yesterday",
          "tomorrow"
        ],
        "c": 0
      },
      {
        "q": "“o‘qimoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to speak",
          "to read",
          "to listen",
          "to write"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “o‘qimoq” ma’nosini bildiradi?",
        "a": [
          "to drink",
          "to read",
          "to sleep",
          "to play"
        ],
        "c": 1
      },
      {
        "q": "“to read” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "juice",
          "o‘qimoq",
          "day",
          "tea"
        ],
        "c": 1
      },
      {
        "q": "“o‘qimoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "yesterday",
          "tomorrow",
          "one",
          "to read"
        ],
        "c": 3
      },
      {
        "q": "“yozmoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to see",
          "to listen",
          "to speak",
          "to write"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “yozmoq” ma’nosini bildiradi?",
        "a": [
          "to write",
          "to play",
          "to sleep",
          "cat"
        ],
        "c": 0
      },
      {
        "q": "“to write” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "juice",
          "night",
          "day",
          "yozmoq"
        ],
        "c": 3
      },
      {
        "q": "“yozmoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "two",
          "yesterday",
          "to write",
          "one"
        ],
        "c": 2
      },
      {
        "q": "“gapirmoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to listen",
          "to speak",
          "to see",
          "to go"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “gapirmoq” ma’nosini bildiradi?",
        "a": [
          "to speak",
          "cat",
          "carrot",
          "to play"
        ],
        "c": 0
      },
      {
        "q": "“to speak” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "day",
          "gapirmoq",
          "night",
          "morning"
        ],
        "c": 1
      },
      {
        "q": "“gapirmoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "one",
          "three",
          "to speak",
          "two"
        ],
        "c": 2
      },
      {
        "q": "“tinglamoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to go",
          "to listen",
          "to see",
          "to come"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “tinglamoq” ma’nosini bildiradi?",
        "a": [
          "cat",
          "potato",
          "carrot",
          "to listen"
        ],
        "c": 3
      },
      {
        "q": "“to listen” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "night",
          "evening",
          "tinglamoq",
          "morning"
        ],
        "c": 2
      },
      {
        "q": "“tinglamoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to listen",
          "three",
          "two",
          "four"
        ],
        "c": 0
      },
      {
        "q": "“ko‘rmoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to eat",
          "to go",
          "to come",
          "to see"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “ko‘rmoq” ma’nosini bildiradi?",
        "a": [
          "carrot",
          "to see",
          "rice pilaf",
          "potato"
        ],
        "c": 1
      },
      {
        "q": "“to see” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "evening",
          "morning",
          "ko‘rmoq",
          "today"
        ],
        "c": 2
      },
      {
        "q": "“ko‘rmoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "five",
          "three",
          "to see",
          "four"
        ],
        "c": 2
      },
      {
        "q": "“bormoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to eat",
          "to drink",
          "to come",
          "to go"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “bormoq” ma’nosini bildiradi?",
        "a": [
          "potato",
          "to go",
          "rice pilaf",
          "tea"
        ],
        "c": 1
      },
      {
        "q": "“to go” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "evening",
          "bormoq",
          "today",
          "tomorrow"
        ],
        "c": 1
      },
      {
        "q": "“bormoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "four",
          "six",
          "five",
          "to go"
        ],
        "c": 3
      },
      {
        "q": "“kelmoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to sleep",
          "to drink",
          "to eat",
          "to come"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “kelmoq” ma’nosini bildiradi?",
        "a": [
          "juice",
          "tea",
          "to come",
          "rice pilaf"
        ],
        "c": 2
      },
      {
        "q": "“to come” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "tomorrow",
          "kelmoq",
          "today",
          "yesterday"
        ],
        "c": 1
      },
      {
        "q": "“kelmoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "five",
          "six",
          "to come",
          "seven"
        ],
        "c": 2
      },
      {
        "q": "“yemoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to sleep",
          "to play",
          "to eat",
          "to drink"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “yemoq” ma’nosini bildiradi?",
        "a": [
          "day",
          "tea",
          "juice",
          "to eat"
        ],
        "c": 3
      },
      {
        "q": "“to eat” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "yemoq",
          "tomorrow",
          "one",
          "yesterday"
        ],
        "c": 0
      },
      {
        "q": "“yemoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to eat",
          "six",
          "eight",
          "seven"
        ],
        "c": 0
      },
      {
        "q": "“ichmoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to drink",
          "to sleep",
          "to play",
          "cat"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “ichmoq” ma’nosini bildiradi?",
        "a": [
          "juice",
          "night",
          "day",
          "to drink"
        ],
        "c": 3
      },
      {
        "q": "“to drink” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "two",
          "ichmoq",
          "one",
          "yesterday"
        ],
        "c": 1
      },
      {
        "q": "“ichmoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to drink",
          "nine",
          "seven",
          "eight"
        ],
        "c": 0
      },
      {
        "q": "“uxlamoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to play",
          "carrot",
          "cat",
          "to sleep"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “uxlamoq” ma’nosini bildiradi?",
        "a": [
          "day",
          "night",
          "morning",
          "to sleep"
        ],
        "c": 3
      },
      {
        "q": "“to sleep” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "two",
          "three",
          "one",
          "uxlamoq"
        ],
        "c": 3
      },
      {
        "q": "“uxlamoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "eight",
          "ten",
          "nine",
          "to sleep"
        ],
        "c": 3
      },
      {
        "q": "“o‘ynamoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "cat",
          "to play",
          "potato",
          "carrot"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “o‘ynamoq” ma’nosini bildiradi?",
        "a": [
          "evening",
          "morning",
          "night",
          "to play"
        ],
        "c": 3
      },
      {
        "q": "“to play” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "four",
          "o‘ynamoq",
          "three",
          "two"
        ],
        "c": 1
      },
      {
        "q": "“o‘ynamoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "nine",
          "ten",
          "to play",
          "red"
        ],
        "c": 2
      },
      {
        "q": "“mushuk” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "cat",
          "carrot",
          "rice pilaf",
          "potato"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “mushuk” ma’nosini bildiradi?",
        "a": [
          "morning",
          "cat",
          "today",
          "evening"
        ],
        "c": 1
      },
      {
        "q": "“cat” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "five",
          "three",
          "mushuk",
          "four"
        ],
        "c": 2
      },
      {
        "q": "“mushuk” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "blue",
          "red",
          "cat",
          "ten"
        ],
        "c": 2
      }
    ]
  },
  "11": {
    "Rus tili": [
      {
        "q": "“olti” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "девять",
          "восемь",
          "шесть",
          "семь"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “olti” ma’nosini bildiradi?",
        "a": [
          "жёлтый",
          "чёрный",
          "белый",
          "шесть"
        ],
        "c": 3
      },
      {
        "q": "“шесть” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "плохой",
          "красивый",
          "olti",
          "хороший"
        ],
        "c": 2
      },
      {
        "q": "“olti” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "шесть",
          "слушать",
          "писать",
          "говорить"
        ],
        "c": 0
      },
      {
        "q": "“yetti” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "семь",
          "восемь",
          "девять",
          "десять"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “yetti” ma’nosini bildiradi?",
        "a": [
          "белый",
          "большой",
          "чёрный",
          "семь"
        ],
        "c": 3
      },
      {
        "q": "“семь” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "красивый",
          "быстрый",
          "плохой",
          "yetti"
        ],
        "c": 3
      },
      {
        "q": "“yetti” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "слушать",
          "видеть",
          "семь",
          "говорить"
        ],
        "c": 2
      },
      {
        "q": "“sakkiz” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "девять",
          "восемь",
          "десять",
          "красный"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “sakkiz” ma’nosini bildiradi?",
        "a": [
          "маленький",
          "большой",
          "чёрный",
          "восемь"
        ],
        "c": 3
      },
      {
        "q": "“восемь” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "красивый",
          "быстрый",
          "медленный",
          "sakkiz"
        ],
        "c": 3
      },
      {
        "q": "“sakkiz” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "идти",
          "восемь",
          "слушать",
          "видеть"
        ],
        "c": 1
      },
      {
        "q": "“to‘qqiz” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "красный",
          "десять",
          "девять",
          "синий"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “to‘qqiz” ma’nosini bildiradi?",
        "a": [
          "маленький",
          "девять",
          "длинный",
          "большой"
        ],
        "c": 1
      },
      {
        "q": "“девять” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "быстрый",
          "бегать",
          "медленный",
          "to‘qqiz"
        ],
        "c": 3
      },
      {
        "q": "“to‘qqiz” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "идти",
          "видеть",
          "приходить",
          "девять"
        ],
        "c": 3
      },
      {
        "q": "“o‘n” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "десять",
          "синий",
          "зелёный",
          "красный"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “o‘n” ma’nosini bildiradi?",
        "a": [
          "маленький",
          "короткий",
          "длинный",
          "десять"
        ],
        "c": 3
      },
      {
        "q": "“десять” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "бегать",
          "медленный",
          "o‘n",
          "читать"
        ],
        "c": 2
      },
      {
        "q": "“o‘n” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "идти",
          "десять",
          "есть",
          "приходить"
        ],
        "c": 1
      },
      {
        "q": "“qizil” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "жёлтый",
          "красный",
          "зелёный",
          "синий"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “qizil” ma’nosini bildiradi?",
        "a": [
          "длинный",
          "красный",
          "короткий",
          "хороший"
        ],
        "c": 1
      },
      {
        "q": "“красный” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "бегать",
          "писать",
          "qizil",
          "читать"
        ],
        "c": 2
      },
      {
        "q": "“qizil” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "красный",
          "пить",
          "приходить",
          "есть"
        ],
        "c": 0
      },
      {
        "q": "“ko‘k” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "жёлтый",
          "белый",
          "синий",
          "зелёный"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “ko‘k” ma’nosini bildiradi?",
        "a": [
          "хороший",
          "короткий",
          "синий",
          "плохой"
        ],
        "c": 2
      },
      {
        "q": "“синий” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "читать",
          "говорить",
          "ko‘k",
          "писать"
        ],
        "c": 2
      },
      {
        "q": "“ko‘k” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "есть",
          "синий",
          "спать",
          "пить"
        ],
        "c": 1
      },
      {
        "q": "“yashil” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "белый",
          "чёрный",
          "жёлтый",
          "зелёный"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “yashil” ma’nosini bildiradi?",
        "a": [
          "красивый",
          "хороший",
          "плохой",
          "зелёный"
        ],
        "c": 3
      },
      {
        "q": "“зелёный” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "говорить",
          "yashil",
          "писать",
          "слушать"
        ],
        "c": 1
      },
      {
        "q": "“yashil” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "зелёный",
          "играть",
          "пить",
          "спать"
        ],
        "c": 0
      },
      {
        "q": "“sariq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "жёлтый",
          "большой",
          "чёрный",
          "белый"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “sariq” ma’nosini bildiradi?",
        "a": [
          "плохой",
          "жёлтый",
          "быстрый",
          "красивый"
        ],
        "c": 1
      },
      {
        "q": "“жёлтый” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "видеть",
          "слушать",
          "говорить",
          "sariq"
        ],
        "c": 3
      },
      {
        "q": "“sariq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "играть",
          "кошка",
          "жёлтый",
          "спать"
        ],
        "c": 2
      },
      {
        "q": "“oq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "чёрный",
          "белый",
          "большой",
          "маленький"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “oq” ma’nosini bildiradi?",
        "a": [
          "белый",
          "быстрый",
          "красивый",
          "медленный"
        ],
        "c": 0
      },
      {
        "q": "“белый” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "oq",
          "слушать",
          "видеть",
          "идти"
        ],
        "c": 0
      },
      {
        "q": "“oq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "играть",
          "белый",
          "собака",
          "кошка"
        ],
        "c": 1
      },
      {
        "q": "“qora” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "чёрный",
          "маленький",
          "длинный",
          "большой"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “qora” ma’nosini bildiradi?",
        "a": [
          "быстрый",
          "медленный",
          "бегать",
          "чёрный"
        ],
        "c": 3
      },
      {
        "q": "“чёрный” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "видеть",
          "идти",
          "приходить",
          "qora"
        ],
        "c": 3
      },
      {
        "q": "“qora” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "чёрный",
          "кошка",
          "собака",
          "птица"
        ],
        "c": 0
      },
      {
        "q": "“katta” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "длинный",
          "короткий",
          "маленький",
          "большой"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “katta” ma’nosini bildiradi?",
        "a": [
          "читать",
          "большой",
          "медленный",
          "бегать"
        ],
        "c": 1
      },
      {
        "q": "“большой” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "katta",
          "есть",
          "приходить",
          "идти"
        ],
        "c": 0
      },
      {
        "q": "“katta” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "большой",
          "собака",
          "птица",
          "рыба"
        ],
        "c": 0
      },
      {
        "q": "“kichik” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "длинный",
          "маленький",
          "хороший",
          "короткий"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “kichik” ma’nosini bildiradi?",
        "a": [
          "маленький",
          "бегать",
          "писать",
          "читать"
        ],
        "c": 0
      },
      {
        "q": "“маленький” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "пить",
          "приходить",
          "есть",
          "kichik"
        ],
        "c": 3
      },
      {
        "q": "“kichik” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "маленький",
          "лошадь",
          "птица",
          "рыба"
        ],
        "c": 0
      },
      {
        "q": "“uzun” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "хороший",
          "короткий",
          "плохой",
          "длинный"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “uzun” ma’nosini bildiradi?",
        "a": [
          "читать",
          "говорить",
          "писать",
          "длинный"
        ],
        "c": 3
      },
      {
        "q": "“длинный” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "есть",
          "uzun",
          "пить",
          "спать"
        ],
        "c": 1
      },
      {
        "q": "“uzun” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "лошадь",
          "длинный",
          "корова",
          "рыба"
        ],
        "c": 1
      },
      {
        "q": "“qisqa” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "красивый",
          "короткий",
          "хороший",
          "плохой"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “qisqa” ma’nosini bildiradi?",
        "a": [
          "говорить",
          "писать",
          "короткий",
          "слушать"
        ],
        "c": 2
      },
      {
        "q": "“короткий” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "играть",
          "qisqa",
          "пить",
          "спать"
        ],
        "c": 1
      },
      {
        "q": "“qisqa” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "корова",
          "солнце",
          "лошадь",
          "короткий"
        ],
        "c": 3
      },
      {
        "q": "“yaxshi” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "хороший",
          "плохой",
          "быстрый",
          "красивый"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “yaxshi” ma’nosini bildiradi?",
        "a": [
          "слушать",
          "видеть",
          "хороший",
          "говорить"
        ],
        "c": 2
      },
      {
        "q": "“хороший” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "yaxshi",
          "кошка",
          "спать",
          "играть"
        ],
        "c": 0
      },
      {
        "q": "“yaxshi” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "корова",
          "луна",
          "хороший",
          "солнце"
        ],
        "c": 2
      },
      {
        "q": "“yomon” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "быстрый",
          "плохой",
          "красивый",
          "медленный"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “yomon” ma’nosini bildiradi?",
        "a": [
          "идти",
          "плохой",
          "слушать",
          "видеть"
        ],
        "c": 1
      },
      {
        "q": "“плохой” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "играть",
          "собака",
          "кошка",
          "yomon"
        ],
        "c": 3
      },
      {
        "q": "“yomon” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "плохой",
          "луна",
          "звезда",
          "солнце"
        ],
        "c": 0
      },
      {
        "q": "“chiroyli” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "красивый",
          "медленный",
          "быстрый",
          "бегать"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “chiroyli” ma’nosini bildiradi?",
        "a": [
          "красивый",
          "видеть",
          "идти",
          "приходить"
        ],
        "c": 0
      },
      {
        "q": "“красивый” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "chiroyli",
          "птица",
          "собака",
          "кошка"
        ],
        "c": 0
      },
      {
        "q": "“chiroyli” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "луна",
          "красивый",
          "дерево",
          "звезда"
        ],
        "c": 1
      },
      {
        "q": "“tez” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "бегать",
          "читать",
          "медленный",
          "быстрый"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “tez” ma’nosini bildiradi?",
        "a": [
          "приходить",
          "быстрый",
          "есть",
          "идти"
        ],
        "c": 1
      },
      {
        "q": "“быстрый” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "tez",
          "рыба",
          "собака",
          "птица"
        ],
        "c": 0
      },
      {
        "q": "“tez” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "дерево",
          "звезда",
          "цветок",
          "быстрый"
        ],
        "c": 3
      },
      {
        "q": "“sekin” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "бегать",
          "медленный",
          "писать",
          "читать"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “sekin” ma’nosini bildiradi?",
        "a": [
          "медленный",
          "есть",
          "приходить",
          "пить"
        ],
        "c": 0
      },
      {
        "q": "“медленный” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "птица",
          "рыба",
          "лошадь",
          "sekin"
        ],
        "c": 3
      },
      {
        "q": "“sekin” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "цветок",
          "медленный",
          "сад",
          "дерево"
        ],
        "c": 1
      },
      {
        "q": "“yugurmoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "говорить",
          "бегать",
          "писать",
          "читать"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “yugurmoq” ma’nosini bildiradi?",
        "a": [
          "бегать",
          "пить",
          "спать",
          "есть"
        ],
        "c": 0
      },
      {
        "q": "“бегать” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "yugurmoq",
          "корова",
          "рыба",
          "лошадь"
        ],
        "c": 0
      },
      {
        "q": "“yugurmoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "город",
          "сад",
          "бегать",
          "цветок"
        ],
        "c": 2
      },
      {
        "q": "“o‘qimoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "говорить",
          "читать",
          "слушать",
          "писать"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “o‘qimoq” ma’nosini bildiradi?",
        "a": [
          "играть",
          "спать",
          "пить",
          "читать"
        ],
        "c": 3
      },
      {
        "q": "“читать” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "корова",
          "лошадь",
          "солнце",
          "o‘qimoq"
        ],
        "c": 3
      },
      {
        "q": "“o‘qimoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "сад",
          "читать",
          "город",
          "деревня"
        ],
        "c": 1
      },
      {
        "q": "“yozmoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "говорить",
          "видеть",
          "писать",
          "слушать"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “yozmoq” ma’nosini bildiradi?",
        "a": [
          "спать",
          "писать",
          "кошка",
          "играть"
        ],
        "c": 1
      },
      {
        "q": "“писать” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "солнце",
          "корова",
          "луна",
          "yozmoq"
        ],
        "c": 3
      },
      {
        "q": "“yozmoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "деревня",
          "город",
          "дорога",
          "писать"
        ],
        "c": 3
      },
      {
        "q": "“gapirmoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "видеть",
          "слушать",
          "говорить",
          "идти"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “gapirmoq” ma’nosini bildiradi?",
        "a": [
          "кошка",
          "играть",
          "говорить",
          "собака"
        ],
        "c": 2
      },
      {
        "q": "“говорить” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "солнце",
          "звезда",
          "луна",
          "gapirmoq"
        ],
        "c": 3
      },
      {
        "q": "“gapirmoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "машина",
          "говорить",
          "дорога",
          "деревня"
        ],
        "c": 1
      },
      {
        "q": "“tinglamoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "видеть",
          "приходить",
          "слушать",
          "идти"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “tinglamoq” ma’nosini bildiradi?",
        "a": [
          "слушать",
          "птица",
          "собака",
          "кошка"
        ],
        "c": 0
      },
      {
        "q": "“слушать” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "луна",
          "дерево",
          "tinglamoq",
          "звезда"
        ],
        "c": 2
      },
      {
        "q": "“tinglamoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "автобус",
          "машина",
          "дорога",
          "слушать"
        ],
        "c": 3
      },
      {
        "q": "“ko‘rmoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "идти",
          "есть",
          "приходить",
          "видеть"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “ko‘rmoq” ma’nosini bildiradi?",
        "a": [
          "собака",
          "видеть",
          "птица",
          "рыба"
        ],
        "c": 1
      },
      {
        "q": "“видеть” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "цветок",
          "ko‘rmoq",
          "звезда",
          "дерево"
        ],
        "c": 1
      },
      {
        "q": "“ko‘rmoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "поезд",
          "автобус",
          "видеть",
          "машина"
        ],
        "c": 2
      },
      {
        "q": "“bormoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "пить",
          "приходить",
          "идти",
          "есть"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “bormoq” ma’nosini bildiradi?",
        "a": [
          "рыба",
          "лошадь",
          "идти",
          "птица"
        ],
        "c": 2
      },
      {
        "q": "“идти” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "цветок",
          "сад",
          "дерево",
          "bormoq"
        ],
        "c": 3
      },
      {
        "q": "“bormoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "идти",
          "шесть",
          "поезд",
          "автобус"
        ],
        "c": 0
      },
      {
        "q": "“kelmoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "есть",
          "пить",
          "спать",
          "приходить"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “kelmoq” ma’nosini bildiradi?",
        "a": [
          "приходить",
          "лошадь",
          "корова",
          "рыба"
        ],
        "c": 0
      },
      {
        "q": "“приходить” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "kelmoq",
          "цветок",
          "сад",
          "город"
        ],
        "c": 0
      },
      {
        "q": "“kelmoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "шесть",
          "семь",
          "поезд",
          "приходить"
        ],
        "c": 3
      },
      {
        "q": "“yemoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "играть",
          "спать",
          "пить",
          "есть"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “yemoq” ma’nosini bildiradi?",
        "a": [
          "корова",
          "есть",
          "солнце",
          "лошадь"
        ],
        "c": 1
      },
      {
        "q": "“есть” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "сад",
          "деревня",
          "yemoq",
          "город"
        ],
        "c": 2
      },
      {
        "q": "“yemoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "есть",
          "восемь",
          "шесть",
          "семь"
        ],
        "c": 0
      },
      {
        "q": "“ichmoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "спать",
          "пить",
          "играть",
          "кошка"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “ichmoq” ma’nosini bildiradi?",
        "a": [
          "солнце",
          "корова",
          "луна",
          "пить"
        ],
        "c": 3
      },
      {
        "q": "“пить” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "деревня",
          "город",
          "ichmoq",
          "дорога"
        ],
        "c": 2
      },
      {
        "q": "“ichmoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "девять",
          "пить",
          "восемь",
          "семь"
        ],
        "c": 1
      },
      {
        "q": "“uxlamoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "кошка",
          "спать",
          "собака",
          "играть"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “uxlamoq” ma’nosini bildiradi?",
        "a": [
          "звезда",
          "луна",
          "солнце",
          "спать"
        ],
        "c": 3
      },
      {
        "q": "“спать” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "деревня",
          "машина",
          "дорога",
          "uxlamoq"
        ],
        "c": 3
      },
      {
        "q": "“uxlamoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "десять",
          "девять",
          "спать",
          "восемь"
        ],
        "c": 2
      },
      {
        "q": "“o‘ynamoq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "собака",
          "играть",
          "кошка",
          "птица"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “o‘ynamoq” ma’nosini bildiradi?",
        "a": [
          "играть",
          "звезда",
          "луна",
          "дерево"
        ],
        "c": 0
      },
      {
        "q": "“играть” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "машина",
          "автобус",
          "дорога",
          "o‘ynamoq"
        ],
        "c": 3
      },
      {
        "q": "“o‘ynamoq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "десять",
          "играть",
          "красный",
          "девять"
        ],
        "c": 1
      },
      {
        "q": "“mushuk” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "рыба",
          "собака",
          "кошка",
          "птица"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “mushuk” ma’nosini bildiradi?",
        "a": [
          "цветок",
          "кошка",
          "звезда",
          "дерево"
        ],
        "c": 1
      },
      {
        "q": "“кошка” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "автобус",
          "mushuk",
          "поезд",
          "машина"
        ],
        "c": 1
      },
      {
        "q": "“mushuk” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "кошка",
          "красный",
          "десять",
          "синий"
        ],
        "c": 0
      },
      {
        "q": "“it” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "лошадь",
          "собака",
          "рыба",
          "птица"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “it” ma’nosini bildiradi?",
        "a": [
          "собака",
          "цветок",
          "сад",
          "дерево"
        ],
        "c": 0
      },
      {
        "q": "“собака” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "it",
          "шесть",
          "автобус",
          "поезд"
        ],
        "c": 0
      },
      {
        "q": "“it” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "зелёный",
          "собака",
          "синий",
          "красный"
        ],
        "c": 1
      },
      {
        "q": "“qush” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "птица",
          "рыба",
          "лошадь",
          "корова"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “qush” ma’nosini bildiradi?",
        "a": [
          "птица",
          "город",
          "цветок",
          "сад"
        ],
        "c": 0
      },
      {
        "q": "“птица” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "семь",
          "поезд",
          "qush",
          "шесть"
        ],
        "c": 2
      },
      {
        "q": "“qush” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "зелёный",
          "синий",
          "жёлтый",
          "птица"
        ],
        "c": 3
      },
      {
        "q": "“baliq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "солнце",
          "рыба",
          "корова",
          "лошадь"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “baliq” ma’nosini bildiradi?",
        "a": [
          "город",
          "сад",
          "деревня",
          "рыба"
        ],
        "c": 3
      },
      {
        "q": "“рыба” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "baliq",
          "шесть",
          "семь",
          "восемь"
        ],
        "c": 0
      },
      {
        "q": "“baliq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "рыба",
          "белый",
          "зелёный",
          "жёлтый"
        ],
        "c": 0
      },
      {
        "q": "“ot” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "солнце",
          "луна",
          "корова",
          "лошадь"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “ot” ma’nosini bildiradi?",
        "a": [
          "деревня",
          "дорога",
          "лошадь",
          "город"
        ],
        "c": 2
      },
      {
        "q": "“лошадь” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "ot",
          "семь",
          "восемь",
          "девять"
        ],
        "c": 0
      },
      {
        "q": "“ot” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "белый",
          "лошадь",
          "жёлтый",
          "чёрный"
        ],
        "c": 1
      },
      {
        "q": "“sigir” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "солнце",
          "корова",
          "луна",
          "звезда"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “sigir” ma’nosini bildiradi?",
        "a": [
          "дорога",
          "корова",
          "деревня",
          "машина"
        ],
        "c": 1
      },
      {
        "q": "“корова” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "восемь",
          "sigir",
          "девять",
          "десять"
        ],
        "c": 1
      },
      {
        "q": "“sigir” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "корова",
          "большой",
          "белый",
          "чёрный"
        ],
        "c": 0
      },
      {
        "q": "“quyosh” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "луна",
          "солнце",
          "звезда",
          "дерево"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “quyosh” ma’nosini bildiradi?",
        "a": [
          "солнце",
          "машина",
          "автобус",
          "дорога"
        ],
        "c": 0
      },
      {
        "q": "“солнце” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "девять",
          "quyosh",
          "красный",
          "десять"
        ],
        "c": 1
      },
      {
        "q": "“quyosh” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "большой",
          "маленький",
          "солнце",
          "чёрный"
        ],
        "c": 2
      },
      {
        "q": "“oy” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "луна",
          "дерево",
          "звезда",
          "цветок"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “oy” ma’nosini bildiradi?",
        "a": [
          "поезд",
          "луна",
          "автобус",
          "машина"
        ],
        "c": 1
      },
      {
        "q": "“луна” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "синий",
          "oy",
          "красный",
          "десять"
        ],
        "c": 1
      },
      {
        "q": "“oy” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "большой",
          "длинный",
          "маленький",
          "луна"
        ],
        "c": 3
      },
      {
        "q": "“yulduz” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "дерево",
          "сад",
          "звезда",
          "цветок"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “yulduz” ma’nosini bildiradi?",
        "a": [
          "звезда",
          "автобус",
          "шесть",
          "поезд"
        ],
        "c": 0
      },
      {
        "q": "“звезда” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "синий",
          "красный",
          "yulduz",
          "зелёный"
        ],
        "c": 2
      },
      {
        "q": "“yulduz” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "короткий",
          "маленький",
          "длинный",
          "звезда"
        ],
        "c": 3
      },
      {
        "q": "“daraxt” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "сад",
          "цветок",
          "город",
          "дерево"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “daraxt” ma’nosini bildiradi?",
        "a": [
          "шесть",
          "семь",
          "дерево",
          "поезд"
        ],
        "c": 2
      },
      {
        "q": "“дерево” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "зелёный",
          "daraxt",
          "синий",
          "жёлтый"
        ],
        "c": 1
      },
      {
        "q": "“daraxt” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "короткий",
          "дерево",
          "хороший",
          "длинный"
        ],
        "c": 1
      },
      {
        "q": "“gul” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "цветок",
          "деревня",
          "город",
          "сад"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “gul” ma’nosini bildiradi?",
        "a": [
          "цветок",
          "восемь",
          "шесть",
          "семь"
        ],
        "c": 0
      },
      {
        "q": "“цветок” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "белый",
          "жёлтый",
          "зелёный",
          "gul"
        ],
        "c": 3
      },
      {
        "q": "“gul” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "плохой",
          "цветок",
          "хороший",
          "короткий"
        ],
        "c": 1
      },
      {
        "q": "“bog‘” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "город",
          "деревня",
          "дорога",
          "сад"
        ],
        "c": 3
      },
      {
        "q": "Qaysi ruscha so‘z “bog‘” ma’nosini bildiradi?",
        "a": [
          "семь",
          "сад",
          "девять",
          "восемь"
        ],
        "c": 1
      },
      {
        "q": "“сад” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "bog‘",
          "жёлтый",
          "чёрный",
          "белый"
        ],
        "c": 0
      },
      {
        "q": "“bog‘” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "хороший",
          "плохой",
          "красивый",
          "сад"
        ],
        "c": 3
      },
      {
        "q": "“shahar” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "город",
          "машина",
          "дорога",
          "деревня"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “shahar” ma’nosini bildiradi?",
        "a": [
          "город",
          "десять",
          "восемь",
          "девять"
        ],
        "c": 0
      },
      {
        "q": "“город” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "белый",
          "большой",
          "shahar",
          "чёрный"
        ],
        "c": 2
      },
      {
        "q": "“shahar” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "город",
          "быстрый",
          "красивый",
          "плохой"
        ],
        "c": 0
      },
      {
        "q": "“qishloq” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "дорога",
          "деревня",
          "машина",
          "автобус"
        ],
        "c": 1
      },
      {
        "q": "Qaysi ruscha so‘z “qishloq” ma’nosini bildiradi?",
        "a": [
          "деревня",
          "красный",
          "десять",
          "девять"
        ],
        "c": 0
      },
      {
        "q": "“деревня” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "чёрный",
          "маленький",
          "большой",
          "qishloq"
        ],
        "c": 3
      },
      {
        "q": "“qishloq” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "быстрый",
          "красивый",
          "деревня",
          "медленный"
        ],
        "c": 2
      },
      {
        "q": "“yo‘l” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "дорога",
          "машина",
          "автобус",
          "поезд"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “yo‘l” ma’nosini bildiradi?",
        "a": [
          "синий",
          "дорога",
          "красный",
          "десять"
        ],
        "c": 1
      },
      {
        "q": "“дорога” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "маленький",
          "большой",
          "длинный",
          "yo‘l"
        ],
        "c": 3
      },
      {
        "q": "“yo‘l” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "быстрый",
          "медленный",
          "дорога",
          "бегать"
        ],
        "c": 2
      },
      {
        "q": "“mashina” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "автобус",
          "шесть",
          "машина",
          "поезд"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “mashina” ma’nosini bildiradi?",
        "a": [
          "зелёный",
          "машина",
          "синий",
          "красный"
        ],
        "c": 1
      },
      {
        "q": "“машина” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "маленький",
          "mashina",
          "длинный",
          "короткий"
        ],
        "c": 1
      },
      {
        "q": "“mashina” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "медленный",
          "бегать",
          "читать",
          "машина"
        ],
        "c": 3
      },
      {
        "q": "“avtobus” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "автобус",
          "шесть",
          "семь",
          "поезд"
        ],
        "c": 0
      },
      {
        "q": "Qaysi ruscha so‘z “avtobus” ma’nosini bildiradi?",
        "a": [
          "автобус",
          "зелёный",
          "синий",
          "жёлтый"
        ],
        "c": 0
      },
      {
        "q": "“автобус” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "avtobus",
          "длинный",
          "короткий",
          "хороший"
        ],
        "c": 0
      },
      {
        "q": "“avtobus” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "бегать",
          "автобус",
          "читать",
          "писать"
        ],
        "c": 1
      },
      {
        "q": "“poyezd” so‘zining rus tilidagi tarjimasini toping.",
        "a": [
          "шесть",
          "восемь",
          "поезд",
          "семь"
        ],
        "c": 2
      },
      {
        "q": "Qaysi ruscha so‘z “poyezd” ma’nosini bildiradi?",
        "a": [
          "жёлтый",
          "белый",
          "поезд",
          "зелёный"
        ],
        "c": 2
      },
      {
        "q": "“поезд” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "poyezd",
          "короткий",
          "плохой",
          "хороший"
        ],
        "c": 0
      },
      {
        "q": "“poyezd” ma’nosiga mos ruscha so‘zni belgilang.",
        "a": [
          "поезд",
          "писать",
          "говорить",
          "читать"
        ],
        "c": 0
      }
    ],
    "Ingliz tili": [
      {
        "q": "“olti” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "nine",
          "six",
          "eight",
          "seven"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “olti” ma’nosini bildiradi?",
        "a": [
          "six",
          "black",
          "white",
          "yellow"
        ],
        "c": 0
      },
      {
        "q": "“six” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "bad",
          "olti",
          "beautiful",
          "good"
        ],
        "c": 1
      },
      {
        "q": "“olti” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to write",
          "six",
          "to speak",
          "to listen"
        ],
        "c": 1
      },
      {
        "q": "“yetti” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "ten",
          "nine",
          "seven",
          "eight"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “yetti” ma’nosini bildiradi?",
        "a": [
          "black",
          "seven",
          "white",
          "big"
        ],
        "c": 1
      },
      {
        "q": "“seven” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "yetti",
          "beautiful",
          "bad",
          "fast"
        ],
        "c": 0
      },
      {
        "q": "“yetti” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to see",
          "to speak",
          "seven",
          "to listen"
        ],
        "c": 2
      },
      {
        "q": "“sakkiz” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "eight",
          "ten",
          "red",
          "nine"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “sakkiz” ma’nosini bildiradi?",
        "a": [
          "eight",
          "small",
          "black",
          "big"
        ],
        "c": 0
      },
      {
        "q": "“eight” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "fast",
          "slow",
          "sakkiz",
          "beautiful"
        ],
        "c": 2
      },
      {
        "q": "“sakkiz” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "eight",
          "to go",
          "to see",
          "to listen"
        ],
        "c": 0
      },
      {
        "q": "“to‘qqiz” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "red",
          "nine",
          "ten",
          "blue"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “to‘qqiz” ma’nosini bildiradi?",
        "a": [
          "nine",
          "big",
          "long",
          "small"
        ],
        "c": 0
      },
      {
        "q": "“nine” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to run",
          "fast",
          "to‘qqiz",
          "slow"
        ],
        "c": 2
      },
      {
        "q": "“to‘qqiz” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "nine",
          "to come",
          "to go",
          "to see"
        ],
        "c": 0
      },
      {
        "q": "“o‘n” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "ten",
          "green",
          "red",
          "blue"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “o‘n” ma’nosini bildiradi?",
        "a": [
          "short",
          "long",
          "ten",
          "small"
        ],
        "c": 2
      },
      {
        "q": "“ten” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "o‘n",
          "slow",
          "to run",
          "to read"
        ],
        "c": 0
      },
      {
        "q": "“o‘n” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "ten",
          "to go",
          "to eat",
          "to come"
        ],
        "c": 0
      },
      {
        "q": "“qizil” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "blue",
          "red",
          "green",
          "yellow"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “qizil” ma’nosini bildiradi?",
        "a": [
          "long",
          "short",
          "red",
          "good"
        ],
        "c": 2
      },
      {
        "q": "“red” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to write",
          "to read",
          "qizil",
          "to run"
        ],
        "c": 2
      },
      {
        "q": "“qizil” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "red",
          "to come",
          "to eat",
          "to drink"
        ],
        "c": 0
      },
      {
        "q": "“ko‘k” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "green",
          "yellow",
          "white",
          "blue"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “ko‘k” ma’nosini bildiradi?",
        "a": [
          "good",
          "blue",
          "short",
          "bad"
        ],
        "c": 1
      },
      {
        "q": "“blue” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to read",
          "to speak",
          "to write",
          "ko‘k"
        ],
        "c": 3
      },
      {
        "q": "“ko‘k” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "blue",
          "to eat",
          "to drink",
          "to sleep"
        ],
        "c": 0
      },
      {
        "q": "“yashil” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "white",
          "green",
          "black",
          "yellow"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “yashil” ma’nosini bildiradi?",
        "a": [
          "bad",
          "good",
          "green",
          "beautiful"
        ],
        "c": 2
      },
      {
        "q": "“green” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to listen",
          "yashil",
          "to write",
          "to speak"
        ],
        "c": 1
      },
      {
        "q": "“yashil” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "green",
          "to drink",
          "to sleep",
          "to play"
        ],
        "c": 0
      },
      {
        "q": "“sariq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "black",
          "big",
          "white",
          "yellow"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “sariq” ma’nosini bildiradi?",
        "a": [
          "yellow",
          "beautiful",
          "bad",
          "fast"
        ],
        "c": 0
      },
      {
        "q": "“yellow” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to speak",
          "to listen",
          "to see",
          "sariq"
        ],
        "c": 3
      },
      {
        "q": "“sariq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "yellow",
          "to play",
          "cat",
          "to sleep"
        ],
        "c": 0
      },
      {
        "q": "“oq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "black",
          "white",
          "big",
          "small"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “oq” ma’nosini bildiradi?",
        "a": [
          "fast",
          "slow",
          "white",
          "beautiful"
        ],
        "c": 2
      },
      {
        "q": "“white” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to see",
          "to go",
          "oq",
          "to listen"
        ],
        "c": 2
      },
      {
        "q": "“oq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "cat",
          "white",
          "to play",
          "dog"
        ],
        "c": 1
      },
      {
        "q": "“qora” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "long",
          "black",
          "big",
          "small"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “qora” ma’nosini bildiradi?",
        "a": [
          "to run",
          "black",
          "slow",
          "fast"
        ],
        "c": 1
      },
      {
        "q": "“black” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to see",
          "qora",
          "to come",
          "to go"
        ],
        "c": 1
      },
      {
        "q": "“qora” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "dog",
          "black",
          "cat",
          "bird"
        ],
        "c": 1
      },
      {
        "q": "“katta” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "big",
          "long",
          "short",
          "small"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “katta” ma’nosini bildiradi?",
        "a": [
          "to read",
          "big",
          "to run",
          "slow"
        ],
        "c": 1
      },
      {
        "q": "“big” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "katta",
          "to eat",
          "to go",
          "to come"
        ],
        "c": 0
      },
      {
        "q": "“katta” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "dog",
          "big",
          "fish",
          "bird"
        ],
        "c": 1
      },
      {
        "q": "“kichik” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "small",
          "short",
          "long",
          "good"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “kichik” ma’nosini bildiradi?",
        "a": [
          "to run",
          "to write",
          "small",
          "to read"
        ],
        "c": 2
      },
      {
        "q": "“small” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to eat",
          "kichik",
          "to come",
          "to drink"
        ],
        "c": 1
      },
      {
        "q": "“kichik” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "horse",
          "bird",
          "small",
          "fish"
        ],
        "c": 2
      },
      {
        "q": "“uzun” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "short",
          "bad",
          "long",
          "good"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “uzun” ma’nosini bildiradi?",
        "a": [
          "to speak",
          "to read",
          "long",
          "to write"
        ],
        "c": 2
      },
      {
        "q": "“long” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "uzun",
          "to sleep",
          "to eat",
          "to drink"
        ],
        "c": 0
      },
      {
        "q": "“uzun” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "horse",
          "cow",
          "fish",
          "long"
        ],
        "c": 3
      },
      {
        "q": "“qisqa” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "beautiful",
          "short",
          "good",
          "bad"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “qisqa” ma’nosini bildiradi?",
        "a": [
          "to speak",
          "short",
          "to write",
          "to listen"
        ],
        "c": 1
      },
      {
        "q": "“short” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to drink",
          "to sleep",
          "to play",
          "qisqa"
        ],
        "c": 3
      },
      {
        "q": "“qisqa” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "sun",
          "horse",
          "cow",
          "short"
        ],
        "c": 3
      },
      {
        "q": "“yaxshi” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "fast",
          "good",
          "bad",
          "beautiful"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “yaxshi” ma’nosini bildiradi?",
        "a": [
          "to listen",
          "to see",
          "to speak",
          "good"
        ],
        "c": 3
      },
      {
        "q": "“good” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "to play",
          "yaxshi",
          "cat",
          "to sleep"
        ],
        "c": 1
      },
      {
        "q": "“yaxshi” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "sun",
          "cow",
          "good",
          "moon"
        ],
        "c": 2
      },
      {
        "q": "“yomon” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "bad",
          "slow",
          "beautiful",
          "fast"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “yomon” ma’nosini bildiradi?",
        "a": [
          "to go",
          "to listen",
          "to see",
          "bad"
        ],
        "c": 3
      },
      {
        "q": "“bad” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "yomon",
          "cat",
          "dog",
          "to play"
        ],
        "c": 0
      },
      {
        "q": "“yomon” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "bad",
          "star",
          "moon",
          "sun"
        ],
        "c": 0
      },
      {
        "q": "“chiroyli” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to run",
          "slow",
          "beautiful",
          "fast"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “chiroyli” ma’nosini bildiradi?",
        "a": [
          "to come",
          "beautiful",
          "to see",
          "to go"
        ],
        "c": 1
      },
      {
        "q": "“beautiful” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "dog",
          "chiroyli",
          "bird",
          "cat"
        ],
        "c": 1
      },
      {
        "q": "“chiroyli” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "star",
          "moon",
          "tree",
          "beautiful"
        ],
        "c": 3
      },
      {
        "q": "“tez” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to read",
          "slow",
          "to run",
          "fast"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “tez” ma’nosini bildiradi?",
        "a": [
          "fast",
          "to eat",
          "to come",
          "to go"
        ],
        "c": 0
      },
      {
        "q": "“fast” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "dog",
          "bird",
          "fish",
          "tez"
        ],
        "c": 3
      },
      {
        "q": "“tez” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "tree",
          "star",
          "flower",
          "fast"
        ],
        "c": 3
      },
      {
        "q": "“sekin” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to read",
          "slow",
          "to write",
          "to run"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “sekin” ma’nosini bildiradi?",
        "a": [
          "to come",
          "to eat",
          "to drink",
          "slow"
        ],
        "c": 3
      },
      {
        "q": "“slow” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "horse",
          "sekin",
          "bird",
          "fish"
        ],
        "c": 1
      },
      {
        "q": "“sekin” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "tree",
          "flower",
          "slow",
          "garden"
        ],
        "c": 2
      },
      {
        "q": "“yugurmoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to run",
          "to read",
          "to speak",
          "to write"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “yugurmoq” ma’nosini bildiradi?",
        "a": [
          "to run",
          "to eat",
          "to sleep",
          "to drink"
        ],
        "c": 0
      },
      {
        "q": "“to run” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "yugurmoq",
          "fish",
          "cow",
          "horse"
        ],
        "c": 0
      },
      {
        "q": "“yugurmoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to run",
          "city",
          "garden",
          "flower"
        ],
        "c": 0
      },
      {
        "q": "“o‘qimoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to listen",
          "to write",
          "to read",
          "to speak"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “o‘qimoq” ma’nosini bildiradi?",
        "a": [
          "to play",
          "to read",
          "to sleep",
          "to drink"
        ],
        "c": 1
      },
      {
        "q": "“to read” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "cow",
          "horse",
          "sun",
          "o‘qimoq"
        ],
        "c": 3
      },
      {
        "q": "“o‘qimoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to read",
          "village",
          "city",
          "garden"
        ],
        "c": 0
      },
      {
        "q": "“yozmoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to see",
          "to speak",
          "to write",
          "to listen"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “yozmoq” ma’nosini bildiradi?",
        "a": [
          "cat",
          "to play",
          "to sleep",
          "to write"
        ],
        "c": 3
      },
      {
        "q": "“to write” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "yozmoq",
          "cow",
          "moon",
          "sun"
        ],
        "c": 0
      },
      {
        "q": "“yozmoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "road",
          "village",
          "city",
          "to write"
        ],
        "c": 3
      },
      {
        "q": "“gapirmoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to speak",
          "to see",
          "to listen",
          "to go"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “gapirmoq” ma’nosini bildiradi?",
        "a": [
          "dog",
          "cat",
          "to speak",
          "to play"
        ],
        "c": 2
      },
      {
        "q": "“to speak” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "star",
          "gapirmoq",
          "sun",
          "moon"
        ],
        "c": 1
      },
      {
        "q": "“gapirmoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "car",
          "road",
          "to speak",
          "village"
        ],
        "c": 2
      },
      {
        "q": "“tinglamoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to see",
          "to come",
          "to go",
          "to listen"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “tinglamoq” ma’nosini bildiradi?",
        "a": [
          "bird",
          "to listen",
          "cat",
          "dog"
        ],
        "c": 1
      },
      {
        "q": "“to listen” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "moon",
          "tinglamoq",
          "star",
          "tree"
        ],
        "c": 1
      },
      {
        "q": "“tinglamoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "car",
          "to listen",
          "bus",
          "road"
        ],
        "c": 1
      },
      {
        "q": "“ko‘rmoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to eat",
          "to come",
          "to see",
          "to go"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “ko‘rmoq” ma’nosini bildiradi?",
        "a": [
          "dog",
          "fish",
          "bird",
          "to see"
        ],
        "c": 3
      },
      {
        "q": "“to see” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "star",
          "flower",
          "ko‘rmoq",
          "tree"
        ],
        "c": 2
      },
      {
        "q": "“ko‘rmoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to see",
          "train",
          "car",
          "bus"
        ],
        "c": 0
      },
      {
        "q": "“bormoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to drink",
          "to eat",
          "to go",
          "to come"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “bormoq” ma’nosini bildiradi?",
        "a": [
          "horse",
          "bird",
          "fish",
          "to go"
        ],
        "c": 3
      },
      {
        "q": "“to go” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "tree",
          "bormoq",
          "garden",
          "flower"
        ],
        "c": 1
      },
      {
        "q": "“bormoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "bus",
          "to go",
          "train",
          "six"
        ],
        "c": 1
      },
      {
        "q": "“kelmoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to drink",
          "to come",
          "to sleep",
          "to eat"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “kelmoq” ma’nosini bildiradi?",
        "a": [
          "cow",
          "fish",
          "horse",
          "to come"
        ],
        "c": 3
      },
      {
        "q": "“to come” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "kelmoq",
          "city",
          "garden",
          "flower"
        ],
        "c": 0
      },
      {
        "q": "“kelmoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "train",
          "seven",
          "six",
          "to come"
        ],
        "c": 3
      },
      {
        "q": "“yemoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to sleep",
          "to eat",
          "to drink",
          "to play"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “yemoq” ma’nosini bildiradi?",
        "a": [
          "to eat",
          "cow",
          "horse",
          "sun"
        ],
        "c": 0
      },
      {
        "q": "“to eat” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "village",
          "city",
          "yemoq",
          "garden"
        ],
        "c": 2
      },
      {
        "q": "“yemoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to eat",
          "six",
          "eight",
          "seven"
        ],
        "c": 0
      },
      {
        "q": "“ichmoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "to play",
          "cat",
          "to sleep",
          "to drink"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “ichmoq” ma’nosini bildiradi?",
        "a": [
          "sun",
          "cow",
          "to drink",
          "moon"
        ],
        "c": 2
      },
      {
        "q": "“to drink” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "city",
          "village",
          "road",
          "ichmoq"
        ],
        "c": 3
      },
      {
        "q": "“ichmoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "nine",
          "to drink",
          "eight",
          "seven"
        ],
        "c": 1
      },
      {
        "q": "“uxlamoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "dog",
          "to sleep",
          "cat",
          "to play"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “uxlamoq” ma’nosini bildiradi?",
        "a": [
          "moon",
          "to sleep",
          "star",
          "sun"
        ],
        "c": 1
      },
      {
        "q": "“to sleep” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "road",
          "car",
          "village",
          "uxlamoq"
        ],
        "c": 3
      },
      {
        "q": "“uxlamoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "nine",
          "eight",
          "to sleep",
          "ten"
        ],
        "c": 2
      },
      {
        "q": "“o‘ynamoq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "dog",
          "cat",
          "to play",
          "bird"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “o‘ynamoq” ma’nosini bildiradi?",
        "a": [
          "tree",
          "moon",
          "to play",
          "star"
        ],
        "c": 2
      },
      {
        "q": "“to play” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "bus",
          "car",
          "road",
          "o‘ynamoq"
        ],
        "c": 3
      },
      {
        "q": "“o‘ynamoq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "red",
          "to play",
          "nine",
          "ten"
        ],
        "c": 1
      },
      {
        "q": "“mushuk” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "fish",
          "bird",
          "dog",
          "cat"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “mushuk” ma’nosini bildiradi?",
        "a": [
          "cat",
          "star",
          "tree",
          "flower"
        ],
        "c": 0
      },
      {
        "q": "“cat” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "train",
          "car",
          "bus",
          "mushuk"
        ],
        "c": 3
      },
      {
        "q": "“mushuk” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "red",
          "cat",
          "blue",
          "ten"
        ],
        "c": 1
      },
      {
        "q": "“it” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "horse",
          "dog",
          "fish",
          "bird"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “it” ma’nosini bildiradi?",
        "a": [
          "flower",
          "dog",
          "garden",
          "tree"
        ],
        "c": 1
      },
      {
        "q": "“dog” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "train",
          "six",
          "it",
          "bus"
        ],
        "c": 2
      },
      {
        "q": "“it” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "blue",
          "green",
          "dog",
          "red"
        ],
        "c": 2
      },
      {
        "q": "“qush” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "fish",
          "horse",
          "bird",
          "cow"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “qush” ma’nosini bildiradi?",
        "a": [
          "bird",
          "garden",
          "city",
          "flower"
        ],
        "c": 0
      },
      {
        "q": "“bird” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "six",
          "seven",
          "qush",
          "train"
        ],
        "c": 2
      },
      {
        "q": "“qush” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "green",
          "bird",
          "blue",
          "yellow"
        ],
        "c": 1
      },
      {
        "q": "“baliq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "cow",
          "fish",
          "sun",
          "horse"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “baliq” ma’nosini bildiradi?",
        "a": [
          "city",
          "garden",
          "village",
          "fish"
        ],
        "c": 3
      },
      {
        "q": "“fish” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "baliq",
          "six",
          "seven",
          "eight"
        ],
        "c": 0
      },
      {
        "q": "“baliq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "green",
          "white",
          "fish",
          "yellow"
        ],
        "c": 2
      },
      {
        "q": "“ot” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "moon",
          "sun",
          "horse",
          "cow"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “ot” ma’nosini bildiradi?",
        "a": [
          "road",
          "city",
          "horse",
          "village"
        ],
        "c": 2
      },
      {
        "q": "“horse” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "seven",
          "eight",
          "ot",
          "nine"
        ],
        "c": 2
      },
      {
        "q": "“ot” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "horse",
          "black",
          "yellow",
          "white"
        ],
        "c": 0
      },
      {
        "q": "“sigir” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "cow",
          "star",
          "sun",
          "moon"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “sigir” ma’nosini bildiradi?",
        "a": [
          "road",
          "cow",
          "village",
          "car"
        ],
        "c": 1
      },
      {
        "q": "“cow” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "ten",
          "sigir",
          "eight",
          "nine"
        ],
        "c": 1
      },
      {
        "q": "“sigir” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "big",
          "cow",
          "white",
          "black"
        ],
        "c": 1
      },
      {
        "q": "“quyosh” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "sun",
          "star",
          "moon",
          "tree"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “quyosh” ma’nosini bildiradi?",
        "a": [
          "bus",
          "road",
          "sun",
          "car"
        ],
        "c": 2
      },
      {
        "q": "“sun” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "nine",
          "ten",
          "quyosh",
          "red"
        ],
        "c": 2
      },
      {
        "q": "“quyosh” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "black",
          "sun",
          "small",
          "big"
        ],
        "c": 1
      },
      {
        "q": "“oy” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "flower",
          "tree",
          "moon",
          "star"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “oy” ma’nosini bildiradi?",
        "a": [
          "train",
          "car",
          "bus",
          "moon"
        ],
        "c": 3
      },
      {
        "q": "“moon” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "red",
          "blue",
          "ten",
          "oy"
        ],
        "c": 3
      },
      {
        "q": "“oy” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "long",
          "small",
          "big",
          "moon"
        ],
        "c": 3
      },
      {
        "q": "“yulduz” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "garden",
          "star",
          "tree",
          "flower"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “yulduz” ma’nosini bildiradi?",
        "a": [
          "bus",
          "star",
          "six",
          "train"
        ],
        "c": 1
      },
      {
        "q": "“star” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "green",
          "red",
          "yulduz",
          "blue"
        ],
        "c": 2
      },
      {
        "q": "“yulduz” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "small",
          "star",
          "short",
          "long"
        ],
        "c": 1
      },
      {
        "q": "“daraxt” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "flower",
          "tree",
          "city",
          "garden"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “daraxt” ma’nosini bildiradi?",
        "a": [
          "train",
          "tree",
          "seven",
          "six"
        ],
        "c": 1
      },
      {
        "q": "“tree” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "daraxt",
          "blue",
          "green",
          "yellow"
        ],
        "c": 0
      },
      {
        "q": "“daraxt” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "short",
          "good",
          "long",
          "tree"
        ],
        "c": 3
      },
      {
        "q": "“gul” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "city",
          "flower",
          "village",
          "garden"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “gul” ma’nosini bildiradi?",
        "a": [
          "six",
          "seven",
          "eight",
          "flower"
        ],
        "c": 3
      },
      {
        "q": "“flower” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "yellow",
          "gul",
          "white",
          "green"
        ],
        "c": 1
      },
      {
        "q": "“gul” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "good",
          "flower",
          "bad",
          "short"
        ],
        "c": 1
      },
      {
        "q": "“bog‘” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "village",
          "city",
          "road",
          "garden"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “bog‘” ma’nosini bildiradi?",
        "a": [
          "nine",
          "eight",
          "seven",
          "garden"
        ],
        "c": 3
      },
      {
        "q": "“garden” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "bog‘",
          "black",
          "white",
          "yellow"
        ],
        "c": 0
      },
      {
        "q": "“bog‘” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "good",
          "bad",
          "garden",
          "beautiful"
        ],
        "c": 2
      },
      {
        "q": "“shahar” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "village",
          "city",
          "car",
          "road"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “shahar” ma’nosini bildiradi?",
        "a": [
          "nine",
          "ten",
          "eight",
          "city"
        ],
        "c": 3
      },
      {
        "q": "“city” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "big",
          "white",
          "shahar",
          "black"
        ],
        "c": 2
      },
      {
        "q": "“shahar” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "city",
          "fast",
          "beautiful",
          "bad"
        ],
        "c": 0
      },
      {
        "q": "“qishloq” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "village",
          "road",
          "bus",
          "car"
        ],
        "c": 0
      },
      {
        "q": "Qaysi inglizcha so‘z “qishloq” ma’nosini bildiradi?",
        "a": [
          "village",
          "red",
          "ten",
          "nine"
        ],
        "c": 0
      },
      {
        "q": "“village” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "big",
          "qishloq",
          "small",
          "black"
        ],
        "c": 1
      },
      {
        "q": "“qishloq” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "fast",
          "village",
          "beautiful",
          "slow"
        ],
        "c": 1
      },
      {
        "q": "“yo‘l” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "train",
          "bus",
          "car",
          "road"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “yo‘l” ma’nosini bildiradi?",
        "a": [
          "blue",
          "red",
          "road",
          "ten"
        ],
        "c": 2
      },
      {
        "q": "“road” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "long",
          "small",
          "big",
          "yo‘l"
        ],
        "c": 3
      },
      {
        "q": "“yo‘l” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "fast",
          "slow",
          "to run",
          "road"
        ],
        "c": 3
      },
      {
        "q": "“mashina” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "six",
          "bus",
          "car",
          "train"
        ],
        "c": 2
      },
      {
        "q": "Qaysi inglizcha so‘z “mashina” ma’nosini bildiradi?",
        "a": [
          "car",
          "blue",
          "red",
          "green"
        ],
        "c": 0
      },
      {
        "q": "“car” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "small",
          "long",
          "mashina",
          "short"
        ],
        "c": 2
      },
      {
        "q": "“mashina” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to run",
          "car",
          "slow",
          "to read"
        ],
        "c": 1
      },
      {
        "q": "“avtobus” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "six",
          "bus",
          "seven",
          "train"
        ],
        "c": 1
      },
      {
        "q": "Qaysi inglizcha so‘z “avtobus” ma’nosini bildiradi?",
        "a": [
          "yellow",
          "green",
          "blue",
          "bus"
        ],
        "c": 3
      },
      {
        "q": "“bus” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "good",
          "long",
          "short",
          "avtobus"
        ],
        "c": 3
      },
      {
        "q": "“avtobus” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to read",
          "bus",
          "to write",
          "to run"
        ],
        "c": 1
      },
      {
        "q": "“poyezd” so‘zining ingliz tilidagi tarjimasini toping.",
        "a": [
          "eight",
          "six",
          "seven",
          "train"
        ],
        "c": 3
      },
      {
        "q": "Qaysi inglizcha so‘z “poyezd” ma’nosini bildiradi?",
        "a": [
          "yellow",
          "white",
          "green",
          "train"
        ],
        "c": 3
      },
      {
        "q": "“train” so‘zining o‘zbekcha ma’nosini toping.",
        "a": [
          "short",
          "poyezd",
          "bad",
          "good"
        ],
        "c": 1
      },
      {
        "q": "“poyezd” ma’nosiga mos inglizcha so‘zni belgilang.",
        "a": [
          "to speak",
          "train",
          "to read",
          "to write"
        ],
        "c": 1
      }
    ]
  }
};

module.exports = ALL_TESTS;

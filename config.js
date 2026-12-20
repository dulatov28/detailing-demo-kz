window.STUDIO_CONFIG = {
  brandName: "ГРАНЬ",
  brandSub: "Детейлинг",
  city: "Алматы",
  cityPrepositional: "в Алматы",
  phoneDisplay: "+7 (707) 842-19-30",
  phoneHref: "tel:+77078421930",
  telegramUsername: "gran_detailing_kz",
  whatsappNumber: "77078421930",
  address: "пр. Аль-Фараби, 140А, бокс 4",
  workingHours: "Ежедневно с 10:00 до 21:00",
  yandexRating: "5.0",
  yandexReviewsCount: "164 отзыва в 2ГИС",
  telegramBotToken: "",
  telegramChatId: "",

  carClasses: [
    { id: "sedan", name: "Седан / хэтчбек", examples: "Camry, BMW 3, Zeekr 001", multiplier: 1.0 },
    { id: "crossover", name: "Кроссовер", examples: "Lexus RX, BMW X3, Hyundai Tucson", multiplier: 1.15 },
    { id: "suv", name: "Внедорожник", examples: "Land Cruiser 300, Li9, BMW X5, LX", multiplier: 1.3 },
    { id: "coupe", name: "Спорт / купе", examples: "Porsche 911, AMG GT, BMW M4", multiplier: 1.25 }
  ],

  services: [
    {
      id: "ppf-front",
      name: "Оклейка зон риска полиуретаном",
      desc: "Бампер, капот, крылья, фары, стойки и зеркала, плёнка 200 мкм",
      basePrice: 380000,
      days: 2,
      defaultSelected: true
    },
    {
      id: "ppf-full",
      name: "Полная оклейка кузова",
      desc: "Глянцевый или матовый полиуретан с подворотами, гарантия 5 лет",
      basePrice: 1150000,
      days: 4,
      defaultSelected: false
    },
    {
      id: "polish-ceramic",
      name: "Полировка и керамика в 2 слоя",
      desc: "Убираем паутинку и следы моек, закрываем лак керамикой",
      basePrice: 190000,
      days: 2,
      defaultSelected: true
    },
    {
      id: "interior",
      name: "Химчистка салона",
      desc: "Чистка кожи, алькантары, пластика и пола, затем защита кожи",
      basePrice: 95000,
      days: 1,
      defaultSelected: false
    },
    {
      id: "antichrome",
      name: "Антихром",
      desc: "Оклейка молдингов, решётки и шильдиков в чёрный глянец или сатин",
      basePrice: 75000,
      days: 1,
      defaultSelected: false
    },
    {
      id: "soundproof",
      name: "Шумоизоляция арок и дверей",
      desc: "Убираем гул от резины и дороги, собираем обшивку без сверчков",
      basePrice: 150000,
      days: 1,
      defaultSelected: false
    }
  ],

  packages: [
    {
      id: "pkg-new",
      name: "Защита нового авто",
      summary: "Чтобы не ловить сколы с первых километров",
      priceFrom: "от 380 000 ₸",
      duration: "2 дня",
      features: [
        "Оклейка всей передней части полиуретаном 200 мкм",
        "Плёнка под ручки, на пороги и погрузочную зону багажника",
        "Керамика на остальные детали и антидождь на стёкла"
      ],
      selectServices: ["ppf-front"]
    },
    {
      id: "pkg-gloss",
      name: "Полировка и керамика",
      summary: "Убрать мутность и царапины после обычных моек",
      priceFrom: "от 190 000 ₸",
      duration: "2 дня",
      features: [
        "Трёхфазная мойка, снятие битума и металлических вкраплений",
        "Восстановительная полировка кузова в 2–3 прохода",
        "2 слоя керамики 9H и чернение резины"
      ],
      selectServices: ["polish-ceramic"]
    },
    {
      id: "pkg-interior",
      name: "Чистый салон",
      summary: "Полная уборка и защита кожи без жирного блеска",
      priceFrom: "от 95 000 ₸",
      duration: "1 день",
      features: [
        "Чистка кожи, алькантары, потолка, ковролина и багажника",
        "Матовый крем для кожи, чтобы сиденья не трескались",
        "Озонация кондиционера и удаление запахов"
      ],
      selectServices: ["interior"]
    },
    {
      id: "pkg-vip",
      name: "Полный комплекс",
      summary: "Кузов целиком в плёнку, антихром и салон",
      priceFrom: "от 1 250 000 ₸",
      duration: "5 дней",
      features: [
        "Полная оклейка кузова в глянцевый или матовый полиуретан",
        "Химчистка салона с защитой кожи",
        "Антихром молдингов, полировка глянцевых стоек и антидождь"
      ],
      selectServices: ["ppf-full", "interior", "antichrome"]
    }
  ],

  portfolio: [
    {
      title: "Porsche 911 Carrera 4S",
      category: "polish",
      categoryLabel: "Полировка и керамика",
      work: "Полировка кузова и 2 слоя керамики",
      duration: "2 дня",
      image: "assets/hero-car.jpg"
    },
    {
      title: "BMW X5 M Sport",
      category: "ppf",
      categoryLabel: "Оклейка плёнкой",
      work: "Полная оклейка в сатиновый полиуретан с подворотами",
      duration: "4 дня",
      image: "assets/ppf-wrap.jpg"
    },
    {
      title: "Mercedes-AMG GT",
      category: "polish",
      categoryLabel: "Полировка и керамика",
      work: "Удаление паутинки после моек и керамика",
      duration: "2 дня",
      image: "assets/after-paint.jpg"
    },
    {
      title: "Audi RS Q8",
      category: "interior",
      categoryLabel: "Салон",
      work: "Химчистка кожи Nappa, алькантары и защита сидений",
      duration: "1 день",
      image: "assets/interior-leather.jpg"
    }
  ],

  reviews: [
    {
      author: "Арман",
      car: "Li9 Ultra",
      text: "Загнал машину сразу после получения на полную оклейку в мат и защиту экрана в салоне. Края везде подвернули, стыков не видно. Каждый вечер скидывали фото в WhatsApp."
    },
    {
      author: "Тимур",
      car: "Toyota Camry 75",
      text: "Чёрный кузов за два года на мойках весь покрылся паутинкой. После полировки и керамики цвет стал реально глубоким, как новый. По цене вышло ровно столько, сколько назвали сразу."
    },
    {
      author: "Алия",
      car: "Lexus RX 350",
      text: "Делала химчистку светлого салона и защиту кожи. Отмыли следы от джинсов на водительском кресле, запаха химии нет, кожа осталась матовой."
    }
  ]
};

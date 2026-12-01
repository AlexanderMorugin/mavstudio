import { COMPANY_NAME } from "../meta";

const siteName = "landing";
const siteTitle = "Лендинг";

const priceData = {
  min: 10000,
  normal: 50000,
  full: 100000,
};

const siteMeta = {
  siteMetaTitle: `Лендинг ${COMPANY_NAME}`,
  siteMetaDescription: `Лендинг ${COMPANY_NAME}`,
  siteMetaImage: "https://mavstudio.ru/img/meta/meta-site-landing-1200-630.jpg",
};

export const siteLanding = {
  name: siteName,
  pageTitle: siteTitle,
  siteMeta: siteMeta,

  listCard: {
    name: siteName,
    title: siteTitle,
    subtitle: "Одностраничный",
    description: "Рекламный, рассылочный, для промо-акций",
    route: `/site/${siteName}`,
    price: priceData.min,
  },

  cardTitle: {
    titleOne: "Разрабатываем одностраничные ",
    titleOneBack: "Разрабатываем",

    titleTwo: "сайты лендинги ",
    titleTwoBack: "сайты",
    titleTwoDoubleBack: "лендинги",

    titleThree: "по вашему заказу.",
    titleThreeBack: "заказу",
  },

  cardSubtitle:
    "cardSubtitle cardSubtitle cardSubtitle cardSubtitle cardSubtitle cardSubtitle cardSubtitle cardSubtitle cardSubtitle cardSubtitle cardSubtitle cardSubtitle cardSubtitle cardSubtitle cardSubtitle cardSubtitle cardSubtitle cardSubtitle cardSubtitle cardSubtitle cardSubtitle cardSubtitle cardSubtitle cardSubtitle cardSubtitle cardSubtitle cardSubtitle cardSubtitle cardSubtitle cardSubtitle",

  price: priceData,

  advantage: [
    {
      id: 0,
      name: "isBad",
      title: "Недостатки",
      text: "Разрабатываем Недостатки Разрабатываем Недостатки Разрабатываем Недостатки Разрабатываем Недостатки Разрабатываем Недостатки Разрабатываем Недостатки",
    },
    {
      id: 1,
      name: "isGood",
      title: "Достоинства",
      text: "Разрабатываем Достоинства Разрабатываем Достоинства Разрабатываем Достоинства Разрабатываем Достоинства Разрабатываем Достоинства Разрабатываем Достоинства",
    },
  ],

  description: [
    {
      id: 1,
      title: "Описание 1",
      textOne:
        "Разрабатываем Описание 1 Разрабатываем Описание 1 Разрабатываем Описание 1 Разрабатываем Описание 1",
      textTwo:
        "Разрабатываем сайты лендинги Разрабатываем сайты лендинги Разрабатываем сайты лендинги Разрабатываем сайты лендинги Разрабатываем сайты лендинги",
    },
    {
      id: 2,
      title: "Описание 2",
      textOne:
        "Разрабатываем одностраничные Описание 2 Разрабатываем одностраничные Описание 2 Разрабатываем одностраничные Описание 2",
      textTwo:
        "Разрабатываем сайты лендинги Описание 2 Разрабатываем сайты лендинги Описание 2 Разрабатываем сайты лендинги Описание 2 Разрабатываем сайты лендинги Описание 2",
    },
  ],

  example: {
    slug: `example-${siteName}`,
    title: "Образец лендинга",
    subtitle: "Одностраничные сайты могут быть разного дизайна и наполнения.",

    background: {
      image3840: "/img/landing/landing-bg-3840-2000.webp",
      image1920: "/img/landing/landing-bg-1920-1600.webp",
      image1280: "/img/landing/landing-bg-1280-1600.webp",
      image768: "/img/landing/landing-bg-768-2500.webp",
      title: "Slide One",
    },

    nav: [
      {
        id: 0,
        title: "Cards-One",
        anchor: "Cards-One",
      },
      {
        id: 1,
        title: "Cards-Two",
        anchor: "Cards-Two",
      },
      {
        id: 2,
        title: "Carousel",
        anchor: "carousel",
      },
      {
        id: 3,
        title: "BlockCard-One",
        anchor: "BlockCard-One",
      },
      {
        id: 4,
        title: "BlockCard-Two",
        anchor: "BlockCard-Two",
      },
      {
        id: 5,
        title: "BlockCard-Three",
        anchor: "BlockCard-Three",
      },
    ],

    hero: {
      name: siteName,
      title: "Hero Title лендинга",
      subtitle: "Одностраничные сайты могут быть разного дизайна и наполнения.",
    },

    cards: [
      {
        id: 0,
        anchor: "Cards-One",
        title: "Card One Title",
        subtitle:
          "Краткое описание в нескольких словах, чтобы не вчитываясь в весь блок было бы немного понятно о чём идет речь.",
        image768: "/img/landing/landing-card-768-300.webp",
        image300: "/img/landing/landing-card-300-300.webp",
        textOne:
          "Блоки, так же как другие элементы лендинга, могут быть различного дизайна и наполнения. Фото на сайте рекомендуется использовать свои и без компьютерной обработки.",
        textTwo:
          "Конечно же возможно использование разной анимации, не мешающей восприятию информации. Примеры анимации смотрите на страницах нашего сайта. Их много.",
      },
      {
        id: 1,
        anchor: "Cards-Two",
        title: "Card Two Title",
        subtitle:
          "Краткое описание в нескольких словах, чтобы не вчитываясь в весь блок было бы немного понятно о чём идет речь.",
        image768: "/img/landing/landing-card-768-300.webp",
        image300: "/img/landing/landing-card-300-300.webp",
        textOne:
          "Блоки, так же как другие элементы лендинга, могут быть различного дизайна и наполнения. Фото на сайте рекомендуется использовать свои и без компьютерной обработки.",
        textTwo:
          "Конечно же возможно использование разной анимации, не мешающей восприятию информации. Примеры анимации смотрите на страницах нашего сайта. Их много.",
      },
    ],

    carousel: [
      {
        id: 0,
        image3840: "/img/landing/landing-carousel-3840-700.webp",
        image1920: "/img/landing/landing-carousel-1920-700.webp",
        image1280: "/img/landing/landing-carousel-1280-500.webp",
        image1024: "/img/landing/landing-carousel-1024-500.webp",
        image768: "/img/landing/landing-carousel-768-500.webp",
        title: "Slide One",
      },
      {
        id: 1,
        image3840: "/img/landing/landing-carousel-3840-700.webp",
        image1920: "/img/landing/landing-carousel-1920-700.webp",
        image1280: "/img/landing/landing-carousel-1280-500.webp",
        image1024: "/img/landing/landing-carousel-1024-500.webp",
        image768: "/img/landing/landing-carousel-768-500.webp",
        title: "Slide Two",
      },
      {
        id: 2,
        image3840: "/img/landing/landing-carousel-3840-700.webp",
        image1920: "/img/landing/landing-carousel-1920-700.webp",
        image1280: "/img/landing/landing-carousel-1280-500.webp",
        image1024: "/img/landing/landing-carousel-1024-500.webp",
        image768: "/img/landing/landing-carousel-768-500.webp",
        title: "Slide Three",
      },
      {
        id: 3,
        image3840: "/img/landing/landing-carousel-3840-700.webp",
        image1920: "/img/landing/landing-carousel-1920-700.webp",
        image1280: "/img/landing/landing-carousel-1280-500.webp",
        image1024: "/img/landing/landing-carousel-1024-500.webp",
        image768: "/img/landing/landing-carousel-768-500.webp",
        title: "Slide Four",
      },
      {
        id: 4,
        image3840: "/img/landing/landing-carousel-3840-700.webp",
        image1920: "/img/landing/landing-carousel-1920-700.webp",
        image1280: "/img/landing/landing-carousel-1280-500.webp",
        image1024: "/img/landing/landing-carousel-1024-500.webp",
        image768: "/img/landing/landing-carousel-768-500.webp",
        title: "Slide Five",
      },
    ],

    block: {
      title: "Block Landing Title",
      subtitle:
        "Краткое описание в нескольких словах, чтобы не вчитываясь в весь блок было бы немного понятно о чём идет речь.",

      cards: [
        {
          id: 0,
          anchor: "BlockCard-One",
          title: "Card One Title",
          image768: "/img/landing/landing-card-768-300.webp",
          image300: "/img/landing/landing-card-300-300.webp",
          textOne:
            "Блоки, так же как другие элементы лендинга, могут быть различного дизайна и наполнения. Фото на сайте рекомендуется использовать свои и без компьютерной обработки.",
        },
        {
          id: 1,
          anchor: "BlockCard-Two",
          title: "Card Two Title",
          image768: "/img/landing/landing-card-768-300.webp",
          image300: "/img/landing/landing-card-300-300.webp",
          textOne:
            "Блоки, так же как другие элементы лендинга, могут быть различного дизайна и наполнения. Фото на сайте рекомендуется использовать свои и без компьютерной обработки.",
        },
        {
          id: 2,
          anchor: "BlockCard-Three",
          title: "Card Three Title",
          image768: "/img/landing/landing-card-768-300.webp",
          image300: "/img/landing/landing-card-300-300.webp",
          textOne:
            "Блоки, так же как другие элементы лендинга, могут быть различного дизайна и наполнения. Фото на сайте рекомендуется использовать свои и без компьютерной обработки.",
        },
      ],
    },
  },

  descriptionAfterExample: [
    {
      id: 1,
      title: "Описание после Лендинга 1",
      textOne:
        "Разрабатываем Описание 1 Разрабатываем Описание 1 Разрабатываем Описание 1 Разрабатываем Описание 1",
      textTwo:
        "Разрабатываем сайты лендинги Разрабатываем сайты лендинги Разрабатываем сайты лендинги Разрабатываем сайты лендинги Разрабатываем сайты лендинги",
    },
    {
      id: 2,
      title: "Описание после Лендинга 2",
      textOne:
        "Разрабатываем одностраничные Описание 2 Разрабатываем одностраничные Описание 2 Разрабатываем одностраничные Описание 2",
      textTwo:
        "Разрабатываем сайты лендинги Описание 2 Разрабатываем сайты лендинги Описание 2 Разрабатываем сайты лендинги Описание 2 Разрабатываем сайты лендинги Описание 2",
    },
  ],
};

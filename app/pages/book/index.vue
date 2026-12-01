<template>
  <ContainerPage desktopPadding>
    <Breadcrumbs :breadcrumbs="breadcrumbs" :route="SITE_URL + route.path" />
    <TitlePage title="Книги" subtitle="Моя библиотека" />
    <NuxtLink to="/book/author">Авторы</NuxtLink>
    <BookList :bookList="bookCatalog" />
  </ContainerPage>
</template>

<script setup lang="ts">
import { bookCatalog } from "~/mock/book/book-catalog";
import {
  SITE_URL,
  SITE_AUTHOR,
  SITE_NAME,
  BOOK_TITLE,
  BOOK_DESCRIPTION,
  BOOK_IMAGE,
} from "~/mock/meta";

const route = useRoute();

const breadcrumbs = [
  { name: "Главная", path: "/", content: "1" },
  {
    name: "Книги",
    path: route.path,
    content: "last",
  },
];

useHead({
  link: [{ rel: "canonical", href: `${SITE_URL}${route.path}` }],
});

useSeoMeta({
  title: `${BOOK_TITLE}`,
  description: `${BOOK_DESCRIPTION}`,
  author: `${SITE_AUTHOR}`,
  robots: "index, follow",
  ogTitle: `${BOOK_TITLE}`,
  ogDescription: `${BOOK_DESCRIPTION}`,
  ogImage: `${BOOK_IMAGE}`,
  ogUrl: `${SITE_URL}${route.path}`,
  ogSiteName: `${SITE_NAME}`,
  ogType: "website",
  ogLocale: "ru_RU",
});
</script>

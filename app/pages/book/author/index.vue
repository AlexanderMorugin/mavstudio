<template>
  <ContainerPage desktopPadding>
    <Breadcrumbs :breadcrumbs="breadcrumbs" :route="SITE_URL + route.path" />
    <TitlePage title="Авторы" subtitle="Моя библиотека" />
    <BookAuthorList :authorList="authorList" />
    <NuxtLink to="/book">Back to Book List</NuxtLink>
  </ContainerPage>
</template>

<script setup lang="ts">
import { bookCatalog } from "~/mock/book/book-catalog";
import { SITE_URL } from "~/mock/meta";

const route = useRoute();

const breadcrumbs = [
  { name: "Главная", path: "/", content: "1" },
  { name: "Книги", path: "/book", content: "2" },
  {
    name: "Авторы",
    path: route.path,
    content: "last",
  },
];

const authorList = computed(() => bookCatalog.map((item) => item.author));
</script>

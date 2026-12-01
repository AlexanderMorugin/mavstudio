<template>
  <ContainerPage desktopPadding>
    <Breadcrumbs :breadcrumbs="breadcrumbs" :route="SITE_URL + route.path" />
    <TitlePage
      :title="authorBookDataFetch?.author.name"
      subtitle="Моя библиотека"
    />

    <NuxtLink to="/book/author">Back to Book List</NuxtLink>
  </ContainerPage>
</template>

<script setup lang="ts">
import { bookCatalog } from "~/mock/book/book-catalog";

import { SITE_URL } from "~/mock/meta";

const route = useRoute();

const authorBookDataFetch = computed(() =>
  bookCatalog.find((item) => item.author.slug === route.params.slug),
);

const breadcrumbs = [
  { name: "Главная", path: "/", content: "1" },
  { name: "Книги", path: "/book", content: "2" },
  { name: "Авторы", path: "/book/author", content: "3" },
  {
    name: authorBookDataFetch.value?.author.name.split(" ")[0],
    path: route.path,
    content: "last",
  },
];
</script>

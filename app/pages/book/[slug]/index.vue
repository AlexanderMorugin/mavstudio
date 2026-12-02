<template>
  <ContainerPage desktopPadding>
    <Breadcrumbs :breadcrumbs="breadcrumbs" :route="SITE_URL + route.path" />
    <TitlePage
      :title="bookDataFetch?.name"
      :subtitle="bookDataFetch?.author.name"
    />
    <BookCard :bookData="bookDataFetch" />
    <!-- <span>{{ bookDataFetch }}</span> -->
    <NuxtLink to="/book">Back to Book List</NuxtLink>
  </ContainerPage>
</template>

<script setup lang="ts">
import { SITE_URL, SITE_AUTHOR, SITE_NAME } from "~/mock/meta";
import { bookCatalog } from "~/mock/book/book-catalog";

const route = useRoute();

const bookDataFetch = computed(() =>
  bookCatalog.find((item) => item.slug === route.params.slug),
);

const breadcrumbs = [
  { name: "Главная", path: "/", content: "1" },
  { name: "Книги", path: "/book", content: "2" },
  {
    name: bookDataFetch.value?.name.split(" ")[0],
    path: route.path,
    content: "last",
  },
];

useHead({
  link: [{ rel: "canonical", href: `${SITE_URL}${route.path}` }],
});

useSeoMeta({
  title: `${bookDataFetch.value?.form} ${bookDataFetch.value?.name}. ${bookDataFetch.value?.author.name}. ${bookDataFetch.value?.publisher}. ${bookDataFetch.value?.yearBook}.`,
  // description: `${BOOK_DESCRIPTION}`,
  author: `${SITE_AUTHOR}`,
  robots: "index, follow",
  ogTitle: `${bookDataFetch.value?.form} ${bookDataFetch.value?.name}. ${bookDataFetch.value?.author.name}. ${bookDataFetch.value?.publisher}. ${bookDataFetch.value?.yearBook}.`,
  // ogDescription: `${BOOK_DESCRIPTION}`,
  // ogImage: `${BOOK_IMAGE}`,
  ogUrl: `${SITE_URL}${route.path}`,
  ogSiteName: `${SITE_NAME}`,
  ogType: "website",
  ogLocale: "ru_RU",
});
</script>

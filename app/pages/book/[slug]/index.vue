<template>
  <ContainerPage desktopPadding>
    <h1>{{ bookDataFetch }}</h1>
    <NuxtLink to="/book">Back to Book List</NuxtLink>
  </ContainerPage>
</template>

<script setup lang="ts">
import { bookCatalog } from "~/mock/book/book-catalog";

const route = useRoute();

const bookDataFetch = computed(() =>
  bookCatalog.find((item) => item.slug === route.params.slug),
);
</script>

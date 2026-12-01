<template>
  <NuxtLink
    :to="`/book/author/${props.author.slug}`"
    class="bookAuthorListCard"
    >{{ props.author.name }}</NuxtLink
  >
</template>

<script setup lang="ts">
import type { IAuthorBook } from "~/types/book";

const props = defineProps<{
  author: IAuthorBook;
}>();
</script>

<style lang="scss" scoped>
.bookAuthorListCard {
}
</style>

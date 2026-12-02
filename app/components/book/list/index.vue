<template>
  <section class="bookList">
    <BookListCard
      v-for="(item, index) in props.bookList"
      :key="index"
      :book="item"
    />
  </section>
</template>

<script setup lang="ts">
import type { IBook } from "~/types/book";

const props = defineProps<{
  bookList: IBook[];
}>();
</script>

<style lang="scss" scoped>
.bookList {
  display: flex;
  flex-direction: column;
  gap: 40px;

  @media (max-width: 576px) {
    gap: 60px;
  }
}
</style>

<template>
  <section class="bookAuthorList">
    <BookAuthorListCard
      v-for="(item, index) in props.authorList"
      :key="index"
      :author="item"
    />
  </section>
</template>

<script setup lang="ts">
import type { IAuthorBook } from "~/types/book";

const props = defineProps<{
  authorList: IAuthorBook[];
}>();
</script>

<style lang="scss" scoped>
.bookAuthorList {
  display: flex;
  flex-direction: column;
  gap: 40px;
}
</style>

<template>
  <div class="bookCard">
    <EmblaOneCardCarousel
      v-if="props.bookData?.image"
      :listData="props.bookData.image"
      dots
    />
  </div>
</template>

<script setup lang="ts">
import type { IBook } from "~/types/book";

const props = defineProps<{
  bookData?: IBook;
}>();
</script>

<style lang="scss" scoped>
.bookCard {
  display: grid;
  grid-template-columns: 500px 1fr;
  column-gap: 40px;
}
</style>

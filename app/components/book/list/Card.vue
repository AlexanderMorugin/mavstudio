<template>
  <div class="bookListCard">
    <NuxtLink :to="`/book/${props.book.slug}`">
      <img
        :src="props.book.image[0]?.image500"
        :alt="props.book.image[0]?.title"
        :title="props.book.image[0]?.title"
        class="bookListCard__image"
      />
    </NuxtLink>
    <div class="bookListCard__text">
      <BookListCardLinkName
        :name="props.book.name"
        :form="props.book.form"
        :route="`/book/${props.book.slug}`"
      />
      <BookListCardLinkAuthor
        :authorName="props.book.author.name"
        :authorRoute="`/book/author/${props.book.author.slug}`"
      />

      <ParagraphNormal
        >{{ props.book.yearBook }} г.&nbsp;&nbsp;&nbsp;{{
          props.book.publisher
        }}</ParagraphNormal
      >
    </div>
  </div>
</template>

<script setup lang="ts">
import type { IBook } from "~/types/book";

const props = defineProps<{
  book: IBook;
}>();
</script>

<style lang="scss" scoped>
.bookListCard {
  display: grid;
  grid-template-columns: 100px 1fr;
  gap: 20px;

  @media (max-width: 576px) {
    grid-template-columns: 60px 1fr;
    gap: 10px;
  }

  &__image {
    width: 100%;
  }

  &__text {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
}
</style>

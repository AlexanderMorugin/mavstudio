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

      <span class="bookListCard__span"
        >{{ props.book.form }}. {{ props.book.publisher }}.
        {{ props.book.yearBook }} г.</span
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
    grid-template-columns: 1fr;
    gap: 10px;
  }

  &__image {
    width: 100%;
    object-fit: cover;

    @media (max-width: 576px) {
      height: 200px;
    }

    @media (max-width: 389px) {
      height: 160px;
    }
  }

  &__text {
    display: flex;
    flex-direction: column;
    gap: 2px;

    @media (max-width: 576px) {
      gap: 6px;
    }
  }

  &__span {
    font-size: 14px;
    line-height: 1.2;
    color: $white-mask-one;
    padding-top: 4px;
  }
}
</style>

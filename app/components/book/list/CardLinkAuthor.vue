<template>
  <NuxtLink :to="props.authorRoute" class="bookListCardLinkAuthor">
    {{ props.authorName }}
  </NuxtLink>
</template>

<script lang="ts" setup>
const props = defineProps<{
  authorName: string;
  authorRoute: string;
}>();
</script>

<style lang="scss" scoped>
.bookListCardLinkAuthor {
  line-height: 1.2;
  color: $orange-four;
  // text-decoration: underline;
  transition: 0.2s ease;

  &:hover {
    color: $white-one;
  }
}
</style>

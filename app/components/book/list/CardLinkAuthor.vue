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
  display: block;
  width: fit-content;
  line-height: 1.2;
  text-decoration: 1px underline dashed $white-mask-three;
  text-underline-offset: 4px;
  color: $orange-four;
  transition: 0.2s ease;

  &:hover {
    color: $white-mask-one;
    text-decoration: 1px underline dashed $white-one;
  }
}
</style>

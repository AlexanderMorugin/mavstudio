<template>
  <NuxtLink :to="props.route" class="bookListCardLinkName">
    <h2 class="bookListCardLinkName__title">
      {{ props.name }}
    </h2>
  </NuxtLink>
</template>

<script lang="ts" setup>
const props = defineProps<{
  name: string;
  form: string;
  route: string;
}>();
</script>

<style lang="scss" scoped>
.bookListCardLinkName {
  display: flex;
  width: fit-content;

  &__title {
    font-size: 24px;
    line-height: 1.3;
    text-decoration: 1px underline dashed $white-mask-three;
    text-underline-offset: 6px;
    transition: 0.2s ease;

    @media (max-width: 576px) {
      font-size: 18px;
    }

    &:hover {
      color: $white-mask-one;
      text-decoration: 1px underline dashed $white-one;
    }
  }
}
</style>

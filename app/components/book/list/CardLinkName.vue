<template>
  <div class="bookListCardLinkName">
    <NuxtLink :to="props.route">
      <h2 class="bookListCardLinkName__title">
        {{ props.name }}
      </h2>
    </NuxtLink>
    <p class="bookListCardLinkName__form">{{ props.form }}</p>
  </div>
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
  // align-items: center;
  align-items: end;
  gap: 10px;
  width: fit-content;

  &__title {
    font-family: "Montserrat-Medium", sans-serif;
    font-size: 28px;
    // line-height: 1.2;
    color: $orange-four;
    // text-decoration: underline;
    transition: 0.2s ease;

    // border: 1px solid red;

    @media (max-width: 576px) {
      font-size: 24px;
    }

    &:hover {
      color: $white-one;
    }
  }

  &__form {
    // vertical-align: middle;
    // vertical-align: 4px;
    line-height: 1.2;
    text-transform: lowercase;

    // border: 1px solid red;

    // @media (max-width: 576px) {
    // line-height: 24px;
    // }
  }
}
</style>

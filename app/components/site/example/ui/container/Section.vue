<template>
  <section class="siteExampleUiContainerSection">
    <slot />
  </section>
</template>

<style lang="scss" scoped>
.siteExampleUiContainerSection {
  background: $white-one;
  padding-top: 60px;
  padding-bottom: 30px;
  border-radius: 30px;

  @media (max-width: 576px) {
    border-radius: 20px;
  }
}
</style>

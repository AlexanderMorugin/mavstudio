<template>
  <!-- <h1>{{ route }}</h1> -->
  <div class="siteData">
    <SiteExample :siteData="siteDataFetch!.siteData" />
  </div>
</template>

<script setup lang="ts">
import { siteCatalog } from "~/mock/site/site-catalog";

const route = useRoute();

const siteDataFetch = computed(() =>
  siteCatalog.find((item) => item.siteData.name === route.params.route),
);
</script>

<style lang="scss" scoped>
.siteData {
  padding: 100px;

  @media (max-width: 1023px) {
    padding: 60px;
  }

  @media (max-width: 576px) {
    padding-left: 0;
    padding-right: 0;
  }
}
</style>

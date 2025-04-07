<template>
  <HeadBar></HeadBar>
  <yk-space dir="vertical" style="width: 100%;" size="l">
    <TopTitle name="摄影图库" :isSearch="true" style="margin-bottom: 8px;"></TopTitle>
    <subset :classify="1"></subset>
    <gallery></gallery>
  </yk-space>
</template>

<script setup lang="ts" name="GalleryView">
import TopTitle from '../components/bar/TopTitle.vue';
import subset from '../components/subset/subset.vue';
import gallery from '../components/gallery/gallery.vue';
import HeadBar from '../components/bar/HeadBar.vue';

</script>

<style lang="less" scoped>

</style>
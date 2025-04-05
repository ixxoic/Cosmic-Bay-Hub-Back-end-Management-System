<template>
  <HeadBar></HeadBar>
  <div class="index-view">
    <MenuBar></MenuBar>
    <RouterView></RouterView>
  </div>
</template>

<script setup lang="ts" name="IndexView">
import MenuBar from '../components/bar/MenuBar.vue';
import HeadBar from '../components/bar/HeadBar.vue';
</script>

<style lang="less" scoped>
  .index-view {
    padding-left: 200px;
  }
</style>
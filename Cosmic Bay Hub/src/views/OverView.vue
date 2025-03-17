<template>
  <yk-space dir="vertical" size="xl">
    <TopTitle :is-search="false"></TopTitle>
    <gather></gather>
  </yk-space>
</template>

<script setup lang="ts" name="">
import TopTitle from '../components/bar/TopTitle.vue';
import gather from '../components/overview/gather.vue'
</script>

<style lang="less" scoped>

</style>
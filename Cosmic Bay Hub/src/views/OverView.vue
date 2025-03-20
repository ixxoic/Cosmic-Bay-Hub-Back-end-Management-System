<template>
  <yk-space dir="vertical" size="xl">
    <TopTitle :is-search="false"></TopTitle>
    <gather></gather>
    <yk-space style="width: 100%;">
      <datas></datas>
      <div class="report" style="background-color: #fff; height: 30px;">评论</div>
    </yk-space>
  </yk-space>
</template>

<script setup lang="ts" name="">
import TopTitle from '../components/bar/TopTitle.vue';
import gather from '../components/overview/gather.vue'
import datas from '../components/overview/datas.vue';
</script>

<style lang="less" scoped>

</style>
<template>
  <HeadBar></HeadBar>
  <yk-space dir="vertical" size="xl">
    <TopTitle :is-search="false" :name="name"></TopTitle>
    <gather></gather>
    <yk-space style="width: 100%;" size="xl">
      <datas></datas>
      <comment style="width: 50%;" :page-size="8" height="500px"></comment>
    </yk-space>
  </yk-space>
</template>

<script setup lang="ts" name="">
import TopTitle from '../components/bar/TopTitle.vue';
import gather from '../components/overview/gather.vue'
import datas from '../components/overview/datas.vue';
import { comment } from '../components/reply/index';
import HeadBar from '../components/bar/HeadBar.vue';

const name = "总览数据"
</script>

<style lang="less" scoped>

</style>
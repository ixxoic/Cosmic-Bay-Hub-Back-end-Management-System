<template>
  <HeadBar></HeadBar>
  <yk-space dir="vertical" style="width: 100%;" size="l">
    <TopTitle name="博客文章" :isSearch="true" style="margin-bottom: 8px;"></TopTitle>
    <subset :classify="0"></subset>
    <yk-space style="width: 100%;">
      <div style="width: 100%;">
        <articleView></articleView>
      </div>
      <labelView></labelView>
    </yk-space>
  </yk-space>
</template>

<script setup lang="ts" name="ArticleView">
import TopTitle from '../components/bar/TopTitle.vue';
import subset from '../components/subset/subset.vue';
import labelView from '../components/label/label.vue';
import articleView from '../components/article/article.vue';
import HeadBar from '../components/bar/HeadBar.vue';

</script>

<style lang="less" scoped>

</style>
<template>
  <HeadBar></HeadBar>
  <yk-space dir="vertical" style="width: 100%;" size="l">
    <TopTitle name="随笔随记" :isSearch="true" style="margin-bottom: 8px;"></TopTitle>
    <yk-space style="width: 100%;" size="l">
      <diary></diary>
      <diaryEditor style="flex: none; width: 600px;"></diaryEditor>
    </yk-space>
  </yk-space>
</template>

<script setup lang="ts" name="DiaryView">
import TopTitle from '../components/bar/TopTitle.vue';
import diary from '../components/diary/diary.vue';
import diaryEditor from '../components/diary/diaryEditor.vue';
import HeadBar from '../components/bar/HeadBar.vue';
</script>

<style lang="less" scoped>

</style>
<template>
  <HeadBar></HeadBar>
  <yk-space dir="vertical" style="width: 100%;" size="l">
    <TopTitle name="随笔随记" :isSearch="true" style="margin-bottom: 8px;" @search="search"></TopTitle>
    <yk-space style="width: 100%;" size="l">
      <diary :newDiary="newDiary" :serchTerm="serchTerm" :pageSize="3"></diary>
      <diaryEditor style="flex: none; width: 600px;" @diaryData="diaryData"></diaryEditor>
    </yk-space>
  </yk-space>
</template>

<script setup lang="ts" name="DiaryView">
import { ref } from 'vue';
import TopTitle from '../components/bar/TopTitle.vue';
import diary from '../components/diary/diary.vue';
import diaryEditor from '../components/diary/diaryEditor.vue';
import HeadBar from '../components/bar/HeadBar.vue';
import type { DiaryData } from '../utils/interface';

//搜索
const serchTerm = ref()
const search = (e: string) => {
  serchTerm.value = e;
}

//接收新建的日记
const newDiary = ref()
const diaryData = (e: DiaryData) => {
  console.log(e)
  newDiary.value = e
}
</script>

<style lang="less" scoped>

</style>
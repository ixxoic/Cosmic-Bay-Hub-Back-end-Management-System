<template>
  <HeadBar></HeadBar>
  <yk-space dir="vertical" style="width: 100%;" size="l">
    <TopTitle name="博客文章" :isSearch="true" style="margin-bottom: 8px;" @search="search"></TopTitle>
    <subset :classify="0" @nowSubset="nowSelect" v-show="!query"></subset>
    <yk-space style="width: 100%;">
      <div style="width: 100%;">
        <articleView style="width:100%" :state="nowState" :subsetId=nowSubset :searchTerm="searchTerm"></articleView>
      </div>
      <labelView></labelView>
    </yk-space>
  </yk-space>
</template>

<script setup lang="ts" name="ArticleView">
import { ref } from 'vue'
import TopTitle from '../components/bar/TopTitle.vue';
import subset from '../components/subset/subset.vue';
import labelView from '../components/label/label.vue';
import articleView from '../components/article/article.vue';
import HeadBar from '../components/bar/HeadBar.vue';

const nowState = ref<number|string>(-1)
const nowSubset = ref<number|string>(-1)

const nowSelect = (e: {id: number|string; type: string})=>{
  if(e.type == "state") {
    nowState.value = e.id
    nowSubset.value = -1
  } else if(e.type == "all") {
    nowState.value = -1
    nowSubset.value = -1
  } else if(e.type == "subset" || e.type == "exclude") {
    nowState.value = -1
    nowSubset.value = e.id
  }
}

//搜索功能
const searchTerm = ref<string>()  //搜索关键词
const query = ref<boolean>(false)   //搜索的时候控制不要显示分类框
const search = (e: string) => {
  searchTerm.value = e
  if (e) {
    query.value = true
  } else {
    query.value = false
  }
}

</script>

<style lang="less" scoped>

</style>
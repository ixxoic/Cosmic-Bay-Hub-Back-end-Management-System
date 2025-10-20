<template>
  <HeadBar></HeadBar>
  <yk-space dir="vertical" style="width: 100%;" size="l">
    <TopTitle name="摄影图库" :isSearch="true" style="margin-bottom: 8px;" @search="search"></TopTitle>
    <subset :classify="1" @nowSubset="nowSelect" v-show="!query"></subset>
    <gallery :subsetId="nowSubset" :searchTerm="searchTerm"></gallery>
  </yk-space>
</template>

<script setup lang="ts" name="GalleryView">
import { ref } from 'vue';
import TopTitle from '../components/bar/TopTitle.vue';
import subset from '../components/subset/subset.vue';
import gallery from '../components/gallery/gallery.vue';
import HeadBar from '../components/bar/HeadBar.vue';

const nowSubset = ref<number|string>(-1)

const nowSelect = (e: {id: number|string; type: string})=>{
  if(e.type == "all") {
    nowSubset.value = -1
  } else if(e.type == "subset" || e.type == "exclude") {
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
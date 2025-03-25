<template>
  <yk-space dir="vertical" style="width: 100%;" size="xl">
    <articleItem v-for="item in articleList" :data="item" :key="item.id"></articleItem>
  </yk-space>
</template>

<script setup lang="ts" name="articleView">
import { ref, onMounted } from 'vue';
import articleItem from './articleItem.vue';
import { mkarticle } from '../../mock/data';
import type { ArticleData } from '../../utils/interface';

const props = defineProps({
  pageSize: {
    type: Number,
    default: 6,
  },
  subsetId: {
    type: Number,
    default: -1,
  },
  state: {
    type: Number,
    default: 0,
  },
  searchTerm: {
    type: String,
    default: ""
  }
})

const request = {
  pageSize: props.pageSize,
  nowPage: 1,
  state: props.state,
  subsetId: props.subsetId,
  searchTerm: props.searchTerm,
  count: true,
}


//获取文章数据
//文章
const articleList = ref<ArticleData[]>([]);
//文章总数
const count = ref<number>(0);

const getArticleData = (e: boolean) => {
  if (e) {
    count.value = mkarticle.count
  }
  let arr = mkarticle.list.slice(
    (request.nowPage - 1) * request.pageSize,
    request.nowPage * request.pageSize
  )
  articleList.value = [...arr]
}

onMounted(() => {
  getArticleData(true)
})

</script>

<style lang="less" scoped>

</style>
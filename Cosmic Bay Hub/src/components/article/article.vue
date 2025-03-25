<template>
  <yk-space dir="vertical" style="width: 100%;" size="xl">
    <articleItem v-for="item in articleList" :data="item" :key="item.id"
      @delete="deleteArticle" @state="updateState">
    </articleItem>
    <div class="pagination">
      <yk-pagination :total="count" size="m" @change="changePage"></yk-pagination>
    </div>
  </yk-space>
</template>

<script setup lang="ts" name="articleView">
import { ref, onMounted,getCurrentInstance } from 'vue';
import articleItem from './articleItem.vue';
import { mkarticle } from '../../mock/data';
import type { ArticleData } from '../../utils/interface';

const proxy:any = getCurrentInstance()?.proxy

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

//删除文章
//这个参数是emits传过来的参数，不是上面获取的
const deleteArticle = (e: number) => {
  articleList.value = articleList.value.filter((obj: any) => {
    return obj.id !== e
  })
  proxy.$message({ type: 'primary', message: '删除完成' });
}
//修改文章状态
const updateState = (e: any) => {
  articleList.value.filter((item: { id: number; state: number }) => {
    if (item.id == e.id) {
      item.state = e.state
      if (e.state === 1) {
        proxy.$message({ type: 'primary', message: '发布成功' });
      }
      else {
        proxy.$message({ type: 'primary', message: '已撤回' });
      }
    }
  })
}

//翻页
const changePage = (e: number) => {
  request.nowPage = e;
  getArticleData(false)   //翻页的时候没必要获取页数总数了
}

onMounted(() => {
  getArticleData(true)
})

</script>

<style lang="less" scoped>

  .pagination {
      padding: @space-s 0 @space-xl;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      width: 100%;  
    }
</style>
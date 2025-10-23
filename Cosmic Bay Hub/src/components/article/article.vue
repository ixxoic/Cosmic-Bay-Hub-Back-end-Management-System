<template>
  <div>
    <yk-space dir="vertical" style="width: 100%;" size="xl">
      <articleItem v-for="item in articleList" :data="item" :key="item.id"
        @delete="deleteArticle" @state="updateState" :searchTerm="props.searchTerm">
      </articleItem>
      <div class="pagination" v-show="count/props.pageSize > 1">
        <yk-pagination :total="count" size="m" @change="changePage" :default-page-size="props.pageSize"></yk-pagination>
      </div>
    </yk-space>
    <div class="empty" v-show="count==0">
      <yk-empty description="没有对应内容" type="secondary" />
    </div>
  </div>
</template>

<script setup lang="ts" name="articleView">
import { onMounted, watch } from 'vue';
import articleItem from './articleItem.vue';
import { useArticle } from '../../hooks/article';
import { useUserStore } from '../../store/userStore';

const userStore = useUserStore();

const { getArticleData, articleList, count, updateState, deleteArticle } = useArticle();

const props = defineProps({
  pageSize: {
    type: Number,
    default: 3,
  },
  subsetId: {
    type: [Number, String],
    default: -1,
  },
  state: {
    type: [Number, String],
    default: -1,
  },
  searchTerm: {
    type: String,
    default: ""
  }
})

//如果classify是0搜索获取到的就是摄影图库
//如果是1就是博客文章
const request = {
  token: userStore.token,
  pageSize: props.pageSize,
  nowPage: 1,
  state: props.state,
  subsetId: props.subsetId,
  serchTerm: props.searchTerm,
  count: true,
  classify: 0,
}

//删除文章
//这个参数是emits传过来的参数，不是上面获取的
// const deleteArticle = (e: number) => {
//   articleList.value = articleList.value.filter((obj: any) => {
//     return obj.id !== e
//   })
//   proxy.$message({ type: 'primary', message: '删除完成' });
// }

//翻页
const changePage = (e: number) => {
  request.nowPage = e;
  getArticleData(request)   //翻页的时候没必要获取页数总数了
}

watch(
  props,()=>{
    //查询数据
    request.nowPage = 1;
    request.state = props.state;
    request.subsetId = props.subsetId;
    request.serchTerm = props.searchTerm

    getArticleData(request)
  }
)

onMounted(() => {
  getArticleData(request)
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

  .empty {
    height: 400px;
    display: flex;
    justify-content: center;
    align-items: center;
  }
</style>
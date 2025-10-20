<template>
  <div class="gallery">
    <div class="gallery_content">
      <div class="gallery_content_files">
        <galleryItem v-for="item in articleList" :data="item" :key="item.id"
          @delete="deleteArticle" @state="updateState" :searchTerm="props.searchTerm">
        </galleryItem> 
      </div>
    </div>
    <div class="pagination" v-show="count/props.pageSize > 1">
      <yk-pagination :total="count" size="m" @change="changePage" :default-page-size="props.pageSize"></yk-pagination>
    </div> 
    <div class="empty" v-show="count==0">
      <yk-empty description="没有对应内容" type="secondary" />
    </div>
  </div>
</template>

<script setup lang="ts" name="galleryView">
import { onMounted, watch } from 'vue';
import galleryItem from './galleryItem.vue';

import { useArticle } from '../../hooks/article';
import { useUserStore } from '../../store/userStore';

const userStore = useUserStore();

const { getArticleData, articleList, count, updateState, deleteArticle } = useArticle();

const props = defineProps({
  pageSize: {
    type: Number,
    default: 4,
  },
  subsetId: {
    type: [Number, String],
    default: "",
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
  state: -1,
  subsetId: props.subsetId,
  serchTerm: props.searchTerm,
  count: true,
  classify: 1,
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
    // console.log(props.state, props.subsetId)
    //查询数据
    request.nowPage = 1;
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

.gallery {
  width: 100%;
  background: @bg-color-l;
  padding: 32px 24px 24px;
  border-radius: @radius-m;

  &_content {
    display: inline;

    &_files {
      display: grid;
      grid-template-columns: repeat(auto-fill, 238px);
      row-gap: 32px;
      column-gap: 24px;
      justify-content: center;
    }
  }

  .pagination {
      padding: @space-s 0;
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
}
</style>
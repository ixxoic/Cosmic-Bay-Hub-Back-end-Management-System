<template>
  <div class="gallery">
    <div class="gallery_content">
      <div class="gallery_content_files">
        <galleryItem v-for="item in articleList" :data="item" :key="item.id"
          @delete="deleteArticle" @state="updateState">
        </galleryItem>
      </div>
    </div>
    <div class="pagination">
      <yk-pagination :total="count" size="m" @change="changePage"></yk-pagination>
    </div>
  </div>
</template>

<script setup lang="ts" name="galleryView">
import { ref, onMounted, getCurrentInstance } from 'vue';
import { mkgallery } from '../../mock/data';
import type { ArticleData } from '../../utils/interface';
import galleryItem from './galleryItem.vue';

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
    count.value = mkgallery.count
  }
  let arr = mkgallery.list.slice(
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
}
</style>
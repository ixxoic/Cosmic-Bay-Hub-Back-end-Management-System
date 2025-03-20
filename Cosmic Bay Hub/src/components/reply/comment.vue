<template>
  <div class="card comment">
    <div class="card_title">
        <p class="card_title_name">评论 {{ count }}</p>
    </div>
    <yk-scrollbar ref="scrollbar" :height="height" style="padding: 0 24px;">
      <yk-space dir="vertical">
        <information v-for="item in comments" :key="item.id" :content="item" :isComment="true" @delete="deleteComment"></information>
      </yk-space>
    </yk-scrollbar>
    <div class="comment_pagination">
      <yk-pagination fix-width :total="count" style="margin-top: 12px" size="m" @change="changePage"/>
    </div>
  </div>
</template>

<script setup lang="ts" name="comment">
import { ref,onMounted,getCurrentInstance } from 'vue';
import information from './information.vue';
import { comment } from '../../mock/data';
import type { CommentProps } from './reply';

const proxy: any = getCurrentInstance()?.proxy


const props = withDefaults(defineProps<CommentProps>(), {
  pageSize: 8,
  height: "650px",
})

//总数
const count = ref<number>(279)
//数据内容
const comments = ref();

//请求
type Request = {
  token?: string;
  pageSize: number;
  nowPage: number;
}

const request: Request = {
  pageSize: props.pageSize,
  nowPage: 1,
}

//获取数据
//e表示是不是第一次获取总数
const getCommentData = () => {
  let data = comment.data;
  count.value = data.count;
  comments.value = data.list.slice(
    (request.nowPage - 1) * request.pageSize,
    request.nowPage * request.pageSize
  );
}

//翻页
//e是当前的页面
const changePage = (e: number) => {
  request.nowPage = e;
  getCommentData()
}

//删除评论
//注意是comments！！！
const deleteComment = (e: number) => {
  comments.value = comments.value.filter((obj: any) => {
    return obj.id !== e
  })
  proxy.$message({
    type: 'success',
    message: '删除成功！',
  })
}

onMounted(() => {
  getCommentData();
})

</script>

<style lang="less" scoped>
  .comment {
    padding: @space-xl 0 64px;
    position: relative;

    .card_title_name {
      padding: 0 @space-xl;
    }

    &_pagination {
      padding: @space-l @space-xl;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      border-top: 1px solid @line-color-s;
      position: absolute;
      bottom: 0;
      width: 100%;
      left: 0;
    }
  }
</style>
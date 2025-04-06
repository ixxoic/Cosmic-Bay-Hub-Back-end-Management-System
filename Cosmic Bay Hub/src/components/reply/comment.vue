<template>
  <div class="card comment">
    <div class="card_title">
        <p class="card_title_name">评论 {{ count }}</p>
    </div>
    <yk-scrollbar ref="scrollbar" :height="height" style="padding: 0 24px;">
      <yk-space dir="vertical">
        <information v-for="item in comments" :key="item.id" :content="item" :isComment="true" @delete="deleteComment" @isread="changeIsread"></information>
      </yk-space>
    </yk-scrollbar>
    <div class="pagination">
      <yk-pagination fix-width :total="count" style="margin-top: 12px" size="m" @change="changePage" :default-page-size="props.pageSize"/>
    </div>
  </div>
</template>

<script setup lang="ts" name="comment">
import { ref,onMounted,getCurrentInstance } from 'vue';
import information from './information.vue';
// import { comment } from '../../mock/data';
import type { CommentProps } from './reply';
import { commentApi,commentIsreadApi,deleteCommentApi } from '../../api';
import { useUserStore } from '../../store/userStore';
import { useCode } from '../../hooks/code';

const userStore = useUserStore();
const { tackleCode } = useCode();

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
  count?: boolean;  //是否获取当前评论总数
}

const request: Request = {
  pageSize: props.pageSize,
  nowPage: 1,
  token: userStore.token
}

//获取数据
//e表示是不是第一次获取总数
const getCommentData = (e: boolean) => {
  request.count = e;
  commentApi(request).then((res: any) => {
    if (tackleCode(res.code)) {
      if (res.data.count != -1) {   //这里判断是后端count初始值是-1，不处理一下无法正常显示翻页
       count.value = res.data.count; 
      }
      comments.value = res.data.result;
    }
  })
}

//翻页
//e是当前的页面
const changePage = (e: number) => {
  request.nowPage = e;
  getCommentData(false)
}

//删除评论
//注意是comments！！！
const deleteComment = (e: number) => {
  let request = {
    token: userStore.token,
    id: e,
  }
  deleteCommentApi(request).then((res: any) => {
    if (tackleCode(res.code)) {
      //前端的删除
      comments.value = comments.value.filter((obj: any) => {
        return obj.id !== e
      })
      proxy.$message({ type: 'success', message: '删除成功！', })
    }
  })
}

// 将评论变成已读
const changeIsread = (e: number) => {
  let request = {
    token: userStore.token,
    id: e,
  }
  commentIsreadApi(request).then((res: any) => {
    if (tackleCode(res.code)) {
      //处理前端的已读
      for (let i = 0; i < comments.value.length; i++) {
        if (comments.value[i].id == e) {
          comments.value[i].isread = 1;
        }
      }
    }
  })
}


onMounted(() => {
  getCommentData(true);
})

</script>

<style lang="less" scoped>
  .comment {
    padding: @space-xl 0 64px;
    position: relative;

    .card_title_name {
      padding: 0 @space-xl;
    }

    .pagination {
      padding: @space-l @space-xl;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      position: absolute;
      bottom: 0;
      width: 100%;
      left: 0;
    }

  }
</style>
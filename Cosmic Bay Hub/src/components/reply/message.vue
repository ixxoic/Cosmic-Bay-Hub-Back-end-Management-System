<template>
  <yk-drawer placement="right" :show="active" @close="closes" :title="'私信' + count">
    <yk-space dir="vertical">
        <information v-for="item in comments" :key="item.id" :content="item" :isComment="false" @delete="deleteComment"></information>
    </yk-space>
    <template #footer>
      <yk-pagination :total="count" simple @change="changePage"/>
    </template>
  </yk-drawer>
</template>

<script setup lang="ts" name="message">
import { toRefs } from 'vue';
import information from './information.vue';
import type { messageProps } from './reply';
import { ref,onMounted,getCurrentInstance } from 'vue';
import { comment } from '../../mock/data';

const proxy: any = getCurrentInstance()?.proxy

//默认是false是因为私信平常就是关着的
const props = withDefaults(defineProps<messageProps>(), {
  active: false,
  pageSize: 8,
})

const emits = defineEmits(['close'])

const { active } = toRefs(props)

const closes = () => {
  emits("close",false)
}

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

</style>
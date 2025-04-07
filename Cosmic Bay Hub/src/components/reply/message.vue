<template>
  <yk-drawer placement="right" :show="active" @close="closes" :title="'私信 ' + count">
    <yk-space dir="vertical">
        <information v-for="item in messages" :key="item.id" :content="item" :isComment="false" @delete="deleteMessage"></information>
    </yk-space>
    <template #footer>
      <yk-pagination :total="count" simple @change="changePage" :default-page-size="props.pageSize"/>
    </template>
  </yk-drawer>
</template>

<script setup lang="ts" name="message">
import { toRefs } from 'vue';
import information from './information.vue';
import type { messageProps } from './reply';
import { ref,onMounted,getCurrentInstance } from 'vue';
// import { comment } from '../../mock/data';
import { messageApi,deleteMessageApi } from '../../api';
import { useUserStore } from '../../store/userStore';
import { useCode } from '../../hooks/code';

const userStore = useUserStore();
const { tackleCode } = useCode();

const proxy: any = getCurrentInstance()?.proxy

//默认是false是因为私信平常就是关着的
const props = withDefaults(defineProps<messageProps>(), {
  active: false,
  pageSize: 4,
})

const emits = defineEmits(['close'])

const { active } = toRefs(props)

const closes = () => {
  emits("close",false)
}

//总数
const count = ref<number>()
//数据内容
const messages = ref();

//请求
type Request = {
  token?: string;
  pageSize: number;
  nowPage: number;
  count?: boolean;  //是否获取当前私信总数
}

const request: Request = {
  pageSize: props.pageSize,
  nowPage: 1,
  token: userStore.token
}

//获取数据
//e表示是不是第一次获取总数
const getMessageData = (e: boolean) => {
  request.count = e;
  messageApi(request).then((res: any) => {
    if (tackleCode(res.code)) {
      if (res.data.count != -1) {   //这里判断是后端count初始值是-1，不处理一下无法正常显示翻页
       count.value = res.data.count; 
      }
      messages.value = res.data.result;
    }
  })
}

//翻页
//e是当前的页面
const changePage = (e: number) => {
  request.nowPage = e;
  getMessageData(false)
}

//删除私信
//注意是messages！！！
const deleteMessage = (e: number) => {
  let request = {
    token: userStore.token,
    id: e,
  }
  deleteMessageApi(request).then((res: any) => {
    if (tackleCode(res.code)) {
      //前端的删除
      messages.value = messages.value.filter((obj: any) => {
        return obj.id !== e
      })
      proxy.$message({ type: 'success', message: '删除成功！', })
    }
  })
}

// 将私信变成已读
//changeIsread和messageIsreadApi我们并没有去实现
//但是后期如果要做的话可以参考一下，这代码我就放着了先
// const changeIsread = (e: number) => {
//   let request = {
//     token: userStore.token,
//     id: e,
//   }
//   messageIsreadApi(request).then((res: any) => {
//     if (tackleCode(res.code)) {
//       //处理前端的已读
//       for (let i = 0; i < messages.value.length; i++) {
//         if (messages.value[i].id == e) {
//           messages.value[i].isread = 1;
//         }
//       }
//     }
//   })
// }

onMounted(() => {
  getMessageData(true);
})


</script>

<style lang="less" scoped>

</style>
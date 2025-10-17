<template>
<div class="head-bar">
  <yk-space align="center" :size="12" style="cursor: pointer;" @click="backHome">
    <img src="../../assets/Baymin.svg" class="logo">
    <span class="name">北冥博客后台</span>
  </yk-space>
  <yk-space align="center" size="xl">
    <yk-badge is-dot :hidden="isread">
      <IconMailOutline style="font-size: 20px;" @click="changeMessage(true)"/>
    </yk-badge>
    <div><yk-theme style="font-size: 18px;"/></div>
    <yk-avatar
      img-url="ixxioc.jpg"
    ></yk-avatar>
    <yk-button @click="logout">退出</yk-button>
  </yk-space>
  <message :active="active" @close="changeMessage(false)" :page-size="4"></message>
</div>
</template>

<script setup lang="ts" name="HeadBar">
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { message } from '../reply/index';
import { isRegisterApi,notReadMessageApi } from '../../api';
import { useCode } from '../../hooks/code';
import { useUserStore } from '../../store/userStore';
// import { useStore } from '@yike-design/ui/es/components/table/src/store';

const active = ref<boolean>(false)

const userStore = useUserStore();

const router = useRouter();

const { tackleCode } = useCode();

//返回总览
const backHome = () => {
  router.push('/')
}

//展开/关闭私信
const changeMessage = (e: boolean) => {
  active.value = e
}

//是否有注册
const isRegister = () => {
  let data = {};
  isRegisterApi(data).then((result: any) => {
    // console.log(result)
    if (tackleCode(result.code)) {
      //已注册
      isLogin();
    }
  })
}

//是否登录
//拦截有人直接跳入
const isLogin = () => {
  if (!userStore.token) {
    router.push('/login')
  }
}

//获取未读私信数量
const isread = ref(false);
const noreadMsg = () => {
  let data = {
    token: userStore.token,
  }
  notReadMessageApi(data).then((res: any) => {
    if (tackleCode(res.code)) {
      if (res.data == 0) {  //没有未读的私信
        isread.value = true;  //不显示红点
      }
    }
  })
}

//退出系统
const logout = () => {
  userStore.$patch(
    {
      id: -1,
      name: '',
      token: '',
    }
  )
  router.push('/login')
}

onMounted(() => {
  isRegister();
  noreadMsg();
})
</script>

<style lang="less" scoped>

.head-bar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 64px;
  background: @bg-color-l;
  z-index: 10;  //层级
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 @space-xl;
  .name {
    font-size: 20px;
    font-weight: 600;
  }
}

</style>
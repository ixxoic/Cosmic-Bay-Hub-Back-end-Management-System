<template>
<div class="head-bar">
  <yk-space align="center" :size="12" style="cursor: pointer;" @click="backHome">
    <img src="../../assets/Baymin.svg" class="logo">
    <span class="name">北冥博客后台</span>
  </yk-space>
  <yk-space align="center" size="xl">
    <yk-badge is-dot>
      <IconMailOutline style="font-size: 20px;" @click="changeMessage(true)"/>
    </yk-badge>
    <div><yk-theme style="font-size: 18px;"/></div>
    <yk-avatar
      img-url="https://www.huohuo90.com:3003/user/6353b034dd4b583975e77fbe.png"
    ></yk-avatar>
    <yk-button>退出</yk-button>
  </yk-space>
  <message :active="active" @close="changeMessage(false)" :page-size="9"></message>
</div>
</template>

<script setup lang="ts" name="HeadBar">
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { message } from '../reply/index';
import { isRegisterApi } from '../../api';
import { useCode } from '../../hooks/code';
import { useUserStore } from '../../store/userStore';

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


onMounted(() => {
  isRegister();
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
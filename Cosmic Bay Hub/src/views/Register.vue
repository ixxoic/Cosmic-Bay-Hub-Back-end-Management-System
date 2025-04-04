<template>
  <div class="login" :style="{height: pageHeight + 'px'}">
    <yk-space dir="vertical" :size="48" class="login_main" align="center">
      <yk-space dir="vertical" align="center">
        <img src=".././assets/Baymin.svg" class="logo">
        <span>欢迎注册北冥博客后台</span>
      </yk-space>
      <yk-space dir="vertical">
        <yk-input v-model="user.name" placeholder="用户名" style="width: 320px;" size="xl"></yk-input>
        <yk-input v-model="user.psw" placeholder="密码：不能少于六位" type="password" style="width: 320px;" size="xl"></yk-input>
      </yk-space>
      <yk-button long size="xl" @click="submit">注册</yk-button>
    </yk-space>
  </div>
</template>

<script setup lang="ts" name="Login">
import { ref, getCurrentInstance } from 'vue';
import { registerApi } from '../api';
import { useCode } from '../hooks/code';
import { useRouter } from 'vue-router';

const router = useRouter();

//code验证
const { tackleCode } = useCode();

const proxy: any = getCurrentInstance()?.proxy

const pageHeight = ref(window.innerHeight);

//用户
const user = ref({
  name: '',
  psw: '',
})

//提交
const submit = () => {
  if (user.value.name && user.value.psw && user.value.psw.length >= 6) {
    // console.log('ok')
    let data = {
      name: user.value.name,
      password: user.value.psw,
      moment: new Date()
    }
    registerApi(data).then((res: any) => {
      if (tackleCode(res.code)) {
        //注册成功
        console.log(data);
        proxy.$message({ type: 'primary', message: '注册成功' })
        //注册成功之后就跳转到登录页面
        router.push('/login');
      }
    })
  } else {
    proxy.$message({type: 'warning', message: '输入不完整！'})
  }
}

</script>

<style lang="less" scoped>
.login {
  z-index: 10;
  position: fixed;
  top: 0;
  left: 0;
  background: @bg-color-m;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;

  &_main {
    padding: 48px;
    border-radius: @radius-xl;
    background: @bg-color-l;

    .name {
      font-size: 20px;
      font-weight: 600;
    }

    .logo {
      width: 84px;
    }
  }
}
</style>
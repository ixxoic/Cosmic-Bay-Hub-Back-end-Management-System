<template>
  <div class="container" ref="container">
    <div class="form-box login">
      <form action="" @submit.prevent="loginSubmit">
        <h1>Login</h1>
        <div class="input-box">
          <input type="text" placeholder="Username" v-model="user.name" required />
          <i class="bx bxs-user"></i>
        </div>
        <div class="input-box">
          <input type="password" placeholder="Password" v-model="user.psw" required />
          <i class="bx bxs-lock-alt"></i>
        </div>
        <div class="forgot-link">
          <a href="#">Forgot Password?</a>
        </div>
        <button type="submit" class="btn" @click="loginSubmit">Login</button>
        <p>or login with social platforms</p>
        <div class="social-icons">
          <a href="#"><IconWechatFill class="bx"/></a>
          <a href="#"><img src=".././assets/qq.svg" class="qqlogo"></a>
          <a href="#"><i class="bx bxl-github"></i></a>
        </div>
      </form>
    </div>

    <div class="form-box register">
      <form action="">
        <h1>Registration</h1>
        <div class="input-box">
          <input type="text" placeholder="Username" v-model="user.name" required />
          <i class="bx bxs-user"></i>
        </div>
        <div class="input-box">
          <input type="email" placeholder="Email" v-model="user.mail" required />
          <i class="bx bxs-envelope"></i>
        </div>
        <div class="input-box">
          <input type="password" placeholder="Password" v-model="user.psw" required />
          <i class="bx bxs-lock-alt"></i>
        </div>
        <div class="forgot-link">
          <a href="#">Forgot Password?</a>
        </div>
        <button type="submit" class="btn" @click="registerSubmit">Register</button>
        <p>or register with social platforms</p>
        <div class="social-icons">
          <a href="#"><IconWechatFill class="bx"/></a>
          <a href="#"><img src=".././assets/qq.svg" class="qqlogo"></a>
          <a href="#"><i class="bx bxl-github"></i></a>
        </div>
      </form>
    </div>

    <div class="toggle-box">
      <div class="toggle-panel toggle-left">
        <h1>Hello, Welcome!</h1>
        <p>Don't have an account?</p>
        <button class="btn register-btn" @click="handleRegisterClick">Register</button>
      </div>

      <div class="toggle-panel toggle-right">
        <h1>Welcome Back!</h1>
        <p>Already have an account?</p>
        <button class="btn login-btn" @click="handleLoginClick">Login</button>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref,getCurrentInstance } from 'vue';
import { registerApi,loginApi } from '../api';
import { useCode } from '../hooks/code';
import { useRouter } from 'vue-router';
import { useUserStore } from '../store/userStore';

const router = useRouter();
const userStore = useUserStore();

//code验证
const { tackleCode } = useCode();

const proxy: any = getCurrentInstance()?.proxy


// 使用 ref 引用容器元素
const container = ref<HTMLElement | null>(null);

//用户
const user = ref({
  name: '',
  mail: '',
  psw: '',
})

//注册提交
const registerSubmit = () => {
  if (user.value.name && user.value.psw && user.value.mail && user.value.psw.length >= 6) {
    let data = {
      name: user.value.name,
      mail: user.value.mail,
      password: user.value.psw,
      moment: new Date()
    }
    registerApi(data).then((res: any) => {
      if (tackleCode(res.code)) {
        //注册成功
        proxy.$message({ type: 'primary', message: '注册成功' })
      }
    })
  } else {
    proxy.$message({type: 'warning', message: '输入不完整！'})
  }
}

//登录提交
const loginSubmit = () => {
  if (user.value.name && user.value.psw) {
    let data = {
      name: user.value.name,
      psw: user.value.psw,
    }
    loginApi(data).then((res: any) => {
      if (res.code === 200) { //登录成功
        //拿到后端返回的数据立马存到store里面
        userStore.$patch(res.data)
        router.push('/')
      } else if (res.code === 400) {
        proxy.$message({ type: 'error', message: '用户名或密码错误！' })
      }
    })
  } else {
    proxy.$message({type: 'warning', message: '输入不完整！'})
  }
}

// 处理注册按钮点击事件
const handleRegisterClick = () => {
  if (container.value) {
    container.value.classList.add('active');
  }
};

// 处理登录按钮点击事件
const handleLoginClick = () => {
  if (container.value) {
    container.value.classList.remove('active');
  }
};
</script>

<style lang="less" scoped>
/* 引入样式文件 */
@import './css/boxicons.min.css';
@import './css/style.css';

.qqlogo {
  width: 22px;
  height: 22px;
}

</style>
<style lang="less">


body {
  //这里不能改成自定义淡蓝色背景，否则一键换肤会不适配
  background-color: @bg-color-m; 
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh; /* 确保在视口高度内垂直居中，min-height可防止内容撑开背景 */
  margin: 0; /* 去掉默认的body边距 */
}

.container {
  width: 600px; /* 假设宽度为600px，可按需调整 */
  background-color: white; /* 模块本身白色背景 */
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1); /* 可选的阴影效果，增加立体感 */
  border-radius: 10px; /* 圆角效果 */
}

</style>
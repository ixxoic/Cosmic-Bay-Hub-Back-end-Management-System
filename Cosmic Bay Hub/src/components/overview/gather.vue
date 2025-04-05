<template>
  <yk-space class="gather">
    <div v-for="(items, index) in overLink" :key="index" class="gather_list" :style="{background: items.bgColor}">
      <yk-space dir="vertical" size="s">
        <yk-text type="secondary">{{ items.name }}</yk-text>
        <yk-title :level="2" style="margin: 0;">{{ items.total }}</yk-title>
      </yk-space>
      <yk-button v-if="index>0" size="xl" type="secondary" shape="square" @click="goEditPage(items.path)">
        <IconPlusOutline />
      </yk-button>
    </div>
  </yk-space>
</template>

<script setup lang="ts" name="gather">
import { ref, onMounted } from 'vue';
//要特别注意引入的顺序
import { overLink } from '../../utils/menus';
// import { overview } from '../../mock/data';
import { useRouter } from 'vue-router';
import { overviewApi } from '../../api';
import { useUserStore } from '../../store/userStore';
import { useCode } from '../../hooks/code';

const userStore = useUserStore();
const { tackleCode } = useCode();

const router = useRouter();

const gathers = ref(overLink);

//模拟获取数据
const drawGatherData = () => {
  // let data = overview.data; 模拟数据
  //获取真正的数据
  let request = {
    token: userStore.token
  }
  overviewApi(request).then((res: any) => {
    if (tackleCode(res.code)) {
      //返回的数据
      let data = res.data
      //把拿回来的数据渲染上去
      gathers.value[0].total = data.file;
      gathers.value[1].total = data.article;
      gathers.value[2].total = data.gallery;
      gathers.value[3].total = data.diary;
    }
  })
}

//跳转到新建页面
const goEditPage = (n: string) => {
  router.push(n);
}

onMounted(() => {
  drawGatherData();
})

</script>

<style lang="less" scoped>
  .gather {
    width: 100%;

    &_list {
      width: 25%;
      background: #eee;
      display: flex;
      justify-content: space-between;
      border-radius: @radius-m;
      padding: @space-xl;
      align-items: center;
    }
  }
</style>
<template>
  <div class="category">
    <yk-space>
      <div class="category_menu">
        全部{{ subsetStore.count }}
      </div>
      <div class="category_menu" v-for="item in state.data" :key="item.id">
        {{ item.name }}{{ item.value }}
      </div>
      <div class="category_menu">
        {{ subsetStore.exclude.name }}{{ subsetStore.exclude.value }}
      </div>
      <div class="category_menu" v-for="item in subsetStore.data" :key="item.id">
        {{ item.name }}{{ item.value }}
      </div>
    </yk-space>
  </div>
</template>

<script setup lang="ts" name="subset">
import { onMounted } from 'vue';
import { subset, state } from '../../mock/data';
import type { SubsetData } from '../../utils/interface';
import { useSubsetStore } from '../../store/subsetStore';

//store
const subsetStore = useSubsetStore();

//获取分组
//左边的subsetStore是pinia管理库，右边的subset是mock生成的数据
const getSubset = () => {
  subsetStore.data = subset.data.list;
  subsetStore.count = subset.data.count;
}

onMounted(() => {
  getSubset();
})



</script>

<style lang="less" scoped>
  .category {
    width: 100%;
    padding: @space-l @space-xl;
    border-radius: @radius-m;
    background-color: @bg-color-l;
  }
</style>
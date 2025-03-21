<template>
  <div class="category">
    <yk-space>
      <div class="category_menu" :class="{'category_menu-selected': selected == '-1all'}"
        @click="changeOption(-1,'all')">
        全部{{ subsetStore.count }}
      </div>
      <div class="category_menu" v-for="item in state.data" :key="item.id"
        :class="{'category_menu-selected': selected == item.id + 'state'}"
        @click="changeOption(item.id,'state')">
        {{ item.name }}{{ item.value }}
      </div>
      <div class="category_menu" :class="{'category_menu-selected': selected == subsetStore.exclude.id + 'exclude'}"
        @click="changeOption(subsetStore.exclude.id,'exclude')">
        {{ subsetStore.exclude.name }}{{ subsetStore.exclude.value }}
      </div>
      <div class="category_menu" v-for="item in subsetStore.data" :key="item.id"
        :class="{'category_menu-selected': selected == item.id + 'subset'}"
        @click="changeOption(item.id,'subset')">
        {{ item.name }}{{ item.value }}
      </div>
    </yk-space>
  </div>
</template>

<script setup lang="ts" name="subset">
import { onMounted,ref } from 'vue';
import { subset, state } from '../../mock/data';
// import type { SubsetData } from '../../utils/interface';
import { useSubsetStore } from '../../store/subsetStore';

//store
const subsetStore = useSubsetStore();

const emits = defineEmits(['nowSubset'])

//当前选择的标签
const selected = ref<string>('-1all')

//选择标签切换
const changeOption = (id: number | string, type: string) => {
  if (id + type != selected.value) {
    selected.value = id + type;
    emits('nowSubset',{id,type})
  }
}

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

    &_menu {
      padding: 0 @space-l;
      background: @bg-color-m;
      border-radius: @radius-r;
      line-height: 32px;
      user-select: none;  //文字不能被选中
      cursor: pointer;

      &-selected {
        background: @pcolor-1;
        color: @pcolor;
        font-weight: 500;
      }
    }
  }
</style>
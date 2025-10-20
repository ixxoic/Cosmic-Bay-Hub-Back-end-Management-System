<template>
  <div class="top-title">
    <yk-title :level="3" style="margin: 0; line-height: 36px;">{{ props.name }}</yk-title>
    <slot name="custom"></slot>
    <yk-space size="s" v-if="isSearch">
      <yk-button type="secondary" v-show="SearchData" @click="cancleSearch">取消搜索</yk-button>
      <yk-input-search style="width: 320px;" placeholder="请输入..." v-model="SearchData">
        <template #suffix>
          <yk-button type="secondary" @click="search">
            <IconSearchOutline />
          </yk-button>
        </template>
      </yk-input-search>
    </yk-space>
  </div>
</template>

<script setup lang="ts" name="TopTitle">
import { ref } from 'vue';

const SearchData = ref();

type titleProps = {
  name: string;
  isSearch: boolean;
}

const props = withDefaults(defineProps<titleProps>(), {
  name: '总览',
  isSearch: true
})

const emit = defineEmits(['search'])

//搜索事件
const search = () => {
  emit('search',SearchData.value)
}

//取消搜索
const cancleSearch = () => {
  SearchData.value = '';
  emit('search', '');
}
</script>

<style lang="less" scoped>
  .top-title {
    margin-top: 20px;
    margin-left: 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-right: 24px;
    width: 100%;
  }
</style>
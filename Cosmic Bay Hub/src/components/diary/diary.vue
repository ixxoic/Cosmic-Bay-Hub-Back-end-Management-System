<template>
  <div class="diary">
    <yk-space dir="vertical" size="xl" style="width: 100%; padding-bottom: 24px;">
      <diaryItem v-for="item in diaryList" :data="item" :key="item.id" @delete="deleteDiary"></diaryItem>
    </yk-space>
    <div class="pagination">
      <yk-pagination :total="count" size="m" @change="changePage"></yk-pagination>
    </div>
  </div>
</template>

<script setup lang="ts" name="diary">
import { ref, onMounted, getCurrentInstance } from 'vue';
import { mkdiary } from '../../mock/data';
import type { DiaryData } from '../../utils/interface';
import diaryItem from './diaryItem.vue';

const proxy:any = getCurrentInstance()?.proxy

const props = defineProps({
  pageSize: {
    type: Number,
    default: 4,
  },
  searchTerm: {
    type: String,
    default: ""
  }
})

const request = {
  pageSize: props.pageSize,
  nowPage: 1,
  searchTerm: props.searchTerm,
  count: true,
}


//获取日记数据
//日记
const diaryList = ref<DiaryData[]>([]);
//日记总数
const count = ref<number>(0);

const getDiaryData = (e: boolean) => {
  if (e) {
    count.value = mkdiary.count
  }
  let arr = mkdiary.list.slice(
    (request.nowPage - 1) * request.pageSize,
    request.nowPage * request.pageSize
  )
  diaryList.value = [...arr]
  console.log(diaryList.value);
}

//删除日记
//这个参数是emits传过来的参数，不是上面获取的
const deleteDiary = (e: number) => {
  diaryList.value = diaryList.value.filter((obj: any) => {
    return obj.id !== e
  })
  proxy.$message({ type: 'primary', message: '删除完成' });
}

//翻页
const changePage = (e: number) => {
  request.nowPage = e;
  getDiaryData(false)   //翻页的时候没必要获取页数总数了
}

onMounted(() => {
  getDiaryData(true)
})

</script>

<style lang="less" scoped>

.diary {
  width: 100%;

  .pagination {
      padding: @space-s 0;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      width: 100%;  
  }
}
</style>
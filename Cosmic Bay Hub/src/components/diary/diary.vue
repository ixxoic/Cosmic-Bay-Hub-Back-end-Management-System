<template>
  <div class="diary">
    <yk-space dir="vertical" size="xl" style="width: 100%; padding-bottom: 24px;">
      <diaryItem v-for="item in diaryList" :data="item" :key="item.id" @delete="deleteDiary" :serch-term="props.serchTerm"></diaryItem>
    </yk-space>
    <div class="pagination" v-show="count/props.pageSize > 1">
      <yk-pagination :total="count" size="m" @change="changePage" :default-page-size="props.pageSize"></yk-pagination>
    </div>
    <div class="empty" v-show="count==0">
      <yk-empty description="没有对应内容" type="secondary" />
    </div>
  </div>
</template>

<script setup lang="ts" name="diary">
import { ref, onMounted, getCurrentInstance, watch } from 'vue';
import type { DiaryData } from '../../utils/interface';
import diaryItem from './diaryItem.vue';
import { diaryApi, deleteDiaryApi } from '../../api';
import { useCode } from '../../hooks/code';
import { useUserStore } from '../../store/userStore';

const userStore = useUserStore()
const {tackleCode} = useCode()

const proxy: any = getCurrentInstance()?.proxy

type DiaryProps = {
  pageSize: number;
  serchTerm?: string;
  newDiary: DiaryData;
}

const props = withDefaults(defineProps<DiaryProps>(), {
  pageSize: 3,
})

const request = {
  token: userStore.token,
  pageSize: props.pageSize,
  nowPage: 1,
  serchTerm: props.serchTerm,
  count: true,
}


//获取日记数据
//日记
const diaryList = ref<DiaryData[]>([]);
//日记总数
const count = ref<number>(0);

const getDiaryData = (e: boolean) => {
  request.count = e
  diaryApi(request).then((res: any) => {
    if (tackleCode(res.code)) {
      if (e) {
        count.value = res.data.count
      }
      diaryList.value = res.data.list;
    }
  })
}

//删除日记
//这个参数是emits传过来的参数，不是上面获取的
const deleteDiary = (e: number) => {
  let request = {
    token: userStore.token,
    diaryId: e,
  }
  deleteDiaryApi(request).then((res: any) => {
    if (tackleCode(res.code)) {
      diaryList.value = diaryList.value.filter((obj: any) => {
        return obj.id !== e
      })
      proxy.$message({ type: 'primary', message: '删除完成' });
    }
  })
}

//翻页
const changePage = (e: number) => {
  request.nowPage = e;
  getDiaryData(false)   //翻页的时候没必要获取页数总数了
}

watch(
  //监听新建日记
  () => props.newDiary,
  (e: DiaryData) => {
    diaryList.value.unshift(e)
  }
)

watch(
  //监听搜索
  () => props.serchTerm,
  (e) => {
    request.nowPage = 1;
    request.serchTerm = e

    getDiaryData(true)
  }
)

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

  .empty {
    width: 100%;
    height: 400px;
    display: flex;
    justify-content: center;
    align-items: center;
  }
}
</style>
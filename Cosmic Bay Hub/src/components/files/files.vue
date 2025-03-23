<template>
  <div class="files">
    <div class="files_tool">
      <yk-space>
        <yk-checkbox :checked="checkedAll" :indeterminate="indeterminate" @change="handleChangeAll">全选</yk-checkbox>
        <yk-text>已选择3项内容</yk-text>
        <yk-text type="primary" style="cursor: pointer;">取消选择</yk-text>
      </yk-space>
      <yk-space>
        <IconDeleteOutline class="files_tool_delete"/>
        <IconHeartOutline class="files_tool_like"/>
      </yk-space>
    </div>
    <div class="files_main"> 
      <filesItem v-for="item in files" :data="item" :key="item.id"></filesItem>
    </div>
    <div class="pagination">
      <yk-pagination :total="count" size="m" @change="changePage"></yk-pagination>
    </div>
  </div>
</template>

<script setup lang="ts" name="files">
import { onMounted, ref } from 'vue';
import { mkfiles } from '../../mock/data';
import filesItem from './filesItem.vue';


//父组件需要传过来的props
type FilesProps = {
  pageSize: number;
  subsetId: number | string;
}

const props = withDefaults(defineProps<FilesProps>(), {
  pageSize: 8,
  subsetId: -1,
})

//头部操作
const indeterminate = ref(false)
const checkedAll = ref(false)

const handleChangeAll = (value: boolean) => {
  indeterminate.value = false
  if (value) {
    checkedAll.value = true
  }
  else {
    checkedAll.value = false
  }
}

//总数
const count = ref<number>(64)
//数据内容
const files = ref();

//请求
type Request = {
  token?: string;
  pageSize: number;  //单条页数
  nowPage: number;    //当前页
}

const request: Request = {
  pageSize: props.pageSize,
  nowPage: 1,
}

//获取数据
const getFilesData = (e: boolean) => {
  let data = mkfiles;
  if (e) {
    count.value = data.count;   //没必要每次都获取总数，只有第一次的时候才获取
  }
  files.value = data.list.slice(
    (request.nowPage - 1) * request.pageSize,
    request.nowPage * request.pageSize
  )

  //加入“是否选择”项
  for (let i = 0; i < files.value.length; i++){
    files.value[i].selected = false;
  }

  //加入“是否收藏”项
  for (let i = 0; i < files.value.length; i++){
    files.value[i].isLike = data.list.isLike;
  }
}

//翻页
const changePage = (e: number) => {
  request.nowPage = e;
  getFilesData(false)   //翻页的时候没必要获取页数总数了
}

onMounted(() => {
  getFilesData(true)  //页面刚挂载的时候需要获取页数总数
})
</script>

<style lang="less" scoped>
  .files {
    padding: @space-xl;
    border-radius: @radius-m;
    background: @bg-color-l;
    width: 100%;

    &_tool {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: @space-l;
      border-radius: @radius-m;
      background: @bg-color-m;

      &_delete {
        width: 20px;
        height: 20px;
        color: @font-color-s;
        cursor: pointer;

        &:hover {
          color: @font-color-l;
        }
      }

      &_like {
        width: 20px;
        height: 20px;
        color: @font-color-s;
        cursor: pointer;

        &:hover {
          color: @ecolor;
        }
      }
    }

    &_main {
      padding: 24px 0 32px;
      display: grid;
      grid-template-columns: repeat(auto-fill, 200px);
      row-gap: 32px;
      column-gap: 24px;
      justify-content: center;
    }

    .pagination {
      padding: @space-l 0 0;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      width: 100%;  
    }
  }
</style>
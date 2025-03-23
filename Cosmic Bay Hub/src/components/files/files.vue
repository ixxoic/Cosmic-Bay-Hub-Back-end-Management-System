<template>
  <div class="files">
    <div class="files_tool" v-show="selectedFilesId.length > 0">
      <yk-space>
        <yk-checkbox :checked="checkedAll" :indeterminate="indeterminate" @change="handleChangeAll">全选</yk-checkbox>
        <yk-text>已选择{{ selectedFilesId.length }}项内容</yk-text>
        <yk-text type="primary" style="cursor: pointer;" @click="cancelSelect">取消选择</yk-text>
      </yk-space>
      <yk-space>
        <IconDeleteOutline class="files_tool_delete"/>
        <IconHeartOutline class="files_tool_like"/>
      </yk-space>
    </div>
    <div class="files_main">
      <filesItem v-for="item in files" :data="item" :key="item.id"
      @change-like="changeLike" @change-subset-id="changeSubset" @delete="deleteFile" @selected="selectFile"</filesItem>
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

//全选按钮
const handleChangeAll = (value: boolean) => {
  indeterminate.value = false

  //先清空被选择文件id数组
  selectedFilesId.value = []
  if (value) {
    checkedAll.value = true
    for (let i = 0; i < files.value.length; i++){
      files.value[i].selected = true;
      selectedFilesId.value.push(files.value[i].id);
    }
  }
  else {
    checkedAll.value = false
    for (let i = 0; i < files.value.length; i++){
      files.value[i].selected = false;
    }
  }
}

//取消选择
const cancelSelect = () => {
  for (let i = 0; i < files.value.length; i++){
    files.value[i].selected = false;   
  }
  selectedFilesId.value = []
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

//被选中的文件的id数组
const selectedFilesId = ref<number[]>([]);

//选择单个文件
const selectFile = (e: number) => {
  for (let i = 0; i < files.value.length; i++){
    if (files.value[i].id == e) {
      files.value[i].selected = !files.value[i].selected
      if (files.value[i].selected) {
        selectedFilesId.value.push(e);
      }
      else {
        selectedFilesId.value = selectedFilesId.value.filter((item) => {
          return item !== e;
        })
      }
      //半选与全选
      if (selectedFilesId.value.length == 0) {
        indeterminate.value = false;
        checkedAll.value = false;
      } else if (selectedFilesId.value.length == files.value.length) {
        indeterminate.value = false;
        checkedAll.value = true;
      } else {
        indeterminate.value = true;
        checkedAll.value = false;
      }
    }
  }
}

//更新文件收藏状态
const changeLike = (e: number) => {
  
}

//切换单个文件分组
const changeSubset = (e: number) => {
  
}

//删除单个文件
const deleteFile = (e: number) => {
  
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
<template>
  <div class="files">
    <div class="files_tool" v-show="selectedFilesId.length > 0">
      <yk-space>
        <yk-checkbox :checked="checkedAll" :indeterminate="indeterminate" @change="handleChangeAll">全选</yk-checkbox>
        <yk-text>已选择{{ selectedFilesId.length }}项内容</yk-text>
        <yk-text type="primary" style="cursor: pointer;" @click="cancelSelect">取消选择</yk-text>
      </yk-space>
      <yk-space>
        <IconStarFill class="files_tool_like" @click="likeAll"/>
        <IconDeleteOutline class="files_tool_delete" @click="deleteAll"/>
        <yk-popconfirm title="修改分组" placement="bottomRight" trigger="click" @cancel="cancel" @confirm="confirm">
          <IconSwitchOutline class="files_tool_switch"/>
          <template #content>
            <yk-scrollbar ref="scrollbar" height="148px" class="subset">
              <div v-for="item in subsetStore.data" class="subset-item"
                :class="{'subset-selected': subsetSelectedId == item.id}" @click="changeOption(item.id)">
                {{ item.name }} {{ item.value }}
              </div>
            </yk-scrollbar>
          </template>
        </yk-popconfirm>
      </yk-space>
    </div>
    <div class="files_main">
      <filesItem v-for="item in files" :data="item" :key="item.id"
      @change-like="changeLike" @change-subset="changeSubset" @delete="deleteFile" @selected="selectFile"></filesItem>
    </div>
    <div class="pagination" v-show="count/props.pageSize > 1">
      <yk-pagination :total="count" size="m" @change="changePage" :default-page-size="props.pageSize"></yk-pagination>
    </div>
  </div>
</template>

<script setup lang="ts" name="files">
import { onMounted, ref, getCurrentInstance, watch } from 'vue';
import filesItem from './filesItem.vue';
import { useSubsetStore } from '../../store/subsetStore';
import './files.less'
import { fileApi, deleteFileApi, removeFileApi } from '../../api';
import { useCode } from '../../hooks/code';
import { useUserStore } from '../../store/userStore';

const userStore = useUserStore()

const {tackleCode} = useCode()
const proxy: any = getCurrentInstance()?.proxy

//父组件需要传过来的props
type FilesProps = {
  pageSize: number;
  subsetId: number | string;
}

const props = withDefaults(defineProps<FilesProps>(), {
  pageSize: 12,
  subsetId: -1,
})

//头部操作
const indeterminate = ref(false)
const checkedAll = ref(false)

//全选按钮
const handleChangeAll = (value: boolean) => {
  indeterminate.value = false

  if (value) {
    checkedAll.value = true
    selectedFilesId.value = files.value.map((item:any) => item.id)
    files.value = files.value.map((item: any) => ({ ...item, selected: true }));
  }
  else {
    checkedAll.value = false
    selectedFilesId.value = [];
    files.value = files.value.map((item: any) => ({ ...item, selected: false }));
  }
}

//取消选择
const cancelSelect = () => {
  selectedFilesId.value = [];
  files.value = files.value.map((item: any) => ({ ...item, selected: false }));
}

//store
const subsetStore = useSubsetStore();

//当前的分类id
const subsetSelectedId = ref<number | string>();
//切换分组
const changeOption = (e: number|string) => {
  subsetSelectedId.value = e;
  // cancelSelect();
}

//总数
const count = ref<number>(64)
//数据内容
const files = ref();

//请求
type Request = {
  token: string;
  pageSize: number;  //单条页数
  nowPage: number;    //当前页
  subsetId: number | string,
  count: boolean;
}

const request: Request = {
  token: userStore.token,
  pageSize: props.pageSize,
  subsetId: props.subsetId,
  nowPage: 1,
  count: false,
}

//获取数据
const getFilesData = (e: boolean) => {
  request.count = e;


  fileApi(request).then((res: any) => {
    if (tackleCode(res.code)) {
      if (e) {
        count.value = res.data.count
      }
      let arr = res.data.list
      //加入“是否选择”项
      for (let i = 0; i < arr.length; i++) {
        arr[i].selected = false;
      }
      files.value = arr;
    }
  })

  //加入“是否收藏”项
  // files.value = files.value.map((item: any) => ({ ...item, isLike: data.list.isLike }));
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
  files.value = files.value.map((item: any) => {
    if (item.id === e) {
      const newSelected = !item.selected;
      if (newSelected) {
        selectedFilesId.value = [...selectedFilesId.value, e];
      } else {
        selectedFilesId.value = selectedFilesId.value.filter(id => id !== e);
      }
      return { ...item, selected: newSelected };
    }
    return item;
  });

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

//删除
//删除单个文件
const deleteFile = (id: number, url: string) => {

  let request = {
    token: userStore.token,
    filesId: id,
    filesUrl: url
  }

  deleteFileApi(request).then((res: any) => {
    if (tackleCode(res.code)) {
      files.value = files.value.filter((item: any) => {
        return item.id !== id
      })
      proxy.$message({ type: 'primary', message: '删除成功！' })
    }
  })
}
//全部删除
const deleteAll = () => {
  if (selectedFilesId.value.length > 0) {
    //收集提交给后端的内容
    let url = [];
    for (let i = 0; i < selectedFilesId.value.length; i++) {
      for (let j = 0; j < files.value.length; j++) {
        if (files.value[j].id == selectedFilesId.value[i]) {
          url.push(files.value[j].url)
        }
      }
    }

    let request = {
      token: userStore.token,
      filesId: selectedFilesId.value.join(','),
      filesUrl: url
    }

    deleteFileApi(request).then((res: any) => {
      if (tackleCode(res.code)) {
        files.value = files.value.filter((item: any) => !selectedFilesId.value.includes(item.id));
        selectedFilesId.value = [];
        proxy.$message({ type: 'primary', message: '删除成功！' })
      }
    })
  }
}

//切换单个文件分组
const changeSubset = (e: any) => {
  let request = {
    token: userStore.token,
    fileId: e.id,
    subsetId: e.subsetId,
  }
  removeFileApi(request).then((res: any) => {
    if (tackleCode(res.code)) {
      //静态修改列表项
      files.value = files.value.filter((item: any) => {
        return item.id !== e.id
      })
      //将分组数字修改
      for (let i = 0; i < subsetStore.data.length; i++) {
        //增加移动后的分组
        if (subsetStore.data[i].id == e.subsetId) {
          subsetStore.data[i].value++
        }
        //减少移动前的分组
        if (subsetStore.data[i].id == props.subsetId && props.subsetId != -1) {
          subsetStore.data[i].value--
        }
      }
      proxy.$message({type: 'primary', message: '修改分组成功'})
    }
  })
}

//切换多个文件分组
function cancel() {
  // proxy.$message({ type: 'warning', message: '你点击了取消按钮' })
}
function confirm() {
  let request = {
    token: userStore.token,
    fileId: selectedFilesId.value.join(','),
    subsetId: subsetSelectedId.value,
  }
  removeFileApi(request).then((res: any) => {
    if (tackleCode(res.code)) {
      //静态修改列表项
      for (let i = 0; i < selectedFilesId.value.length; i++) {
        files.value = files.value.filter((item: any) => {
        return item.id !== selectedFilesId.value[i]
      })
      }
      //将分组数字修改
      for (let i = 0; i < subsetStore.data.length; i++) {
        //增加移动后的分组
        if (subsetStore.data[i].id == subsetSelectedId.value) {
          subsetStore.data[i].value += selectedFilesId.value.length
        }
        //减少移动前的分组
        if (subsetStore.data[i].id == props.subsetId && props.subsetId != -1) {
          subsetStore.data[i].value -= selectedFilesId.value.length
        }
      }
      //清除选择的id
      selectedFilesId.value = [];
      proxy.$message({type: 'primary', message: '修改分组成功'})
    }
  })
}

//被收藏的文件的id数组
const beLikedFilesId = ref<number[]>([]);

//更新文件收藏状态
const changeLike = (e: number) => {
  files.value = files.value.map((item: any) => {
    if (item.id === e) {
      const newIsLike = !item.isLike;
      if (newIsLike) {
        beLikedFilesId.value = [...beLikedFilesId.value, e];
      } else {
        beLikedFilesId.value = beLikedFilesId.value.filter(id => id !== e);
      }
      return { ...item, isLike: newIsLike };
    }
    return item;
  });
}

//一键全部收藏
const likeAll = () => {
  if (selectedFilesId.value.length > 0) {
    files.value = files.value.map((item: any) => {
      if (selectedFilesId.value.includes(item.id)) {
        return { ...item, isLike: !item.isLike };
      }
      return item;
    });
  }
  cancelSelect();
}

//监听分类切换
watch(
  props, () => {
    request.nowPage = 1;
    request.subsetId = props.subsetId
    // console.log(props.subsetId)

    getFilesData(true)
  }
)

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
          color: #F5AC08;
        }
      }

      &_switch {
        width: 20px;
        height: 20px;
        color: @font-color-s;
        cursor: pointer;

        &:hover {
          color: @font-color-l;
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
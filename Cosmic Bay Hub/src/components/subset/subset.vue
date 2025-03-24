<template>
  <div class="category">
    <yk-space wrap>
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
      <div class="category_menu" :class="{'category_menu-selected': selected == '0beLiked'}"
        @click="changeOption(0,'beLiked')">
        已收藏{{ subsetStore.beLiked }}
      </div>
      <div class="category_menu" v-for="item in subsetStore.data" :key="item.id"
        :class="{'category_menu-selected': selected == item.id + 'subset'}"
        @click="changeOption(item.id,'subset')">
        {{ item.name }}{{ item.value }}
      </div>
    </yk-space>
    <yk-space style="flex: none;">
      <yk-popconfirm title="请输入分组名称" placement="bottom" @cancel="cancel" @confirm="confirm" trigger="click">
      <yk-text type="primary">
        <IconCirclePlusOutline style="margin-right: 4px;"/>新建
      </yk-text>
      <template #content>
        <div style="margin: 8px 4px 16px;">
        <yk-input show-counter :limit="6" placeholder="请输入..." style="width: 208px;" v-model="inputValue"/>
        </div>
      </template>
      </yk-popconfirm>
      <yk-text type="primary" @click="showModal(true)">
        <IconSettingsOutline style="margin-right: 4px;"/>管理分组
      </yk-text>
    </yk-space>
    <yk-modal v-model="visible" title="管理分组">
      <subsetManage></subsetManage>
      <template #footer>
        <yk-button @click="showModal(false)">确定</yk-button>
      </template>
    </yk-modal>
  </div>
</template>

<script setup lang="ts" name="subset">
import { onMounted,ref,getCurrentInstance } from 'vue';
import { subset, state } from '../../mock/data';
import { useSubsetStore } from '../../store/subsetStore';
import subsetManage from './subsetManage.vue';

//store
const subsetStore = useSubsetStore();

//新建分组内容
const inputValue = ref<number|string>()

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

const proxy: any = getCurrentInstance()?.proxy
//取消新建
function cancel() {
  inputValue.value = ""
}
//新建分组
function confirm() {
  if (inputValue.value) {
    //我们暂时先自己造一个，到时候会将数据拿给后端存到数据库中，再把id拿出来的
    let obj = {
      id: 'ixxioc',
      name: inputValue.value,
      value: 0,
      moment: '2025-3-21 16:50',
    }
    subsetStore.data.push(obj)
    inputValue.value = ""
    proxy.$message({ type: 'primary', message: '创建成功' })
  }
  else {
    proxy.$message({ type: 'warning', message: '请输入！' })
  }
  
}

//管理分组
const visible = ref<boolean>(false)
const showModal = (e: boolean) => {
  visible.value = e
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
    display: flex;
    justify-content: space-between;
    align-items: center;

    .yk-text {
      cursor: pointer;
    }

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
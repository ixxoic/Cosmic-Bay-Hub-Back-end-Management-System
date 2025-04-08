<template>
  <div class="category">
    <yk-space wrap>
      <div class="category_menu" :class="{'category_menu-selected': selected == '-1all'}"
        @click="changeOption(-1,'all')">
        全部{{ subsetStore.count }}
      </div>
      <div class="category_menu" v-for="item in state.data" :key="item.id"
        :class="{'category_menu-selected': selected == item.id + 'state'}"
        @click="changeOption(item.id,'state')" v-if="props.classify == 0">
        {{ item.name }}{{ item.value }}
      </div>
      <div class="category_menu" :class="{'category_menu-selected': selected == subsetStore.exclude.id + 'exclude'}"
        @click="changeOption(subsetStore.exclude.id,'exclude')">
        {{ subsetStore.exclude.name }}{{ subsetStore.exclude.value }}
      </div>
      <div class="category_menu" :class="{'category_menu-selected': selected == '0beLiked'}"
        @click="changeOption(0,'beLiked')">
        已收藏
      </div>
      <div class="category_menu" v-for="item in subsetStore.data" :key="item.id"
        :class="{'category_menu-selected': selected == item.id + 'subset'}"
        @click="changeOption(item.id,'subset')">
        {{ item.name }}{{ item.value }}
      </div>
    </yk-space>
    <yk-space style="flex: none;">
      <yk-popconfirm title="新建分组" placement="bottom" @cancel="cancel" @confirm="confirm" trigger="click">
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
import { state } from '../../mock/data';
import { useSubsetStore } from '../../store/subsetStore';
import subsetManage from './subsetManage.vue';
import { useUserStore } from '../../store/userStore';
import { addSubsetApi,subsetApi } from '../../api';
import { useCode } from '../../hooks/code';

const userStore = useUserStore();

const { tackleCode } = useCode();

//store
const subsetStore = useSubsetStore();

//这个让它的父级传给他，也就是ArticleView、GalleryView、FileView
const props = defineProps({
  classify: { //类型0文章，1图片，2资源
    default: -1,
    type: Number,
  }
})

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
  let request = {
    token: userStore.token,
    classify: props.classify
  }
  subsetApi(request).then((res: any) => {
    if (tackleCode(res.code)) {
      subsetStore.data = res.data.list;
      subsetStore.count = res.data.count;
    }
  })
}

const proxy: any = getCurrentInstance()?.proxy
//取消新建
function cancel() {
  inputValue.value = ""
}
//新建分组
function confirm() {
  if (inputValue.value) {
    let request = {
      token: userStore.token,
      value: {
        moment: new Date(),
        classify: props.classify,
        subset_name: inputValue.value
      }
    }
    //将数据拿给后端
    addSubsetApi(request).then((res: any) => {
      if (tackleCode(res.code)) {
        // console.log(res);
        let sub = {
          id: res.data,
          name: inputValue.value!,
          value: 0
        }
        subsetStore.data.push(sub)
        inputValue.value = ""
        proxy.$message({ type: 'primary', message: '创建成功' })
      }
    })
    //我们需要获取到后端返回的数据，知道新建的分组的id是多少再进行拼接才能显示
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

//监视classify的变化，以及时更新subset
// watch(
//   () => props.classify,
//   (n) => {
//     // console.log(n);
//   },
//   {
//     immediate: true
//   }
// )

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
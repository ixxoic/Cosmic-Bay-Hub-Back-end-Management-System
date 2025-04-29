<template>
  <div class="category">
    <yk-space wrap>
      <div class="category_menu" :class="{'category_menu-selected': selected == '-1all'}"
        @click="changeOption(-1,'all')">
        全部{{ subsetStore.count }}
      </div>
      <div class="category_menu" v-for="item in state" :key="item.id"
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
      <yk-popconfirm title="新建分组" placement="bottom" @cancel="cancel" @confirm="confirm(props.classify)" trigger="click">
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
import { onMounted } from 'vue';
import subsetManage from './subsetManage.vue';
import { useSubsetStore } from '../../store/subsetStore';
import { useSubset } from '../../hooks/subset';

const subsetStore = useSubsetStore();
const emits = defineEmits(['nowSubset'])

const {
  inputValue,
  selected,
  visible,
  changeOption,
  getSubset,
  cancel,
  confirm,
  showModal,
  getState,
  state
} = useSubset(emits);


//这个让它的父级传给他，也就是ArticleView、GalleryView、FileView
const props = defineProps({
  classify: { //类型0文章，1图片，2资源
    default: -1,
    type: Number,
  }
})


onMounted(() => {
  getSubset(props.classify);
  if (props.classify == 0) {
    getState()
  }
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
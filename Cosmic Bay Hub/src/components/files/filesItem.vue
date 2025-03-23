<template>
  <div class="file-item">
    <div class="file-item_img" :class="{'file-item_selected': props.data?.selected}">
      <yk-image :src="url" width="200" height="200" :is-lazy="true" fit="contain"></yk-image>
      <yk-space class="file-item_tool">
        <yk-space class="file-item_tool_like" :class="{ 'file-item_beLike': props.data?.isLike }">
          <IconStarFill @click="updateLike(props.data?.id!)"/>
        </yk-space>
        <yk-space>
          <IconDeleteOutline class="file-item_tool_delete" @click="deleteFile(props.data?.id!)"/>
          <yk-popconfirm title="选择分组" placement="bottom" trigger="click" @cancel="cancel" @confirm="confirm">
            <IconSwitchOutline class="file-item_tool_switch"/>
            <template #content>
              <yk-scrollbar ref="scrollbar" height="120px" class="subset">
                <div v-for="item in subsetStore.data" class="subset-item" 
                :class="{'subset-selected': subsetSelectedId == item.id}" @click="changeOption(item.id)">
                  {{ item.name }} {{ item.value }}
                </div>
              </yk-scrollbar>
            </template>
          </yk-popconfirm>
        </yk-space>
      </yk-space>
      <div class="file-item_img-check" @click="selectFile(props.data?.id!)">
        <IconTickMinOutline style="color: #fff; font-size: 24px;"/>
      </div>
    </div>
    <div class="file-item_name">
      <p class="file-item_nameOfFile">{{ props.data?.fileName }}</p>
      <p>.{{ props.data?.format }}</p>
    </div>
  </div>
</template>

<script setup lang="ts" name="filesItem">
import { ref,computed,getCurrentInstance } from 'vue';
import type { FileData } from '../../utils/interface';
import { useSubsetStore } from '../../store/subsetStore';
import './files.less'

type FilesItemProps = {
  data?: FileData
}

const props = withDefaults(defineProps<FilesItemProps>(), {
})

const emits = defineEmits(['changeLike', 'changeSubset', 'delete', 'selected']);

//图片路径
const url = computed(() => {
  return "src/assets/images/"+props.data?.url
})

//切换分组的气泡确认框
const proxy: any = getCurrentInstance()?.proxy
function cancel() {
  // proxy.$message({ type: 'warning', message: '你点击了取消按钮' })
}
function confirm() {
  //如果当前选择和之前不同
  if (subsetSelectedId.value != props.data?.subsetId) {
    let data = {
      id: props.data?.id,
      subsetId: subsetSelectedId.value,
    }
    emits("changeSubset", data);
  }
  proxy.$message({ type: 'primary', message: '修改分类成功' })
}

//获取分组数据
const subsetStore = useSubsetStore();

//当前选择的分类id
const subsetSelectedId = ref<number|string>(props.data?.subsetId!);
//切换分类选择
const changeOption = (e: number|string) => {
  subsetSelectedId.value = e;
}

//删除文件
const deleteFile = (e: number|string) => {
  emits("delete", e);
}

//选中文件
const selectFile = (e: number|string) => {
  emits("selected", e);
}

//修改文件收藏状态
const updateLike = (e: number | string) => {
  emits("changeLike", e);
}

</script>

<style lang="less" scoped>
  .file-item {
    width: 204px;
    &_img {
      position: relative;
      border-radius: @radius-s;
      border: 2px solid @bg-color-l;
    
      &-check {
        width: 26px;
        height: 26px;
        border-radius: @radius-s;
        background: @gray-4;
        position: absolute;
        left: @space-s;
        top: @space-s;
        cursor: pointer;
        border: 1px solid rgba(255, 255, 255, 0.56);
        opacity: 0;

        &:hover {
          background: @ecolor-4;
        }

      }
    }

    &_tool {
        position: absolute;
        right: @space-s;
        bottom: @space-s;
        opacity: 0;

        .yk-icon {
          width: 32px;
          height: 32px;
          padding: 8px;
          background: rgba(255, 255, 255, 0.56);
          border-radius: @radius-m;
          transform: all @animatb;
          cursor: pointer;
        }

        &_like:hover {
          color: rgb(255, 191, 0);
        }

        &_delete:hover {
          color: @pcolor;
          background: rgba(255, 255, 255, 0.72);
          backdrop-filter: blur(2px);
        }

        &_switch:hover {
          color: @pcolor;
          background: rgba(255, 255, 255, 0.72);
          backdrop-filter: blur(2px);
        }
      }

    &_img:hover {
      background: @ecolor-1;
      .file-item_img-check{
        opacity: 1;
      }
      .file-item_tool{
        opacity: 1;
      }
    }

    &_selected {
      background: @ecolor-1;
      border: 2px solid @ecolor-3;

      .file-item_img-check {
        opacity: 1;
        background: @ecolor-5;
        .yk-icon {
          opacity: 1;
        }
      }

      .file-item_tool {
        opacity: 0;
        .yk-icon {
          cursor: default;
        }
      }

      &:hover {
        .file-item_tool {
          opacity: 0;
        }
      }
    }

    &_beLike {
      .yk-icon {
        color: rgb(255, 191, 0);
      }
    }

    &_name {
      padding-top: @space-l;
      display: flex;
      justify-content: center;
      
      &OfFile {
        overflow: hidden;
        display: -webkit-box;
        line-clamp: 1;
        -webkit-line-clamp: 1;
        -webkit-box-orient: vertical;
        text-overflow: ellipsis;
      }
    }
  }
</style>
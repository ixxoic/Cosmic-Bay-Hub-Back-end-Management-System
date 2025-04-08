<template>
  <div class="form">
    <yk-space dir="vertical" size="xl">
      <input type="text" class="form_title" placeholder="请输入标题" v-model="formData.title">
      <yk-space align="center">
        <div class="subset">
          <input type="text" placeholder="选择分类" disabled v-model="subsetName" style="width: 110px; line-height: 28px;">
          <IconDownOutline/>
          <yk-dropdown @selected="subsetSelect">
            <yk-dropdown-item v-for="item in subsetList" :value="item.id">{{ item.name }}</yk-dropdown-item>
          </yk-dropdown>
        </div>
        <yk-space align="center" size="s">
          <yk-tag v-for="(tag,index) in formData.label" :key="index" shape="round" closeable @close="deleteLabel(tag)">
            {{ tag }}
          </yk-tag>
          <yk-text type="third" @click="showLabel" style="cursor: pointer; white-space: nowrap;" v-show="formData.label.length < 3">
            插入标签
          </yk-text>
        </yk-space>
      </yk-space>
      <div :class="{ introduce: props.classify == 0 }">
        <yk-text-area v-model="formData.introduce" :max-length="800" placeholder="请输入简介" :auto-size="raws" >
        </yk-text-area>
      </div>
    </yk-space>
    <div class="form_cover" v-if="props.classify == 0">
      <yk-upload :upload-url="uploadUrl" :file-list="fileUrl" accept="image/*" :limit="1" desc="封面800x600"></yk-upload>
    </div>
    <yk-modal v-model="visible" title="选择标签" size="s" :show-footer="false">
      <yk-space dir="vertical" size="l">
        <yk-input v-model="inputLabel" placeholder="请输入标签，回车确定" style="width: 280px;" @submit="addLabel"></yk-input>
        <yk-space size="s">
          <yk-tag v-for="(tag,index) in formData.label" :key="index" shape="round" closeable @close="deleteLabel(tag)">
            {{ tag }}
          </yk-tag>
        </yk-space>
        <yk-space wrap size="s">
          <yk-tag v-for="(tag,index) in labelArr" :key="index" shape="round" style="cursor: pointer;" @click="selectLabel(tag)">
            {{ tag }}
          </yk-tag>
        </yk-space>
      </yk-space>
    </yk-modal>
  </div>
</template>

<script setup lang="ts" name="Myforms">
import { ref,onMounted,computed,watch } from 'vue';
import { mklabel } from '../../mock/data';
import type { LabelData } from '../../utils/interface';
import { useSubset } from '../../hooks/subset';
import { useSubsetStore } from '../../store/subsetStore';

const { getSubset } = useSubset();
const subsetStore = useSubsetStore();

const props = defineProps({
  classify: {
    default: 0, //0是文章，1是图库
    type: Number
  }
})

//发送数据
const emits = defineEmits(['formData'])

const formData = ref<any>({
  title: "",
  subsetId: undefined,
  label: [],
  introduce: '',
  cover: '',
  classify: props.classify,
})

//简介行数
const raws = computed(() => {
  if (props.classify == 1) {
    return {
      minRows: 24,
      maxRows: 30,
    }
  } else {
    return {
      minRows: 4,
      maxRows: 10,
    }
  }
})

//分类名称
const subsetName = ref();

//获取分类名称
const subsetList = ref();
// subsetList.value = subsetStore.data

//下拉菜单选择分类
const subsetSelect = (e: number) => {
  formData.value.subsetId!=e;
  for (let i = 0; i < subsetList.value.length; i++){
    if (e == subsetList.value[i].id) {
      subsetName.value = subsetList.value[i].name;
    }
  }
}

//获取标签
//标签数据数组
const labelData = ref<LabelData[]>([])
//可供选择的标签们
const labelArr = ref<any[]>([])

const rawLabel = () => {
  labelData.value = mklabel.data.list;
  for (let i = 0; i < labelData.value.length; i++){
    labelArr.value.push(labelData.value[i].label_name)
  }
}

//标签弹窗
const visible = ref<boolean>(false)
//控制标签弹窗
const showLabel = () => {
  visible.value = true
}

//新创建的标签
const inputLabel = ref();
//回车增加标签
const addLabel = () => {
  if (inputLabel.value && formData.value.label.length < 3) {
    formData.value.label.push(inputLabel.value)
    inputLabel.value = ""
  }
}

//选中标签
const selectLabel = (e: string | number) => {
  if (formData.value.label.length < 3) {
    formData.value.label.push(e)
    labelArr.value = labelArr.value.filter((obj: number | string) => {
      return obj != e;
    })
  }
}

//删除标签
const deleteLabel = (e: string | number) => {
  labelArr.value.unshift(e);
  formData.value.label = formData.value.label.filter((obj: number | string) => {
    return obj != e;
  })
}

//封面
const uploadUrl = ""
const fileUrl = ref([])

watch(formData.value, (e) => {
  emits('formData', e);
})

watch(
  () => subsetStore.data,
  (e) => {
    subsetList.value = e
  },
  {immediate: true}
)

onMounted(() => {
  getSubset(props.classify);
  rawLabel();
})
</script>

<style lang="less" scoped>
.form {
  position: relative;
  padding-top: 32px;

  input {
    border: none;
    background: transparent;
    outline: none;

    &::placeholder {
      color: @gray-4;
    }
  }

  &_title {
    font-size: @size-xl;
    font-weight: 600;
  }

  .yk-dropdown {
    position: absolute;
    top: 0;
  }

  .yk-text-area {
    border: 0px solid transparent;
    border-radius: 0;
    background-color: transparent;
    padding: 0;
  }

  .introduce {
    width: 100%;
    border-bottom: 1px solid @gray-2;
  }

  &_cover {
    position: absolute;
    right: 0;
    top: 0;
  }
}
</style>
<style lang="less">
.form {
  .yk-dropdown__title {
    width: 120px;
    height: 24px;
  }

  .yk-upload__picture-button {
    width: 160px;
    height: 120px;
  }

  .yk-uplod-picture {
    width: 160px;
    height: 120px;
  }
}
</style>
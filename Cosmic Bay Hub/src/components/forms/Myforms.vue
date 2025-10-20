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
          <!-- <yk-text type="third" @click="showLabel" style="cursor: pointer; white-space: nowrap;" v-show="formData.label.length < 3"> -->
            <!-- 插入标签 -->
          <!-- </yk-text> -->
        </yk-space>
      </yk-space>
      <div :class="{ introduce: props.classify == 0 }" style="width: 100%;">
        <yk-text-area v-model="formData.introduce" :max-length="800" placeholder="请输入简介" :auto-size="raws" >
        </yk-text-area>
      </div>
    </yk-space>
    <div class="form_cover" v-if="props.classify == 0">
      <yk-upload :upload-url="uploadUrl" :file-list="fileUrl" accept="image/*" :limit="1" desc="封面800x600" @handleSuccess="handleSuccess"></yk-upload>
    </div>
    <yk-modal v-model="visible" title="选择标签" size="s" :show-footer="false">
      <yk-space dir="vertical" size="l">
        <yk-input v-model="inputValue" placeholder="请输入标签，回车确定" style="width: 280px;" @submit="addLabel"></yk-input>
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
  <!-- <div>{{ props.form }}</div> -->
</template>

<script setup lang="ts" name="Myforms">
import { ref, onMounted, computed, watch } from 'vue';
import { useSubset } from '../../hooks/subset';
import { useLabel } from '../../hooks/label';
import { useSubsetStore } from '../../store/subsetStore';
import { baseUrl, baseImgPath } from '../../utils/env';
import { useCode } from '../../hooks/code';
import { emitter } from '../../utils/eventBus';
import type { FormData } from '../../utils/interface';

const emits = defineEmits(['nowSubset','get-form-data']);

const { getSubset } = useSubset(emits);
const { getLabel, label, inputValue, confirm } = useLabel();
const subsetStore = useSubsetStore();
const { tackleCode } = useCode();

type FormProps = {
  classify: number,
  form?: FormData
}

const props = withDefaults(defineProps<FormProps>(), {
  classify: 0,
  form: () => ({
    title: "",
    subset_id: -2,
    label: [],
    introduce: '',
    cover: ''
  })
})

// const props = defineProps({
//   classify: {
//     default: 0, //0是文章，1是图库
//     type: Number
//   }
// });

//用prop.form初始化formData，确保初始值正确
const formData = ref<FormData>({
  // 再定义 label：如果 props.form 有 label 就用它，否则用空数组
  label: props.form.label ?? [],
  classify: props.classify,
  subset_id: props.form.subset_id
})



// const formData = ref<FormData>({
//   title: "",
//   subset_id: undefined,
//   label: [],
//   introduce: '',
//   classify: props.classify
// })

//简介行数
const raws = computed(() => {
  if (props.classify == 1) {
    return {
      minRows: 24,
      maxRows: 30,
    };
  } else {
    return {
      minRows: 4,
      maxRows: 10,
    };
  }
});

//分类名称
const subsetName = ref();

//获取分类名称
const subsetList = ref();

//下拉菜单选择分类
const subsetSelect = (e: number) => {
  formData.value = {
    ...formData.value,
    subset_id: e
  };
  nowSubset(e);
  console.log(e)
};

//获取当前分类
const nowSubset = (e: number) => {
  for (let i = 0; i < subsetList.value.length; i++) {
    if (e == subsetList.value[i].id) {
      subsetName.value = subsetList.value[i].name;
    }
  }
}

//获取标签
//可供选择的标签们
const labelArr = ref<any[]>([]);

//标签弹窗
const visible = ref<boolean>(false);
//控制标签弹窗
const showLabel = () => {
  visible.value = true;
};

//新创建的标签  是从hooks导出的inputValue
//回车增加标签
const addLabel = () => {
  if (inputValue.value && formData.value.label!.length < 3) {
    confirm()
    formData.value.label?.push(inputValue.value)
  }
}

//选择标签
const selectLabel = (e: string) => {
  const strValue = e.toString()
  if (formData.value.label!.length < 3) {
    formData.value.label!.push(strValue)
    labelArr.value = labelArr.value.filter((obj: number | string) => {
      return obj != e
    })
  }
}

//删除标签
const deleteLabel = (e: string) => {
  labelArr.value.unshift(e)
  formData.value.label = formData.value.label!.filter((obj: number | string) => {
    return obj != e
  })
}

//封面
const uploadUrl = `${baseUrl}/upload`;
const fileUrl = ref<{ name: string, url: string }[]>([]);

//图片提交成功的回调
const handleSuccess = (res: any) => {
  if (tackleCode(res.code)) {
    let photoUrl = { name: res.data.file_name, url: baseImgPath + '/' + res.data.url };
    fileUrl.value.push(photoUrl);
    formData.value = {
      ...formData.value,
      cover: res.data.url
    };
  }
};

// watch(
//   () => formData.value,
//   (e) => {
//     emits('getFormData', e);
//   },
//   { deep: true } // 深度监听
// );

// 使用立即执行的watch来确保初始值也能触发
watch(
  () => ({ ...formData.value }), // 创建一个新对象确保触发
  (newVal) => {

    //根据 props.classify 补充 classify 字段
    const newData = {
      ...newVal,
      classify: props.classify, // 自动添加分类标识（0 或 1）
    };

    emitter.emit('get-form-data', newData); // 发送事件
    //触发组件事件（供 EditGalleryView 使用）
    emits('get-form-data', newData);
  },
  { deep: true, immediate: true }
);

watch(
  () => subsetStore.data,
  (e) => {
    subsetList.value = e;
    if (formData.value.subset_id) {
      nowSubset(formData.value.subset_id)
    }
  },
  { immediate: true }
);

watch(
  () => label.value,
  (e: any) => {
    for (let i = 0; i < e.length; i++) {
      labelArr.value.push(e[i].label_name);
    }
  },
  { immediate: true }
);

watch(
  () => props.form,
  (e) => {
    formData.value = e;
    if (formData.value.cover) {
      let photoUrl = { name: '', url: baseImgPath + '/' + formData.value.cover }
      fileUrl.value = [photoUrl]
    }
    if (formData.value.subset_id && subsetList.value) {
      nowSubset(formData.value.subset_id)
    }
  },
  {immediate: true}
)

onMounted(() => {
  getSubset(props.classify);
  getLabel();
  // if (props.form) {
  //   formData.value = { ...props.form };
  // }
});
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

  .yk-upload-picture {
    width: 160px;
    height: 120px;
  }

  .yk-upload__picture {
    width: 160px;
    height: 120px;
  }
}

.form[data-v-a6ab07fa] {
  width: 820px;
}

.form_title[data-v-a6ab07fa] {
  width: 600px;
}
</style>
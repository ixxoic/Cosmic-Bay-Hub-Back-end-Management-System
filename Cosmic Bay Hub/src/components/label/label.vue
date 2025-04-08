<template>
  <div class="label">
    <div class="label_title">
      <yk-title :level="4" style="margin: 0;">标签</yk-title>
      <yk-space style="flex: none;">
        <yk-popconfirm title="新建标签" placement="bottom" @cancel="cancel" @confirm="confirm" trigger="click">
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
          <IconSettingsOutline style="margin-right: 4px;"/>管理标签
        </yk-text>
      </yk-space>
      <yk-modal v-model="visible" title="管理分组">
        <labelManage :label="label"></labelManage>
        <template #footer>
          <yk-button @click="showModal(false)">确定</yk-button>
        </template>
      </yk-modal>
    </div>
    <yk-space wrap size="s">
      <yk-tag v-for="item in label" :key="item.id">
        {{ item.label_name }}
      </yk-tag>
    </yk-space>
  </div>
</template>

<script setup lang="ts" name="labelView">
import { onMounted,ref,getCurrentInstance } from 'vue';
// import labelManage from './labelManage.vue';
import type { LabelData } from '../../utils/interface';
import { useUserStore } from '../../store/userStore';
import { useCode } from '../../hooks/code';
import { labelApi,addLabelApi } from '../../api';
// import { moment } from '../../utils/moment';

const userStore = useUserStore();
const { tackleCode } = useCode();

//新建分组内容
const inputValue = ref<number|string>()

const emits = defineEmits(['nowlabel'])

//获取标签
const label = ref<LabelData[]>([])
const getlabel = () => {
  let request = {
    token: userStore.token
  }
  labelApi(request).then((res: any) => {
    if (tackleCode(res.code)) {
      label.value = [...res.data];
    }
  })
}

const proxy: any = getCurrentInstance()?.proxy
//取消新建
function cancel() {
  inputValue.value = ""
}
//新建标签
function confirm() {
  if (inputValue.value) {
    let request = {
      token: userStore.token,
      value: {
        label_name: inputValue.value,
        moment: new Date()
      }
    }
    addLabelApi(request).then((res: any) => {
      if (tackleCode(res.code)) {
        let obj = {
          id: res.id,
          label_name: request.value.label_name!
        }
        label.value.push(obj)
        inputValue.value = ""
        proxy.$message({ type: 'primary', message: '创建成功' })
      }
    })
  }
  else {
    proxy.$message({ type: 'warning', message: '请输入！' })
  }
  
}

//管理标签
const visible = ref<boolean>(false)
const showModal = (e: boolean) => {
  visible.value = e
}
onMounted(() => {
  getlabel();
})



</script>

<style lang="less" scoped>
  .label {
    width: 100%;
    padding: @space-l @space-xl;
    border-radius: @radius-m;
    background-color: @bg-color-l;
    flex: none;
    width: 280px;

    &_title {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: @space-l;
    }

    .yk-text {
      cursor: pointer;
    }

  }
</style>
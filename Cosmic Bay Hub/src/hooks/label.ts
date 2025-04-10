import { ref, getCurrentInstance } from 'vue';
// import labelManage from './labelManage.vue';
import type { LabelData } from '../utils/interface';
import { useUserStore } from '../store/userStore';
import { useCode } from '../hooks/code';
import { labelApi, addLabelApi, deleteLabelApi } from '../api';

const userStore = useUserStore();
const { tackleCode } = useCode();

export function useLabel() {

  //新建标签内容
  const inputValue = ref<number | string>()

  //获取标签
  const label = ref<LabelData[]>([])
  const getLabel = () => {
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
          label.value.unshift(obj)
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

  //删除标签
  const deleteLabel = (e: number | string) => {
    let request = {
      token: userStore.token,
      labelId: e
    }
    deleteLabelApi(request).then((res: any) => {
      if (tackleCode(res.code)) {
        //前端数组静态删除
        label.value = label.value.filter(
          (obj: { id: number | string }) => {
            return obj.id !== e;
          }
        )
        proxy.$message({ type: 'primary', message: '删除成功' })
      }
    })
  }

  return {
    inputValue,
    label,
    visible,
    getLabel,
    cancel,
    confirm,
    showModal,
    deleteLabel
  }

}

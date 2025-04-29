import { ref, getCurrentInstance } from 'vue';
import { useSubsetStore } from '../store/subsetStore';
import { useUserStore } from '../store/userStore';
import { addSubsetApi, subsetApi, deleteSubsetApi, updateSubsetApi, articleStateApi } from '../api';
import { useCode } from '../hooks/code';

const userStore = useUserStore();

const { tackleCode } = useCode();

//store
const subsetStore = useSubsetStore();

export function useSubset(emits: any) {

  //新建分组内容
  const inputValue = ref<number | string>()

  //当前选择的标签
  const selected = ref<string>('-1all')

  //选择标签切换
  const changeOption = (id: number | string, type: string) => {
    if (id + type != selected.value) {
      selected.value = id + type;
      emits('nowSubset', { id, type })
    }
  }

  //获取分组
  //左边的subsetStore是pinia管理库
  const getSubset = (e: number) => {
    let request = {
      token: userStore.token,
      classify: e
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
  function confirm(e: number) {
    if (inputValue.value) {
      let request = {
        token: userStore.token,
        value: {
          moment: new Date(),
          classify: e,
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

  //删除分组
  const deleteSubset = (e: number | string) => {
    //前端数组静态删除
    subsetStore.data = subsetStore.data.filter(
      (obj: { value: any; id: number | string }) => {
        if (obj.id === e) {
          subsetStore.exclude.value += obj.value
        }
        return obj.id !== e;
      }
    )
    //提交后端处理
    let request = {
      token: userStore.token,
      subsetId: e,
    }
    deleteSubsetApi(request).then((res: any) => {
      if (tackleCode(res.code)) {
        proxy.$message({ type: 'primary', message: '删除成功' })
      }
    })
  }

  //修改分组
  const updateSubset = (result: any) => {
    let request = {
      token: userStore.token,
      subsetId: result.id,
      subsetName: result.name,
    }
    console.log(request);
    updateSubsetApi(request).then((res: any) => {
      if (tackleCode(res.code)) {
        proxy.$message({ type: 'primary', message: '修改成功' })
      }
    })
  }

  //获取文章不同状态下的数量
  const state = ref<{ id: number, name: string, value: number }[]>()
  const getState = () => {
    let request = {
      token: userStore.token
    }
    articleStateApi(request).then((res: any) => {
      if (tackleCode(res.code)) {
        state.value = res.data
      }
    })
  }

  return {
    inputValue,
    selected,
    visible,
    changeOption,
    getSubset,
    cancel,
    confirm,
    showModal,
    deleteSubset,
    updateSubset,
    getState,
    state
  }
}

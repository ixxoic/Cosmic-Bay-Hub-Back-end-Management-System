import { ref, getCurrentInstance } from 'vue';
import { time } from '../utils/moment';
import { useCode } from './code';
import { createArticleApi, updateArticleApi } from '../api';
import { useRouter } from 'vue-router';
import { useUserStore } from '../store/userStore';

const { tackleCode } = useCode();
const userStore = useUserStore();

export function useArticle() {

  const proxy: any = getCurrentInstance()?.proxy

  //文章的id，存在就更新，不存在就保存
  const id = ref<number>()

  //收取form内容
  const formData = ref();
  const getFormData = (e: any) => {
    console.log(e)
    formData.value = e;
  }

  //收取Editor内容
  const editorData = ref();
  const getEditorData = (e: any) => {
    editorData.value = e;
  }

  //发布
  const router = useRouter();
  const nowMoment = ref();
  const submit = (e: number) => {   //e是文章状态，0未发布，1已发布
    if (e == 0) {
      let nowTime = new Date();
      nowMoment.value = time(nowTime);
    }
    console.log(formData.value)
    if (formData.value && formData.value.title && !id.value) {  //只有id不存在的时候才会新建（第一次保存）
      let value = {
        ...formData.value,
        ... {
          content: editorData.value,
          state: e,
          classify: 0,
          moment: new Date(),
        }
      }
      let request = {
        token: userStore.token,
        id: id.value,
        value: value
      }
      createArticleApi(request).then((res: any) => {
        console.log("到这了，我是第一次保存")
        if (tackleCode(res.code)) {
          if (e == 0) {
            id.value = res.data;    //第一次保存之后给id赋值，之后保存就会走下面
            proxy.$message({ type: 'primary', message: '保存成功' })
          } else if (e == 1) {
            proxy.$message({ type: 'primary', message: '发布成功' })
            router.push('/article')
          }
        }
      })
    } else if (id.value) {
      //存在id说明已经保存过，我们要做的事情就是更新（不是第一次保存）
      let value = {
        ...formData.value,
        ... {
          content: editorData.value,
          state: e,
        }
      }
      let request = {
        token: userStore.token,
        value: value
      }
      updateArticleApi(request).then((res: any) => {
        console.log("到这了，我是更新")
        if (tackleCode(res.code)) {
          if (e == 0) {
            proxy.$message({ type: 'primary', message: '保存成功' })
          } else if (e == 1) {
            proxy.$message({ type: 'primary', message: '发布成功' })
            router.push('/article')
          }
        }
      })
    } else {
      console.log(id.value)
      proxy.$message({ type: 'warning', message: '请输入标题' })
    }
  }

  return {
    getFormData,
    getEditorData,
    submit,
    nowMoment
  }
}

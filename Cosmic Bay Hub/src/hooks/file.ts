import { ref, getCurrentInstance, onMounted } from 'vue';
import { useCode } from './code';
import { deleteFileApi } from '../api';
import { useRouter } from 'vue-router';
import { useUserStore } from '../store/userStore';
import type { ArticleData } from '../utils/interface';

const { tackleCode } = useCode();
const userStore = useUserStore();


export function useFile() {

  const proxy: any = getCurrentInstance()?.proxy

  //删除文件
  const deleteFile = (data: { id: number | string; url: string | string[] }) => {
    let request = {
      token: userStore.token,
      filesId: data.id,
      filesUrl: data.url,
    }
    console.log('我是deleteFile的request', request)
    deleteFileApi(request).then((res: any) => {
      if (tackleCode(res.code)) {
        //前端数组静态删除
        console.log(res)
        proxy.$message({ type: 'primary', message: '删除完成' })
      }
    })
  }

  return { deleteFile }
}
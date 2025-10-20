import { ref, getCurrentInstance, onMounted } from 'vue';
import { time } from '../utils/moment';
import { useCode } from './code';
import { createArticleApi, updateArticleApi, articleApi, changeArticleStateApi, deleteArticleApi, gainArticleApi } from '../api';
import { useRouter } from 'vue-router';
import { useUserStore } from '../store/userStore';
import type { ArticleData } from '../utils/interface';

const { tackleCode } = useCode();
const userStore = useUserStore();

export function useArticle() {

  const proxy: any = getCurrentInstance()?.proxy

  //文章的id，存在就更新，不存在就保存
  const id = ref<number>()

  //收取form内容
  const formData = ref();
  const getFormData = (e: any) => {
    formData.value = e;
  }

  //收取Editor内容
  const editorData = ref('');
  const getEditorData = (e: any) => {
    editorData.value = e;
  }

  //收取cover封面
  const cover = ref();
  const coverData = (e: any) => {
    // console.log(e)
    cover.value = e;
  }

  //发布文章
  const router = useRouter();
  const nowMoment = ref();
  const submit = (e: number) => {   //e是文章状态，0未发布，1已发布
    if (e == 0) {
      let nowTime = new Date();
      nowMoment.value = time(nowTime);
    }
    if (formData.value && formData.value.title && !id.value) {  //只有id不存在的时候才会新建（第一次保存）
      let value = {
        ...formData.value,
        ... {
          content: editorData.value,
          state: e,
          moment: new Date(),
        }
      }
      if (cover.value) {
        value.cover = cover.value
      }
      let request = {
        token: userStore.token,
        id: id.value,
        value: value
      }
      createArticleApi(request).then((res: any) => {
        // console.log("到这了，我是第一次保存")
        if (tackleCode(res.code)) {
          if (e == 0) {
            id.value = res.data;    //第一次保存之后给id赋值，之后保存就会走下面
            proxy.$message({ type: 'primary', message: '保存成功' })
          } else if (e == 1) {
            proxy.$message({ type: 'primary', message: '发布成功' })
            if (request.value.classify == 0) {
              router.push('/article')
            } else {
              router.push('/gallery')
            }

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
      if (cover.value) {
        value.cover = cover.value
      }
      let request = {
        token: userStore.token,
        value: value,
        id: id.value
      }
      updateArticleApi(request).then((res: any) => {
        // console.log("到这了，我是更新")
        if (tackleCode(res.code)) {
          if (e == 0) {
            proxy.$message({ type: 'primary', message: '保存成功' })
          } else if (e == 1) {
            proxy.$message({ type: 'primary', message: '发布成功' })
            if (request.value.classify == 0) {
              router.push('/article')
            } else {
              router.push('/gallery')
            }
          }
        }
      })
    } else {
      // console.log(id.value)
      proxy.$message({ type: 'warning', message: '请输入标题' })
    }
  }

  //获取文章数据
  //文章
  const articleList = ref<ArticleData[]>([]);
  //文章总数
  const count = ref<number>(0);

  const getArticleData = (req: any) => {
    // req.subsetId = formData.value.subset_id
    articleApi(req).then((res: any) => {
      if (tackleCode(res.code)) {
        if (req.count) {    //count是true表示获取总数，false表示不获取
          count.value = res.data.count
        }
        articleList.value = [...res.data.result]
      }
    })
    // if (e) {
    //   count.value = mkarticle.count
    // }
    // articleList.value = [...arr]
  }

  //修改文章发布状态
  const updateState = (e: { id: number, state: number }) => {
    const request = {
      token: userStore.token,
      articleId: e.id,
      state: e.state,
    }
    changeArticleStateApi(request).then((res: any) => {
      if (tackleCode(res.code)) {
        const index = articleList.value.findIndex((item: any) => item.id === e.id);
        if (index !== -1) {
          articleList.value[index].state = e.state;
          proxy.$message({ type: 'primary', message: e.state === 0 ? '已撤销' : '发布成功' });
        }
      }
    })
  }

  //删除文章
  const deleteArticle = (id: number) => {
    const request = {
      token: userStore.token,
      articleId: id,
    }
    deleteArticleApi(request).then((res: any) => {
      if (tackleCode(res.code)) {
        articleList.value = articleList.value.filter((obj: any) => {
          return obj.id !== id
        })
        proxy.$message({ type: 'primary', message: '删除完成' });
      }
    })
  }

  //获取文章详情
  const defaultArticle = ref()    //用一个容器来装我们获取到的文章详情
  const getArticleDetail = () => {
    let request = {
      token: userStore.token,
      articleId: id.value,
    }
    gainArticleApi(request).then((res: any) => {
      if (tackleCode(res.code)) {
        //把用不上的字段删去
        let Content = res.data.content
        let cover = res.data.cover
        // let { id, views, moment, content, state, ...formData } = res.data
        let formData = res.data
        delete formData.id;
        delete formData.views;
        delete formData.moment;
        delete formData.content;
        delete formData.state;

        //把标签拼接回数组
        //无论是否有 label，都初始化为数组。否则之后子孙组件会继承undefined
        formData.label = formData.label ? formData.label.split(',') : [];

        defaultArticle.value = { Content, formData, cover }

      }
    })
  }

  //我们只将defaultArticle拿出去就好了，不把gainArticleDetail方法暴露出去了

  //当前链接有文章id就立马触发获取文章详情的函数
  onMounted(() => {
    if (id.value) {
      getArticleDetail()
    }
  })

  return {
    getFormData,
    getEditorData,
    submit,
    getArticleData,
    nowMoment,
    articleList,
    count,
    id, //文章的id
    updateState,
    deleteArticle,
    defaultArticle,
    coverData   //获取图库的封面
  }
}

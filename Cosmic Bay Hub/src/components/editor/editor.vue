<template>
  <yk-affix :offset="64" @change="toolbarTop">
    <Toolbar class="toolbar" :class="{'toolbar_fixed': top}" :editor="editorRef" :defaultConfig="toolbarConfig" :mode="mode"/>
  </yk-affix>
  <div class="editor_main">
    <Myforms style="width: 820px" :classify="0" :form="props.form || {}"/>
    <Editor style="min-height: 500px; width: 820px; overflow-y: hidden;" v-model="valueHtml" 
    :defaultConfig="editorConfig" :mode="mode" @onCreated="handleCreated" @onChange="handleChange"/>
  </div>
  <!-- <div>{{ props.form }}1111</div> -->
</template>

<script lang="ts" setup>
import Myforms from '../forms/Myforms.vue'
import './style.less' // 引入 css
import { colors } from './colors'
import { onBeforeUnmount, ref, shallowRef, watch } from 'vue'
import { Editor, Toolbar } from '@wangeditor/editor-for-vue'
import type { IToolbarConfig, IEditorConfig } from '@wangeditor/editor'
import { uploadApi } from '../../api/index'
import { baseImgPath } from '../../utils/env'

const emits = defineEmits(['editors'])

const props = defineProps(["content", "form"])

// 编辑器实例，必须用 shallowRef
const editorRef = shallowRef<any>()

  // 内容 HTML
const valueHtml = ref()

watch(
  () => props.content,
  (e) => {
    valueHtml.value = e;
  }
)

const mode = ref('default');

//工具栏固定
const top = ref<boolean>(false)
//这个e不是我们传入的参数，而是触发affix的change事件返回的参数
const toolbarTop = (e: boolean) => {
  top.value = e
}


//工具栏配置
const toolbarConfig: Partial<IToolbarConfig> = {
  toolbarKeys: [
    /* 编辑操作相关 */
    "undo",           //撤销，撤销上一步或多步操作
    "redo",           //恢复，恢复之前撤销的操作
    "headerSelect",   //选择标题样式
    "|",
    /* 字体样式相关 */
    "bold",       //加粗
    "underline",  //下划线
    "through",    //删除线
    "italic",     //斜体
    "code",       //将文字设置为代码样式
    "|",
    /* 颜色相关 */
    "color",        //文字颜色
    "bgColor",      //文字背景颜色
    "clearStyle",   //清除格式，恢复默认样式
    /* 代码块与引用相关 */
    "blockquote",     //引用  
    "codeBlock",      //创建代码块
    "|",
    /* 列表相关 */
    "bulletedList",    //创建无序列表
    "numberedList",    //创建有序列表
    "todo",            //创建待办
    /* 段落格式相关 */
    {
      key: "group-justify",
      title: "对齐",
      iconSvg:
        '<svg viewBox="0 0 1024 1024"><path d ="M768 793.6v102.4H51.2v-102.4h716.8z m204.8-230.4v102.4H51.2v-102.4h921.6z m-"',
      menuKeys: [
        "justifyLeft",      //左对齐
        "justifyRight",     //右对齐
        "justifyCenter",    //居中对齐
        "justifyJustify",   //两端对齐
      ],
    },
    {
      key: "group-indent",
      title: "缩进",
      iconSvg:
        '<svg viewBox="0 0 1024 1024"><path d="M0 64h1024v128H0z m 384 192h640v128H384z m0 192h640v128H384z m0 192h640v128H384z">',
      menuKeys: [
        "indent",     //增加段落缩进
        "delIndent"   //减少段落缩进
      ],
    },
    "|",
    "emotion",        //表情
    "insertLink",     //插入链接
    "uploadImage",    //上传图片
    "insertVideo",    //插入音频
    "insertTable",    //插入表格
  ],
}

//菜单配置
const editorConfig: Partial<IEditorConfig> = {
  placeholder: "请输入内容...",
  MENU_CONF: {
    color: {
      colors,
    },
    bgColor: {
      colors,
    },
    uploadImage: {
      async customUpload(file: File, insertFn: InsertFnType) {

        const formData = new FormData()
        formData.append('file', file)
        uploadApi(formData).then((res: any) => {
          let url = baseImgPath+'/'+res.data.url
          let alt = res.data.file_name;
          insertFn(url, alt, url)
          console.log(res)
        })
        // insertFn(url, alt, href)
      }
    }
  }
}

//工具栏配置
// const toolbarConfig = {
//   excludeKeys: {

//   }
// };
// toolbarConfig.excludeKeys = [
//   'group-more-style'
// ];

// const editorConfig = {

// }

//获取内容
const handleChange = () => {
  emits('editors',valueHtml.value)
}


  // 组件销毁时，也及时销毁编辑器
onBeforeUnmount(() => {
  const editor = editorRef.value
  if (editor == null) return
  editor.destroy()
})

const handleCreated = (editor: any) => {
  editorRef.value = editor // 记录 editor 实例，重要！
}
</script>

<style lang="less">
.toolbar {
  border-radius: @radius-s;
  width: 1200px;
  background: @bg-color-l;

  &_fixed {
    box-shadow: @shadow-m;
  }
}

.editor_main {
  padding-top: @space-xl;
  margin-top: @space-s;
  border-radius: @radius-m;
  background: @bg-color-l;
  width: 1200px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

</style>
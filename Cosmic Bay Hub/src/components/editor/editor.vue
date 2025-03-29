<template>
  <yk-affix :offset="64" @change="toolbarTop">
    <Toolbar class="toolbar" :class="{'toolbar_fixed': top}" :editor="editorRef" :defaultConfig="toolbarConfig" :mode="mode"/>
  </yk-affix>
  <div class="editor_main">
    <slot></slot>
    <Editor style="height: 500px; width: 820px; overflow-y: hidden;" v-model="valueHtml" 
    :defaultConfig="editorConfig" :mode="mode" @onCreated="handleCreated" @onChange="handleChange"/>
  </div>
</template>

<script lang="ts" setup>
import './style.less' // 引入 css
import { onBeforeUnmount, ref, shallowRef } from 'vue'
import { Editor, Toolbar } from '@wangeditor/editor-for-vue'

const emits = defineEmits(['editors'])

// 编辑器实例，必须用 shallowRef
const editorRef = shallowRef<any>()

  // 内容 HTML
const valueHtml = ref('<p>hello</p>')

const mode = ref('default');

//工具栏固定
const top = ref<boolean>(false)
//这个e不是我们传入的参数，而是触发affix的change事件返回的参数
const toolbarTop = (e: boolean) => {
  top.value = e;
}

//工具栏配置
// const toolbarConfig: Partial<IToolbarConfig> = {
//   toolbarKeys: [
//     "blockquote",
//     "headerSelect",
//     "|",
//     "bold",
//     "underline",
//     "through",
//     "italic",
//     "color",
//     "bgColor",
//     "clearStyle",
//     "|",
//     "bulletedList",
//     "numberedList",
//     "todo",
//     {
//       key: "group-justify",
//       title: "对齐",
//       iconSvg:
//         '<svg viewBox="0 0 1024 1024"><path d ="M768 793.6v102.4H51.2v-102.4h716.8z m"',
//       menuKeys: [
//         "justifyLeft",
//         "justifyRight",
//         "justifyCenter",
//         "justifyJustify",
//       ],
//     },
//     {
//       key: "group-indent",
//       title: "缩进",
//       iconSvg:
//         '',
//       menuKeys: ["indent", "delIndent"],
//     },
//     "|",
//     "insertLink",
//     "uploadImage",
//     "insertVideo",
//     "insertTable",
//     "|",
//     "code",
//     "codeBlock",
//   ],
// }

//菜单配置
// const editorConfig: Partial<IEditorConfig> = {
//   MENU_CONF: {
//     color: {
//       colors,
//     },
//     bgColor: {
//       colors,
//     },
//     uploadImage: {
//       async customUpload(file: File, insertFn: InsertFnType) {
//         insertFn(url, alt, href)
//       }
//     }
//   }
// }

//工具栏配置
const toolbarConfig = {
  excludeKeys: {

  }
};
toolbarConfig.excludeKeys = [
  'group-more-style'
];

const editorConfig = {

}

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
<template>
  <HeadBar></HeadBar>
  <div class="edit-gallery">
    <div class="edit-gallery_topbar">
      <p class="edit-gallery_topbar-title">新建博客文章</p>
      <yk-space align="center">
        <yk-text type="secondary">{{ nowMoment }}保存</yk-text>
        <yk-button type="secondary" @click="submit(0)">保存</yk-button>
        <yk-button @click="submit(1)">发布</yk-button>
      </yk-space>
    </div>
    <editor style="width: 1200px;" @editors="getEditorData">
      <myforms :classify="0" @formData="getFormData" style="width: 820px;"></myforms>
    </editor>
  </div>
</template>

<script setup lang="ts" name="EditGalleryView">
import { ref,getCurrentInstance } from 'vue';
import editor from '../components/editor/editor.vue';
import Myforms from '../components/forms/Myforms.vue';
import { time } from '../utils/moment';
import HeadBar from '../components/bar/HeadBar.vue';

const proxy: any = getCurrentInstance()?.proxy

//收取form内容
const formData = ref();
const getFormData = (e: any) => {
  formData.value = e;
}

//收取Editor内容
const editorData = ref();
const getEditorData = (e: any) => {
  editorData.value = e;
}

//发布
const nowMoment = ref();
const submit = (e: number) => {
  if (formData.value && formData.value.title) {
    if (e == 0) {
      let nowTime = new Date();
      nowMoment.value = time(nowTime);
    }
    let request = {
      ...formData.value,
      ... {
        content: editorData.value,
        state: e,
        classify: 0,
        moment: new Date(),
      }
    }
    console.log(request);
  } else {
    proxy.$message({type: 'warning', message: '请输入标题'})
  }
}

</script>

<style lang="less" scoped>
.edit-gallery {
  padding: @space-xl 80px;
  display: flex;
  flex-direction: column;
  align-items: center;

  &_topbar {
    border-radius: @radius-m;
    background: @bg-color-l;
    padding: @space-l @space-xl;
    margin-bottom: @space-l;
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 1200px;

    &-title {
      font-size: @size-xl;
      line-height: 1.34;
      font-weight: 600;
    }
  }

  .edit-form {
    background: @bg-color-l;
    border-radius: @radius-m;
    flex: none;
    flex-direction: column;
    width: 100%;
    display: flex;
    padding: 24px;
    align-items: center;
  }
}
</style>
<template>
  <HeadBar></HeadBar>
  <div class="edit-gallery">
    <div class="edit-gallery_topbar">
      <p class="edit-gallery_topbar-title">新建博客文章</p>
      <yk-space align="center">
        <yk-text type="secondary" v-show="nowMoment">{{ nowMoment }}保存</yk-text>
        <yk-button type="secondary" @click="submit(0)">保存</yk-button>
        <yk-button @click="submit(1)">发布</yk-button>
      </yk-space>
    </div>
    <editor style="width: 1200px;" @editors="getEditorData" @get-from-data="getFormData" v-bind="$attrs">
      <Myforms :classify="0" style="width: 820px;"></Myforms>
    </editor>
  </div>
</template>

<script setup lang="ts" name="EditArticleView">
import editor from '../components/editor/editor.vue';
import Myforms from '../components/forms/Myforms.vue';
import HeadBar from '../components/bar/HeadBar.vue';
import { useArticle } from '../hooks/article';
import { emitter } from '../utils/eventBus';

const {
  getFormData,
  getEditorData,
  submit,
  nowMoment
} = useArticle();

emitter.on('get-form-data', (data) => {
  getFormData(data);
});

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
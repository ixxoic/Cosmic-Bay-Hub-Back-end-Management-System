<template>
  <HeadBar></HeadBar>
  <div class="edit-gallery">
    <div class="edit-gallery_topbar">
      <!-- <p class="edit-gallery_topbar-title">新建博客文章</p> -->
       <!-- 动态标题：根据isUpdate的值切换显示文本 -->
      <p class="edit-gallery_topbar-title" @click="backHome">
        {{ isUpdate ? '编辑博客文章' : '新建博客文章' }}
      </p>
      <yk-space align="center">
        <yk-text type="secondary" v-show="nowMoment">{{ nowMoment }}保存</yk-text>
        <yk-button type="secondary" @click="submit(0)">保存</yk-button>
        <yk-button @click="submit(1)">发布</yk-button>
      </yk-space>
    </div>
    <editor style="width: 1200px;" @editors="getEditorData" @get-from-data="getFormData" :content="defaultArticle?.Content" :form="defaultArticle?.formData ?? {}">
      <!-- <Myforms :classify="0" style="width: 820px;" :form="defaultArticle?.formData"  :key="defaultArticle.formData.title"></Myforms> -->
    </editor>
    <!-- <div>{{ defaultArticle?.formData }}EEE</div> -->
  </div>
</template>

<script setup lang="ts" name="EditArticleView">
import {ref} from 'vue'
import editor from '../components/editor/editor.vue';
// import Myforms from '../components/forms/Myforms.vue';
import HeadBar from '../components/bar/HeadBar.vue';
import { useArticle } from '../hooks/article';
import { emitter } from '../utils/eventBus';
import { useRoute, useRouter } from 'vue-router';
import { onMounted } from 'vue';

const route = useRoute()
const router = useRouter()

const {
  getFormData,
  getEditorData,
  submit,
  nowMoment,
  id,
  defaultArticle
} = useArticle();

let isUpdate = ref<boolean>(false);

if (route.query.id) {
  id.value = Number(route.query.id)
  isUpdate.value = true;
}

//返回总览或者文章列表
const backHome = () => {
  if (isUpdate) {
    router.push('/article')
  }
  else {
    router.push('/')
  }
  
}

emitter.on('get-form-data', (data) => {
  getFormData(data);
});

onMounted(() => {
  // console.log('语句7，我是EditArticleView中的onMounted，此时的defaultArticle是',defaultArticle.value)
})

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
      cursor: pointer;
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
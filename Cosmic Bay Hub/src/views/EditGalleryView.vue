<template>
  <HeadBar></HeadBar>
  <div class="edit-gallery">
    <div class="edit-gallery_topbar">
      <!-- <p class="edit-gallery_topbar-title">新建摄影图库</p> -->
       <!-- 动态标题：根据isUpdate的值切换显示文本 -->
      <p class="edit-gallery_topbar-title" @click="backHome">
        {{ isUpdate ? '编辑摄影图库' : '新建摄影图库' }}
      </p>
      <yk-space>
        <yk-button type="secondary" @click="cancel">取消</yk-button>
        <yk-button @click="submit(1)">发布</yk-button>
      </yk-space>
    </div>
    <yk-space style="width: 100%;">
      <edit-gallery @editors="getEditorData" @cover="coverData" :content="defaultArticle?.Content" :cover="defaultArticle?.cover"></edit-gallery>
      <div class="edit-form">
        <Myforms style="width: 420px;" :classify="1" @get-form-data="getFormData" :form="defaultArticle?.formData ?? {}"></Myforms>
      </div>
    </yk-space>
  </div>
</template>

<script setup lang="ts" name="EditGalleryView">
import { ref } from 'vue';
import editGallery from '../components/gallery/editGallery.vue';
import Myforms from '../components/forms/Myforms.vue';
import HeadBar from '../components/bar/HeadBar.vue';
import { useArticle } from '../hooks/article';
import { useRoute } from 'vue-router';
import { useRouter } from 'vue-router';

const route = useRoute()
const router = useRouter();

const {
  getFormData,
  getEditorData,
  submit,
  coverData,
  id,
  defaultArticle
} = useArticle();

let isUpdate = ref<boolean>(false);

if (route.query.id) {
  id.value = Number(route.query.id)
  isUpdate.value = true;
}


//取消发布
const cancel = () => {
  router.go(-1)
}

//返回总览或者文章列表
const backHome = () => {
  if (id.value) {
    router.push('/gallery')
  }
  else {
    router.push('/')
  }
  
}

</script>

<style lang="less" scoped>
.edit-gallery {
  padding: @space-xl 80px;

  &_topbar {
    border-radius: @radius-m;
    background: @bg-color-l;
    padding: @space-l @space-xl;
    margin-bottom: @space-l;
    display: flex;
    justify-content: space-between;
    align-items: center;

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
    display: flex;
    padding: 24px;
    justify-content: center;
  }
}
</style>
<template>
  <HeadBar></HeadBar>
  <div class="edit-gallery">
    <div class="edit-gallery_topbar">
      <p class="edit-gallery_topbar-title">新建摄影图库</p>
      <yk-space>
        <yk-button type="secondary">取消</yk-button>
        <yk-button>发布</yk-button>
      </yk-space>
    </div>
    <yk-space style="width: 100%;">
      <edit-gallery></edit-gallery>
      <div class="edit-form">
        <Myforms style="width: 420px;" :classify="1"></Myforms>
      </div>
    </yk-space>
  </div>
</template>

<script setup lang="ts" name="EditGalleryView">
import editGallery from '../components/gallery/editGallery.vue';
import Myforms from '../components/forms/Myforms.vue';
import HeadBar from '../components/bar/HeadBar.vue';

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
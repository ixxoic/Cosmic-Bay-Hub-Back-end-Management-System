<template>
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
      <div class="edit-form"></div>
    </yk-space>
  </div>
</template>

<script setup lang="ts" name="EditGalleryView">
import editGallery from '../components/gallery/editGallery.vue';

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
    height: 400px;
    width: 440px;
    flex: none;
  }
}
</style>
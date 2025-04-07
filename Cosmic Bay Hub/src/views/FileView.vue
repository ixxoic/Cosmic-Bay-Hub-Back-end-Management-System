<template>
  <HeadBar></HeadBar>
  <yk-space dir="vertical" size="l" class="file-view">
    <TopTitle :is-search="false" name="本地文件" style="margin-bottom: 8px;">
      <template #custom>
        <yk-space align="center">
          <yk-text type="third">图片、视频、音频大小不超过20M</yk-text>
          <yk-button>上传</yk-button>
        </yk-space>
      </template>
    </TopTitle>
    <subset :classify="2"></subset>
    <files :page-size="10" :subset-id="-1"></files>
  </yk-space>
</template>

<script setup lang="ts" name="FileView">
import TopTitle from '../components/bar/TopTitle.vue';
import subset from '../components/subset/subset.vue';
import files from '../components/files/files.vue';
import HeadBar from '../components/bar/HeadBar.vue';
</script>

<style lang="less" scoped>
  .file-view {
    width: 100%;
    padding-right: 24px;
  }
</style>
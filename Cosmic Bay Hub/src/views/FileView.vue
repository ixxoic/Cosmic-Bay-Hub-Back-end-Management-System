<template>
  <HeadBar></HeadBar>
  <yk-space dir="vertical" size="l" class="file-view">
    <TopTitle :is-search="false" name="本地文件" style="margin-bottom: 8px;">
      <template #custom>
        <yk-space align="center">
          <yk-text type="third">图片、视频、音频大小不超过20M</yk-text>
          <yk-upload :upload-url="uploadUrl" @handleSuccess="handleSuccess"></yk-upload>
        </yk-space>
      </template>
    </TopTitle>
    <subset :classify="2" @now-subset="nowSelect"></subset>
    <files :page-size="10" :subset-id="nowSubset" ></files>
  </yk-space>
</template>

<script setup lang="ts" name="FileView">
import { ref } from 'vue';
import TopTitle from '../components/bar/TopTitle.vue';
import subset from '../components/subset/subset.vue';
import files from '../components/files/files.vue';
import HeadBar from '../components/bar/HeadBar.vue';
import { baseUrl } from '../utils/env';
import { useCode } from '../hooks/code';
import { useRouter } from 'vue-router';


const router = useRouter()
const {tackleCode} = useCode()

const uploadUrl = `${baseUrl}/upload`
//文件成功上传的回调
const handleSuccess = (res: any) => {
  if (tackleCode(res.code)) {
    //刷新当前页面
    router.go(0)
  }
}

const nowSubset = ref<number | string>(-1)

const nowSelect = (e: { id: number | string; type: string }) => {
  if (e.type == "all") {
    nowSubset.value = -1;
  } else if (e.type == "subset" || e.type == "exclude") {
    nowSubset.value = e.id;
  }
}

</script>

<style lang="less" scoped>
  .file-view {
    width: 100%;
    padding-right: 24px;
  }
</style>
<style lang="less">
  .file-view {
    .yk-upload {
      width: auto !important;
    }
    .yk-upload__file-button {
      margin-right: 0;
    }
  }
</style>
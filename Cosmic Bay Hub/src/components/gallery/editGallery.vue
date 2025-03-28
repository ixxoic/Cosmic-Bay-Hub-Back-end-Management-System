<template>
  <div class="edit-gallery">
    <yk-upload :upload-url="uploadUrl" :draggable="true"></yk-upload>
    <div class="waterfall">
      <div class="waterfall_item" v-for="item in photos">
        <img :src="'./src/assets/images/' + item.url">
        <IconStarFill class="waterfall_item-cover" v-show="item.id == coverIndex"/>
        <yk-space size="ss">
          <p class="waterfall_item-tool" v-show="item.id != coverIndex" @click="changeCover(item.id)">设为封面</p>
          <IconDeleteOutline class="waterfall_item-delete" @click="deletePhoto(item.id)"/>
        </yk-space>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts" name="editGallery">
import { ref,onMounted,getCurrentInstance } from 'vue';
import { mkphotos } from '../../mock/data';

const proxy: any = getCurrentInstance()?.proxy

//获取图片
const photos = ref()
const getPhotos = () => {
  photos.value = mkphotos.data
}

const uploadUrl = ''

//封面
const coverIndex = ref<number>(0)
//设置封面
const changeCover = (e: number) => {
  coverIndex.value = e;
}

//删除图片
const deletePhoto = (e: number) => {
  photos.value = photos.value.filter((obj: any) => {
    return obj.id !== e
  })
  //删除图片之后重新设置封面
  if (coverIndex.value == e && photos.value.length > 0) {
    coverIndex.value = photos.value[0].id
  } else if (coverIndex.value == e && photos.value.length <= 0) {
    coverIndex.value = -1
  }
  proxy.$message({type: 'primary', message: '删除完成'})
}

onMounted(() => {
  getPhotos();
})

</script>

<style lang="less" scoped>
.edit-gallery {
  background: @bg-color-l;
  border-radius: @radius-m;
  padding: @space-xl;
  width: 100%;
}

.waterfall {
  width: 100%;
  column-count: 4;
  column-gap: @space-xl;
  padding-top: 32px;

  &_item {
    margin-bottom: @space-xl;
    border-radius: @radius-m;
    overflow: hidden;
    line-height: 0%;

    img {
      width: 100%;
    }

    .yk-space {
      position: absolute;
      top: @space-l;
      right: @space-l;
    }

    &-cover {
      position: absolute;
      left: @space-l;
      top: @space-l;
      width: 20px;
      height: 20px;
      color: @wcolor;
    }

    &-tool {
      line-height: 20px;
      padding: 0 @space-m;
      border-radius: @radius-m;
      background: rgba(255, 255, 255, 0.72);
      color: @pcolor;
      cursor: pointer;
      transition: all 0.2s;
      opacity: 0;

      &:hover {
        background: rgba(255, 255, 255, 0.8);
        backdrop-filter: blur(2px);
      }
    }

    &-delete {
      width: 20px;
      height: 20px;
      padding: 4px;
      border-radius: @radius-m;
      background: rgba(255, 255, 255, 0.56);
      color: @gray;
      cursor: pointer;
      transition: all 0.2s;
      opacity: 0;

      &:hover {
        color: @ecolor;
        background: rgba(255, 255, 255, 0.8);
        backdrop-filter: blur(2px);
      }
    }

    &:hover {
      .waterfall_item-tool {
        opacity: 1;
      }
      .waterfall_item-delete {
        opacity: 1;
      }
    }
  }
}
</style>
<template>
  <div class="edit-gallery">
    <yk-upload :upload-url="uploadUrl" :draggable="true" @handleSuccess="handleSuccess"></yk-upload>
    <div class="waterfall">
      <div class="waterfall_item" v-for="item in fileList">
        <img :src="baseImgPath+'/'+item.url">
        <IconStarFill class="waterfall_item-cover" v-show="item.id == coverIndex"/>
        <yk-space size="ss">
          <p class="waterfall_item-tool" v-show="item.id != coverIndex" @click="changeCover(item)">设为封面</p>
          <IconDeleteOutline class="waterfall_item-delete" @click="deletePhoto(item)"/>
        </yk-space>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts" name="editGallery">
import { ref,onMounted } from 'vue';
// import { mkphotos } from '../../mock/data';
import { baseUrl,baseImgPath } from '../../utils/env';
import { useCode } from '../../hooks/code';
import type { FileData } from '../../utils/interface';
import { useFile } from '../../hooks/file';

const {tackleCode} = useCode()

const emits = defineEmits(["cover","editors"])

//获取图片

const uploadUrl = `${baseUrl}/upload`
//上传好的图片列表
const fileList = ref<{ url: string; id:number}[]>([])

//封面
const coverIndex = ref<number>(-1)
//切换封面
const changeCover = (e: { id: number; url: string}) => {
  coverIndex.value = e.id;
  emits("cover",e.url)
}

//删除图片
const {deleteFile} = useFile()
const deletePhoto = (e: { id: number; url: string}) => {
  fileList.value = fileList.value.filter((obj: any) => {
    return obj.id !== e.id
  })

  emits("editors", fileList.value)
  //删除图片之后重新设置封面
  if (coverIndex.value == e.id && fileList.value.length > 0) {
    coverIndex.value = fileList.value[0].id
    emits("cover",fileList.value[0].id)
  } else if (coverIndex.value == e.id && fileList.value.length <= 0) {
    coverIndex.value = -1
    emits("cover",'')
  }
  //上面是静态删除
  //现在是动态删除
  deleteFile(e)
}

//图片成功上传的回调
const handleSuccess = (res: { code: number; data:FileData}) => {
  if (tackleCode(res.code)) {
    //注意这里是单张图片的返回数据
    let photo = {
      id: res.data.id,
      url: res.data.url
    }
    fileList.value.push(photo)
    emits("editors", fileList.value)    //???
    //如果当前没有封面，我们要迅速的把这一张定为封面
    if (coverIndex.value == -1) {
      coverIndex.value = res.data.id
      //设置了封面之后，要将这张图片的url赋值给cover字段，这个过程交给父组件去做，父组件导入了hooks的article
      emits("cover", res.data.url)
    }
  }
}

onMounted(() => {
  // getPhotos();
})

</script>

<style lang="less" scoped>
.edit-gallery {
  background: @bg-color-l;
  border-radius: @radius-m;
  padding: @space-xl;
  width: 100%;
  min-height: 670px;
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
<style lang="less">
  .edit-gallery {
    .yk-upload__file-list {
      display: none;    //图片上传进度条不展示
    }
  }
</style>
<template>
  <div class="diary-editor">
    <div class="diary-editor_header">
      <div class="diary-editor_top">
        <input type="text" class="diary-editor_title" placeholder="请输入标题" v-model="diaryForm.title">
        <div class="diary-editor_top-icons">
          <yk-popover placement="bottomRight" title="选择天气">
            <template #content>
              <yk-space wrap :size="[32,20]" style="padding: 16px 0 16px 14px;">
                <div class="diary-editor_weather" v-for="item in weathers" 
                  :class="{selected: diaryForm.weather_id == item.id}" @click="selectWeather(item.id)">
                  <img :src="'./src/assets/' + item.icon">
                </div>
              </yk-space>
            </template>
            <img :src="'./src/assets/' + weathers[diaryForm.weather_id].icon">
          </yk-popover>
          <yk-popover placement="bottomRight" title="选择心情" style="margin-left: 22px;">
            <template #content>
              <yk-space wrap :size="[32,20]" style="padding: 16px 0 16px 14px;">
                <div class="diary-editor_mood" v-for="item in moods" 
                  :class="{selected: diaryForm.mood == item.id}" @click="selectMood(item.id)">
                  <img :src="'./src/assets/' + item.icon">
                </div>
              </yk-space>
            </template>
            <img :src="'./src/assets/' + moods[diaryForm.mood].icon">
          </yk-popover>
        </div>
      </div>
      <yk-text-area v-model="diaryForm.content" :max-length="1600" placeholder="请输入..."
        :auto-size="{minRows: 30, maxRows: 30}"></yk-text-area>
      <div class="diary-editor_picture">
        <yk-upload :upload-url="uploadUrl" :file-list="fileList" accept="image/*" @handleSuccess="handleSuccess" @handleDelete="deletePhoto"></yk-upload>
      </div>
    </div>
    <div class="diary-editor_foot">
      <yk-space size="s">
        <yk-button type="secondary" @click="cancel">取消</yk-button>
        <yk-button @click="newDiary">新建日记</yk-button>
      </yk-space>
    </div>
  </div>
</template>

<script setup lang="ts" name="diaryEditor">
import { getCurrentInstance, ref } from 'vue';
import { weathers } from '../../utils/weather';
import { moods } from '../../utils/moods';
import type { DiaryData } from '../../utils/interface';
import { baseUrl } from '../../utils/env';
import { useFile } from '../../hooks/file';
import type { FileData } from '../../utils/interface';
import { useCode } from '../../hooks/code';
import { useUserStore } from '../../store/userStore';
import { createDiaryApi } from '../../api';


const userStore = useUserStore()
const { tackleCode } = useCode();

const proxy: any = getCurrentInstance()?.proxy

const emits = defineEmits(["diaryData"])

const diaryForm = ref<DiaryData>({ weather_id: 0, mood: 0 })

//图片上传的后端地址
const uploadUrl = `${baseUrl}/upload`
//上传好的图片列表
const fileList = ref<{ url: string; id:number}[]>([])

//选择天气
const selectWeather = (id: number) => {
  diaryForm.value.weather_id = id;
}

//选择表情
const selectMood = (id: number) => {
  diaryForm.value.mood = id;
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
  }
}

//附件图片的删除
const {deleteFile} = useFile()

const deletePhoto = (e: any) => {
  // e[0]是文件删除成功回调传回来的第一个参数，表示删除的是第几个文件？
  let dFile = fileList.value[e[0]]
  //后端的删除
  deleteFile(dFile)
  //前端删除
  fileList.value.splice(e[0], 1)
}

//新建日记
const newDiary = () => {
  if (fileList.value.length > 0) {
    diaryForm.value.picture = fileList.value.map((obj: any) => JSON.stringify(obj)).join(" ")
  }
  diaryForm.value.moment = new Date();
  let data = {
    token: userStore.token,
    value: diaryForm.value
  }
  createDiaryApi(data).then((res: any) => {
    if (tackleCode(res.code)) {
      //把新建的日记传给父组件
      let data = diaryForm.value  //现在的日记数据是不包含id的，因为id是在我们插入数据库时生成的
      data.id = res.id        //所以要从数据库返回的结果中取得id
      emits("diaryData", data)
      //把内容清空
      diaryForm.value = { weather_id: 0, mood: 0 }
      fileList.value = []
      proxy.$message({type: 'primary', message: '发布成功'})
    }
  })
}

//取消发布
const cancel = () => {
  //把内容清空
  diaryForm.value = { weather_id: 0, mood: 0 }
  fileList.value = []
  proxy.$message({type: 'primary', message: '取消成功'})
}
</script>

<style lang="less" scoped>
  .diary-editor {
    background: @bg-color-l;
    border-radius: @radius-m;
    width: 100%;

    &_header {
      padding: @space-xl;
    }

    &_top {
      display: flex;
      justify-content: space-between;
      align-items: center;

      &-icons {
        display: flex;
      }
    }

    &_title {
      font-size: @size-xl;
      font-weight: bold;
      color: @font-color-l;
      padding-bottom: @space-m;
    }

    &_picture {
      padding-top: @space-xl;
    }

    .selected {
      &::before {
        position: absolute;
        bottom: -6px;
        left: 9px;
        content: "";
        display: block;
        width: 6px;
        height: 6px;
        border-radius: 4px;
        background: @ecolor-5;
      }
    }

    input {
      border: none;
      background: transparent;
      outline: none;

      &::placeholder {
        color: @gray-4;
      }
    }

    &_foot {
      display: flex;
      justify-content: end;
      padding: @space-m;
      border-top: 1px solid @line-color-s;
    }
  }
</style>
<style lang="less">
.diary-editor {
  
  .yk-text-area {
    background-color: transparent;
    border: none;
    border-radius: 0;
    padding: 0px;
  }

  .yk-text-area__inner {
    font-size: @size-m;
    line-height: 1.5;

    &::placeholder {
      color: @gray-5;
    }
  }
}
</style>
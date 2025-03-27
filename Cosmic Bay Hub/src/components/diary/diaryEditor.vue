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
                  :class="{selected: diaryForm.weatherId == item.id}" @click="selectWeather(item.id)">
                  <img :src="'./src/assets/' + item.icon">
                </div>
              </yk-space>
            </template>
            <img :src="'./src/assets/' + weathers[diaryForm.weatherId].icon">
          </yk-popover>
          <yk-popover placement="bottomRight" title="选择心情" style="margin-left: 22px;">
            <template #content>
              <yk-space wrap :size="[32,20]" style="padding: 16px 0 16px 14px;">
                <div class="diary-editor_mood" v-for="item in moods" 
                  :class="{selected: diaryForm.moodId == item.id}" @click="selectMood(item.id)">
                  <img :src="'./src/assets/' + item.icon">
                </div>
              </yk-space>
            </template>
            <img :src="'./src/assets/' + moods[diaryForm.moodId].icon">
          </yk-popover>
        </div>
      </div>
      <yk-text-area v-model="diaryForm.content" :max-length="1600" placeholder="请输入..."
        :auto-size="{minRows: 30, maxRows: 30}"></yk-text-area>
      <div class="diary-editor_picture">
        <yk-upload :upload-url="uploadUrl" :file-list="diaryForm.picture" accept="image/*"></yk-upload>
      </div>
    </div>
    <div class="diary-editor_foot">
      <yk-space size="s">
        <yk-button type="secondary">取消</yk-button>
        <yk-button>新建日记</yk-button>
      </yk-space>
    </div>
  </div>
</template>

<script setup lang="ts" name="diaryEditor">
import { ref } from 'vue';
import { weathers } from '../../utils/weather';
import { moods } from '../../utils/weather';

type DiaryForm = {
  title?: string
  weatherId: number
  moodId: number
  content?: string
  picture?: string[] 
}

const diaryForm = ref<DiaryForm>({ weatherId: 0, moodId: 0 })

//图片上传的后端地址
const uploadUrl = 'https://www.huohuo90.com:3005/upload'

//选择天气
const selectWeather = (id: number) => {
  diaryForm.value.weatherId = id;
}

//选择表情
const selectMood = (id: number) => {
  diaryForm.value.moodId = id;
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
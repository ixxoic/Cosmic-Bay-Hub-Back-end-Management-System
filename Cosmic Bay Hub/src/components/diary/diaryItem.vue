<template>
  <div class="diary-item">
    <yk-space dir="vertical">
      <div class="diary-item_toptitle">
        <yk-space dir="vertical" :size="4">
          <p class="diary-item_title">
            {{ props.data?.title }}
            <img :src="'./src/assets/' + weathers[props.data?.weather_id!].icon" alt="">
            <img :src="'./src/assets/' + moods[props.data?.mood!].icon" alt="">
          </p>
          <yk-text type="third">{{ momentl(props.data?.moment!) }}</yk-text>
        </yk-space>
        <yk-popconfirm trigger="click" placement="topRight" title="确定删除" content="删除将不可恢复"
          @confirm="deleteDiary()">
          <IconDeleteOutline class="diary-item_delete"/>
        </yk-popconfirm>
      </div>
      <yk-text>{{ props.data?.content }}</yk-text>
      <div class="images">
        <yk-image-preview-group :src-list="pictures" width="80" height="80" fit="cover"></yk-image-preview-group>
      </div>
    </yk-space>
  </div>
</template>

<script setup lang="ts" name="diaryItem">
import { computed } from 'vue';
import type { DiaryData } from '../../utils/interface';
import { momentl } from '../../utils/moment';
import { weathers } from '../../utils/weather';
import { moods } from '../../utils/moods';

//接收父组件传来的props
type diaryItemProps = {
  data?: DiaryData
}

const props = withDefaults(defineProps<diaryItemProps>(), {
})

const emits = defineEmits(["delete"]);

//拼接图片地址
const pictures = computed(() => {
  if (props.data?.picture) {
    //深拷贝
    let arr = JSON.parse(JSON.stringify(props.data.picture))
    for (let i = 0; i < arr.length; i++){
      arr[i] = './src/assets/images/' + arr[i]
    }
    return arr
  }
  return undefined
})


//删除日记
const deleteDiary = () => {
  emits("delete", props.data?.id);
}

</script>

<style lang="less" scoped>
  .diary-item {
    border-radius: @radius-m;
    padding: @space-xl;
    background: @bg-color-l;
    width: 100%;

    &_toptitle {
      display: flex;
      justify-content: space-between;
      width: 100%;
    }

    &_title {
      display: flex;
      align-items: center;
      font-size: 20px;
      font-weight: 600;

      img {
        margin-left: @space-s;
      }
    }

    &_delete { 
      width: 20px;
      height: 20px;
      padding: 2px;
      color: @font-color-s;
      transition: color @animatb;
      display: none;

      &:hover {
        color: @font-color-l;
      }
    }

    &:hover {
      .diary-item_delete {
        display: block;
      }
    }

  }
</style>
<style leng="less">
  .images {

    .yk-space {
      gap: 8px;
    }
  }
</style>
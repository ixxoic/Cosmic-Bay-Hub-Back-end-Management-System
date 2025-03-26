<template>
  <div class="gallery-item">
    <yk-space size="s" dir="vertical">
      <div class="gallery-item_image">
        <div class="gallery-item_cover">
          <yk-image :src="cover" width="238" height="160" :is-lazy="true" :preview="false" fit="cover"/>
        </div>
        <yk-space :size="2">
          <div class="gallery-item_image-left img-div">
            <yk-image :src="'./src/assets/images/' + props.data?.content![0]" width="78" height="78" :is-lazy="true" 
            :preview="false" fit="cover" v-if="props.data?.content![0]"/>
          </div>
          <div class="gallery-item_image-center img-div">
            <yk-image :src="'./src/assets/images/' + props.data?.content![1]" width="78" height="78" :is-lazy="true" 
            :preview="false" fit="cover" v-if="props.data?.content![1]"/>
          </div>
          <div class="gallery-item_image-right img-div">
            <yk-image :src="'./src/assets/images/' + props.data?.content![2]" width="78" height="78" :is-lazy="true" 
            :preview="false" fit="cover" v-if="props.data?.content![2]"/>
          </div>
        </yk-space>
        <yk-space class="gallery-item_control" :size="4">
          <IconFillOutline/>
          <yk-popconfirm trigger="click" placement="topRight" title="确定删除" content="删除将不可恢复"
            @confirm="deletegallery()">
            <IconDeleteOutline/>
          </yk-popconfirm>
        </yk-space>
      </div>
      <div style="width: 100%;">
        <p class="gallery-item_title">{{ props.data?.title }}</p>
        <div class="gallery-item_datas">
          <yk-space size="xl">
            <yk-space>
              <yk-text type="third"><IconEyeOutline/>{{ props.data?.views }}</yk-text>
              <yk-text type="third"><IconLikeOutline/>{{ props.data?.praise }}</yk-text>
            </yk-space>
          </yk-space>
          <yk-text type="third">{{ moment(props.data?.moment!) }}</yk-text>
        </div>
      </div>
    </yk-space>
  </div>
</template>

<script setup lang="ts" name="galleryItem">
import { computed } from 'vue';
import type { ArticleData } from '../../utils/interface';
import { moment } from '../../utils/moment';

//接收父组件传来的props
type galleryItemProps = {
  data?: ArticleData
}

const props = withDefaults(defineProps<galleryItemProps>(), {
})

const emits = defineEmits(["delete", "state"]);

//拼接封面地址
const cover = computed(() => {
  return './src/assets/images/' + props.data?.cover
})

//删除文章
const deletegallery = () => {
  emits("delete", props.data?.id);
}

</script>

<style lang="less" scoped>
  .gallery-item {
    border-radius: @radius-m;
    background: @bg-color-l;
    width: 238px;

    &_cover {
      position: relative;
      border-radius: @radius-m @radius-m 0 0;
      overflow: hidden;
      flex: none;
      padding-bottom: 2px;
    }

    &_image-left {
      border-radius: 0 0 0 @radius-m;
      overflow: hidden;
    }

    &_image-right {
      border-radius: 0 0 @radius-m 0;
      overflow: hidden;
    }

    .img-div {
      width: 78px;
      height: 78px;
      background: @gray-2;
    }

    &_unpublish {
      position: absolute;
      bottom: 0;
      width: 100%;
      text-align: center;
      background: rgba(255, 192, 203,0.7);
      line-height: 36px;
      color: @white;
      font-weight: 600;
    }

    &_title {
      font-size: 18px;
      font-weight: 600;
      padding: @space-s 0;
      overflow: hidden;
      display: -webkit-box;
      line-clamp: 2;  //提高兼容性
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      text-overflow: ellipsis;
    }

    &_datas {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    &_control {
      position: absolute;
      right: @space-l;
      top: @space-l;
      background-color: rgba(255, 255, 255, 0.56);
      border-radius: @radius-m;
      padding: @space-ss;
      opacity: 0;

      .yk-icon {
        width: 24px;
        height: 24px;
        padding: 5px;
        color: @gray;
        cursor: pointer;

        &:hover {
          color: @ecolor-6;
        }
      }

      &:hover {
        background-color: rgba(255, 255, 255, 0.64);
        backdrop-filter: blur(2px);
      }
    }

    &:hover {
      .gallery-item_control {
        opacity: 1;
      }
    }
  }
</style>

<style lang="less">
  .gallery-item {
    .yk-image__img {
      border-radius: 0;
    }
  }
</style>
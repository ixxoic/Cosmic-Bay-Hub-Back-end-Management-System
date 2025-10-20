<template>
  <div class="article-item">
    <yk-space size="xl">
      <div class="article-item_cover">
        <yk-image :src="cover" width="160" height="120" :is-lazy="true" :preview="false" fit="cover"/>
        <p class="article-item_unpublish" v-if="props.data?.state === 0">未发布</p>
      </div>
      <div style="width: 100%;">
        <p class="article-item_title" v-html="title"></p>
        <p class="article-item_introduce" v-html="introduce"></p>
        <div class="article-item_datas">
          <yk-space size="xl">
            <yk-text type="secondary">
              {{ subsetStore.subsetName(props.data?.subset_id) }}
              <yk-text type="secondary" v-if="props.data!.label">
                /
                <span v-for="item in props.data?.label" style="padding-right: 4px;">{{ item }}</span>
              </yk-text>
            </yk-text>
            <yk-text type="third">{{ moment(props.data?.moment!) }}</yk-text>
            <yk-space>
              <yk-text type="third"><IconEyeOutline/>{{ props.data?.views }}</yk-text>
              <yk-text type="third"><IconLikeOutline/>{{ props.data?.praise }}</yk-text>
              <yk-text type="third"><IconCommentOutline/>{{ props.data?.comment }}</yk-text>
            </yk-space>
          </yk-space>
          <yk-space class="article-item_control" size="xl">
            <yk-tooltip placement="top" title="撤回" v-if="props.data?.state === 1">
              <IconRevokeOutline @click="updateState(0)"/>
            </yk-tooltip>
            <yk-tooltip placement="top" title="发布" v-if="props.data?.state === 0">
              <IconSendOutline @click="updateState(1)"/>
            </yk-tooltip>
            <yk-tooltip placement="top" title="编辑">
              <IconFillOutline @click="updateArticle"/>
            </yk-tooltip>
            <yk-popconfirm trigger="click" placement="topRight" title="确定删除" content="删除将不可恢复"
              @confirm="deleteArticle()">
              <IconDeleteOutline/>
            </yk-popconfirm>
          </yk-space>
        </div>
      </div>
    </yk-space>
  </div>
</template>

<script setup lang="ts" name="articleItem">
import { computed, ref, watch } from 'vue';
import type { ArticleData } from '../../utils/interface';
import { useSubsetStore } from '../../store/subsetStore';
import { moment } from '../../utils/moment';
import { baseImgPath } from '../../utils/env'
import { useRouter } from 'vue-router';
import { highlightKeywords } from '../../utils/highlight';

const router = useRouter();

//store
const subsetStore = useSubsetStore();

//接收父组件传来的props
type ArticleItemProps = {
  data?: ArticleData;
  searchTerm?: string;
}

const props = withDefaults(defineProps<ArticleItemProps>(), {
})

const emits = defineEmits(["delete", "state"]);

//拼接封面地址
const cover = computed(() => {
  return baseImgPath + '/' + props.data?.cover
})

//删除文章
const deleteArticle = () => {
  emits("delete", props.data?.id);
}

//修改状态，传入的参数就是文章状态
const updateState = (e: number) => {
  emits("state", { id: props.data?.id, state: e });
}

//修改文章
const updateArticle = () => {
  router.push({
    path: "editarticle",
    query: {
      id: props.data!.id
    }
  })
}

//高亮标题和简介
const introduce = ref(props.data?.introduce)
const title = ref(props.data?.title)
const highlight = (key?: string) => {
  if (props.data?.introduce) {
    introduce.value = highlightKeywords(props.data?.introduce, key)
  }
  title.value = highlightKeywords(props.data?.title!, key)
}


watch(
  () => props.searchTerm,
  (e) => {
    highlight(e)
  }
)
</script>

<style lang="less" scoped>
  .article-item {
    border-radius: @radius-m;
    background: @bg-color-l;
    padding: @space-xl;
    width: 100%;

    &_cover {
      position: relative;
      border-radius: @radius-m;
      overflow: hidden;
      width: 160px;
      flex: none;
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
      padding-bottom: @space-s;
    }

    &_introduce {
      font-size: 16px;
      line-height: 1,54;
      height: 48px;
      overflow: hidden;
      display: -webkit-box;
      line-clamp: 2;  //提高兼容性
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      text-overflow: ellipsis;
      color: @font-color-l;
      margin-bottom: @space-m;
      max-width: 720px;
    }

    &_datas {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    &_control {
      .yk-icon {
        width: 20px;
        height: 20px;
        color: @font-color-s;
        cursor: pointer;

        &:hover {
          color: @ecolor-6;
        }
      }
    }
  }
</style>
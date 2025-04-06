<template>
  <yk-space size="m" class="reply">
    <yk-badge is-dot style="margin-top: 10px;" :hidden="content?.isread==1">
      <yk-avatar :img-url="imgUrl" v-if="isComment" @click="changeIsread(props.content!.id)"></yk-avatar>
    </yk-badge>
    <yk-space dir="vertical" size="s" class="reply_main">
      <div class="reply_name">
        <yk-text strong>{{ content?.user_name }}</yk-text>
        <yk-text  type="third" style="font-size: 12px;">{{ momentl(content?.moment!) }}</yk-text>
      </div>
      <yk-space type="secondary">{{ content?.content }}</yk-space>
      <yk-space size="s" align="center" v-if="isComment">
        <yk-tag type="success" v-if="content?.article?.id! > -1"> 
          {{ content?.article?.title }}
        </yk-tag>
        <yk-tag v-else> 
          文章已被删除
        </yk-tag>
        <yk-text type="danger" v-show="content?.complaint! > 0">举报 {{ content?.complaint }}</yk-text>
      </yk-space>
      <IconDeleteOutline class="reply_main_delete" @click.stop="deleteReply(props.content!.id)"/>
    </yk-space>
  </yk-space>
</template>

<script setup lang="ts" name="information">
import { computed } from 'vue';
import type { ReplyProps } from './reply';
import { momentl } from '../../utils/moment';

const props = withDefaults(defineProps<ReplyProps>(), {
  isComment: true,
})

const emits = defineEmits(["delete", "isread"])

//头像路径
const imgUrl = computed(() => {
  return "avatar/" + props.content?.id + ".jpg";
})

//删除评论
const deleteReply = (e: number) => {
  emits('delete',e)
}
//评论已读
const changeIsread = (e: number) => {
  emits('isread', e)
}
</script>

<style lang="less" scoped>
.reply {
  width: 100%;

  &_main {
    border-bottom: 1px solid @line-color-s;
    width: 100%;
    padding-bottom: @space-l;
    flex: 1;
    position: relative;
    &_delete {
      position: absolute;
      right: 0;
      top: 0;
      width: 16px;
      height: 16px;
      cursor: pointer;
      color: @font-color-s;
      display: none;
    }
  }

  &:hover {
    .reply_main_delete {
      display: block;
    }
  }

  &_name {
    display: flex;
    flex-direction: column;
  }
}
</style>
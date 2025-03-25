<template>
  <div class="article-item">yk</div>
</template>

<script setup lang="ts" name="articleItem">
import type { ArticleData } from '../../utils/interface';

//接收父组件传来的props
type ArticleItemProps = {
  data?: ArticleData
}

const props = withDefaults(defineProps<ArticleItemProps>(), {
})

</script>

<style lang="less" scoped>
  .article-item {
    border-radius: @radius-m;
    background: @bg-color-l;
    padding: @space-xl;
    width: 100%;
  }
</style>
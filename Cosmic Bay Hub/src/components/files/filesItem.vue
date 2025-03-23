<template>
  <div class="file-item">
    <div class="file-item_img">
      <yk-image :src="url" width="200" height="200" :is-lazy="true" fit="contain"></yk-image>
      <yk-space class="file-item_tool">
        <yk-space class="file-item_tool_like"><IconHeartOutline/></yk-space>
        <yk-space>
          <IconDeleteOutline class="file-item_tool_delete"/>
          <IconSwitchOutline class="file-item_tool_switch"/>
        </yk-space>
      </yk-space>
      <div class="file-item_img-check">
        <IconTickMinOutline style="color: #fff; font-size: 24px;"/>
      </div>
    </div>
    <yk-space>{{ props.data?.fileName }}.{{ props.data?.format }}</yk-space>
  </div>
</template>

<script setup lang="ts" name="filesItem">
import { computed } from 'vue';
import type{ FileData } from '../../utils/interface';

type FilesItemProps = {
  data?: FileData
}

const props = withDefaults(defineProps<FilesItemProps>(), {
})

const url = computed(() => {
  return "src/assets/images/"+props.data?.url
})
</script>

<style lang="less" scoped>
  .file-item {
    &_img {
      position: relative;
      // background: @pcolor-1;

      &-check {
        width: 26px;
        height: 26px;
        border-radius: @radius-s;
        background: @gray-4;
        position: absolute;
        left: @space-s;
        top: @space-s;
        cursor: pointer;
        border: 1px solid rgba(255, 255, 255, 0.56);
      }
    }

    &_tool {
        position: absolute;
        right: @space-s;
        bottom: @space-s;

        .yk-icon {
          width: 32px;
          height: 32px;
          padding: 8px;
          background: rgba(255, 255, 255, 0.56);
          border-radius: @radius-m;
          transform: all @animatb;
          cursor: pointer;
        }

        &_like:hover {
          color: @ecolor;
        }

        &_delete:hover {
          color: @pcolor;
          background: rgba(255, 255, 255, 0.72);
          backdrop-filter: blur(2px);
        }

        &_switch:hover {
          color: @pcolor;
          background: rgba(255, 255, 255, 0.72);
          backdrop-filter: blur(2px);
        }
      }
  }
</style>
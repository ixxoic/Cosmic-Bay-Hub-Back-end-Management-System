<template>
  <div class="file-item">
    <yk-text>{{ props.data?.fileName }}.{{ props.data?.format }}</yk-text>
  </div>
</template>

<script setup lang="ts" name="filesItem">
import type{ FileData } from '../../utils/interface';

type FilesItemProps = {
  data?: FileData
}

const props = withDefaults(defineProps<FilesItemProps>(), {
  
})
</script>

<style lang="less" scoped>

</style>
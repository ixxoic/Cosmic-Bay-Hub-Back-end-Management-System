<template>
  <yk-table>
    <yk-table-column property="email" label="标签名称"></yk-table-column>
    <yk-table-column property="moment" label="创建时间"></yk-table-column>
    <yk-table-column property="manage" label="操作" align="right"></yk-table-column>
    <template #tbody>
      <tr v-for="(item, index) in labelData" :key="index" class="yk-table__row">
        <td class="yk-table__cell">
          {{ item.label_name }}
        </td>
        <td class="yk-table__cell">
          {{ moment(item.moment!) }}
        </td>
        <td class="yk-table__cell text-right">
          <yk-text type="primary" style="cursor: pointer" @click="deletelabel(item.id)">删除</yk-text>
        </td>
      </tr>
    </template>
  </yk-table>
</template>

<script setup lang="ts" name="labelManage">
import { ref, watch, getCurrentInstance } from 'vue';
import type { LabelData } from '../../utils/interface';
import { useUserStore } from '../../store/userStore';
import { useCode } from '../../hooks/code';
import { deleteLabelApi } from '../../api';
import { moment } from '../../utils/moment';

const userStore = useUserStore();
const { tackleCode } = useCode();

//从label.vue中拿到标签列表
type labelProps = {
  label: LabelData[]
}
const props = withDefaults(defineProps<labelProps>(),{})

const labelData = ref<LabelData[]>([])

const proxy: any = getCurrentInstance()?.proxy

//删除标签
const deletelabel = (e: number | string) => {
  let request = {
    token: userStore.token,
    labelId: e
  }
  deleteLabelApi(request).then((res: any) => {
    if (tackleCode(res.code)) {
      //前端数组静态删除
      labelData.value = labelData.value.filter(
        (obj: { id: number | string }) => {
          return obj.id !== e;
        }
      )
      proxy.$message({type: 'primary', message: '删除成功'})
    }
  })
}

watch(
  () => props.label,
  (e) => {
   labelData.value = [...e] 
  },
  {immediate: true}
)

</script>

<style lang="less" scoped>

</style>
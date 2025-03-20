<template>
  <yk-space dir="vertical" size="xl" style="width: 50%;">
    <div class="data-card">
      <div class="data-card_title">
        <p class="data-card_title_name">访问量</p>
        <yk-radio-group v-model="visitRadio" type="button" :solid="true" @change="getVisit">
          <yk-radio value="week">近一周</yk-radio>
          <yk-radio value="month">近一月</yk-radio>
        </yk-radio-group>
      </div>
      <LineChart :data="visitData" chart-height="208px"></LineChart>
    </div>
    <div class="data-card">
      <div class="data-card_title">
        <p class="data-card_title_name">数据监测</p>
        <yk-radio-group v-model="checkRadio" type="button" :solid="true">
          <yk-radio value="week">近一周</yk-radio>
          <yk-radio value="month">近一月</yk-radio>
        </yk-radio-group>
      </div>
      <div class="data-card_watch">
        <PieChart title="设备总数" :data="survey.data.device" chart-height="208px"></PieChart>
        <PieChart title="访问总数" :data="survey.data.website" chart-height="208px"></PieChart>
      </div>
    </div>
  </yk-space>
</template>

<script setup lang="ts" name="datas">
import { ref, onMounted } from 'vue';
import { LineChart,PieChart } from '../echarts/index';
import { visit,survey } from '../../mock/data';

//访问量
const visitData = ref([])

const getVisit = (e: string) => {
  let data = visit.data;
  if (e == "week") {
    data = data.slice(0,7)
  }
  visitData.value = data;
   console.log(visitData.value) 
}

const visitRadio = ref('week')
const checkRadio = ref('week')

onMounted(() => {
  getVisit(visitRadio.value)
})
</script>

<style lang="less" scoped>
  .data-card {
    padding: @space-xl;
    border-radius: @radius-m;
    background: @bg-color-l;
    width: 100%;

    &_title {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-bottom: @space-l;

      &_name {
        font-size: @size-l;
        line-height: 1.4;
        font-weight: 600;
        color: @font-color-l;
      }
    }
  }
</style>
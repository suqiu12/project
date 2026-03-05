<template>
    <div class="box">
        <div class="title">
            <p>数据统计</p>
        </div>
        <div class="charts" ref="charts"></div>
    </div>
</template>

<script setup lang="ts" name="counter">
import * as echarts from 'echarts'
import { onMounted, ref } from 'vue'
//获取节点
let charts = ref()
onMounted(() => {
    //初始化echarts实例
    let myChart = echarts.init(charts.value)
    //配置项
    myChart.setOption({
    title: {
        text: '游客消费统计',
            textStyle: {
                color: 'yellowgreen',
                fontSize: 12
            },
  },
  radar: {
    // shape: 'circle',
    indicator: [
      { name: '消费', max: 6500 },
      { name: '好感', max: 16000 },
      { name: '出行', max: 30000 },
      { name: '美食', max: 38000 },
      { name: '拍照', max: 52000 },
      { name: '购物', max: 25000 }
    ]
  },
  series: [
    {
      name: 'Budget vs spending',
      type: 'radar',
      data: [
        {
          value: [4200, 3000, 20000, 35000, 50000, 18000],
          name: '购物'
        },
        {
          value: [5000, 14000, 28000, 26000, 42000, 21000],
          name: '吃饭'
        }
      ]
    }
  ]
    })
})
</script>

<style scoped lang="scss">
.box {
    color: #29fcff;
    .title {
        margin-left: 20px;
    }
    .charts {
        height: calc(100% - 30px);
    }
}
</style>
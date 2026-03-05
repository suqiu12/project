<template>
    <div class="box">
        <div class="title">
            <p>年龄比列</p>
        </div>
        <div class="charts" ref="charts"></div>
    </div>
</template>

<script setup lang="ts" name="age">
import * as echarts from 'echarts'
import { onMounted, ref } from 'vue'
//获取节点
let charts = ref()
onMounted(() => {
    let myCharts = echarts.init(charts.value)
    //配置项
    myCharts.setOption({
        tooltip: {
    trigger: 'item'
  },
  legend: {
    top: 25,
    right: 20,
    orient: 'vertical',//图例组件方向设置
    textStyle: {
        color: '#29fcff'
    }
  },
  series: [
    {
      name: 'Access From',
      type: 'pie',
      radius: ['40%', '70%'],
      center: ['45%', '55%'],
      avoidLabelOverlap: false,
      itemStyle: {
        borderRadius: 10,
        borderColor: '#fff',
        borderWidth: 2
      },
      label: {
        show: true,
        position: 'inside',
        color: 'white'
      },
      labelLine: {
        show: false
      },
      data: [
        { value: 1048, name: '军事' },
        { value: 735, name: '新闻' },
        { value: 580, name: '直播' },
        { value: 484, name: '娱乐' },
        { value: 300, name: '财经' }
      ]
    }
  ],
  grid: {
      left:0,
      top:0,
      right:0,
      bottom:0
  }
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
        height: 100%;
    }
}
</style>
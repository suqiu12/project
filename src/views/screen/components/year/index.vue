<template>
    <div class="box">
        <div class="title">
            <p>年度游客量对比</p>
        </div>
        <div class="charts" ref="charts"></div>
    </div>
</template>

<script setup lang="ts" name="year">
import * as echarts from 'echarts'
import { onMounted, ref } from 'vue'
//获取节点
let charts = ref()
onMounted(() => {
    //初始化echarts
    let myCharts = echarts.init(charts.value)
    //配置项
    myCharts.setOption({
        //标题
        title: {
            text: '散点图',
            left: 'center',
            textStyle: {
                color: 'white',
                fontSize: 12,
            }
        },
        //x|y轴
        xAxis: {
            type: 'category',
            show: false,
        },
        yAxis: {
            show: false,
        },
        //布局
        grid: {
            left:20,
            top:20,
            right:0,
            bottom:20
        },
        //系列
        series:[
            {
                type:'scatter',
                data:[33,77,46,342,263,773,520,990,1223],
                symbolSize: 10,
                //图文标签
                label:{
                    show:true,
                    position:'top',
                }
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
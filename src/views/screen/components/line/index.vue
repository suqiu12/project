<template>
    <div class="box">
        <div class="title">
            <p>未来7天游客数量趋势图</p>
        </div>
        <div class="charts" ref="charts"></div>
    </div>
</template>

<script setup lang="ts" name="line">
import * as echarts from 'echarts'
import { onMounted, ref } from 'vue'

const charts = ref()
onMounted(() => {
    let myChart = echarts.init(charts.value)
    myChart.setOption({
        xAxis: {
            type: 'category',
            //两侧不留白
            boundaryGap: false,
            //分割线不要
            splitLine: {
                show: false
            },
            data:['周一', '周二', '周三', '周四', '周五', '周六', '周日']
        },
        yAxis: {
            splitLine: {
                show: false
            },
            //轴线设置
            axisLine: {
                show:true,
            },
            //刻度
            axisTick: {
                show:true,
            }
        },
        grid: {
            left:40,
            right:20,
            top:15,
            bottom:20,
            containLabel: true // 关键属性：自动计算边距，避免坐标轴标签被截断
        },
        series:[
            {
                type:'line',
                data:[120, 620, 150, 900, 370, 1240, 750],
                //平滑曲线设置
                smooth:true,
            }
        ]
    })
})
</script>

<style scoped lang="scss">
.box {
    width: 100%;
    height: 100%;
    color: #29fcff;
    display: flex;
    .title {
        margin-left: 20px;
    }
    .charts {
        width: 100%;
        flex:1;
        min-height: 0; // 解决flex子元素高度溢出的经典问题
    }
}
</style>
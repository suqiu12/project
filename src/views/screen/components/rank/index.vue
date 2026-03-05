<template>
    <div class="box">
        <div class="title">
            <p>热门景区排行</p>
        </div>
        <div class="charts" ref="charts"></div>
    </div>
</template>

<script setup lang="ts" name="rank">
import { Bottom, Right } from '@element-plus/icons-vue'
import * as echarts from 'echarts'
import { onMounted, ref } from 'vue'
//获取节点
let charts = ref()
//组件挂载
onMounted(() => {
    //初始化echarts
    let myCharts = echarts.init(charts.value)
    //配置项
    myCharts.setOption({
        //标题
        title: {
            text: '景区排行',
            left: 'center',
            textStyle: {
                color: 'yellowgreen',
                fontSize: 12
            },
            //子标题
            subtext: '各大景区排行',
            subtestStyle: {
                color: 'yellowgreen',
                fontSize: 12
            }
        },
        //x|y轴组件
        xAxis: {
            type: 'category',
        },
        yAxis: {
            
        },
        //布局组件
        grid: {
            left:20,
            bottom: 20,
            right: 20,
        },
        //系列
        series:[
            {
                type:'bar',
                data:[10,20,30,40,50,60,70],
                //柱状图文字标签
                label: {
                    show: true,
                    //文字位置
                    position: 'top',
                    color: 'yellowgreen',
                },
                //是否显示背景颜色
                showBackground: true,
            },
            {
                type: 'line',
                data: [10,20,30,40,50,60,90],
                smooth: true,
            },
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
<template>
    <div class="box">
        <div class="top">
            <p class="title">实时游客统计</p>
            <p class="right">可预约总量<span>99999</span>人</p>
        </div>
        <div class="number">
            <span v-for="(item,index) in people" :key="index">{{ item }}</span>
        </div>
        <!--盒子将来echarts展示图形图标的节点-->
        <div class="charts" ref="charts"></div>
    </div>
</template>

<script setup lang="ts" name="tourist">
import { ref,onMounted } from 'vue'
import * as echarts from 'echarts'
import 'echarts-liquidfill'
let people = ref('215908人')
//获取节点
let charts = ref()
let myCharts = ref()
onMounted(()=>{
    //初始化echarts实例
    let myCharts = echarts.init(charts.value)
    //配置项
    myCharts.setOption({
        //标题组件
        title: {
            text: '水球图',
            left: 'center',
            textStyle: {
                color: '#29fcff',
                fontSize: 12,
            },
        },
        //x|y轴组件
        xAxis: {},
        yAxis: {},
        //图例组件
        series: [
            {
            type: 'liquidFill',//系列
            data: [0.6,0.4,0.2],//展示数据
            waveAnimation: true,//波浪动画
            radius: '80%',//水球大小
            // 波浪动画配置
            animationDuration: 2000,
            animationDurationUpdate: 1000,
            amplitude: 8, // 波浪振幅，数值越小波浪越平缓
            waveLength: '80%', // 波浪波长，数值越大波浪越宽
            // 关闭水球默认外边框，示例无白色边框
            outline: {
                show: false
            },
            // 水球内部背景，和大屏深色背景融合
            backgroundStyle: {
                color: 'rgba(0, 30, 80, 0.6)',
                borderWidth: 0
            },
            // 波浪渐变样式，匹配示例的青绿色渐变
            itemStyle: {
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                    { offset: 0, color: 'rgba(41, 252, 255, 0.8)' },
                    { offset: 1, color: 'rgba(0, 180, 200, 0.6)' }
                ]),
                opacity: 0.8
            },
            // 水球中间的文字，匹配示例的居中白色文字
            label: {
                show: true,
                formatter: '预约量', // 可自定义为你的动态数据
                fontSize: 32,
                fontWeight: 'bold',
                color: '#fff',
                textBorderColor: 'transparent'
            }
        }],
        //布局组件
        grid: {
            left: 0,
            right: 0,
            top: 0,
            bottom: 0
        },
        //提示框组件
        tooltip: {
            show: true
        }
    })
})
</script>

<style scoped lang="scss">
.box {
    color: #29fcff;
    .top {
        display: flex;
        justify-content: space-between; /* 核心：左右两端对齐 */
        .title {
            margin-left: 20px;
        }
        .right {
            margin-top: 15px;
        }
    }
    .number {
        display: flex;
        margin-top: 20px;
        span {
            flex:1;
            height:40px;
            text-align: center;
            line-height: 40px;
        }
    }
    .charts {
        width: 100%;
        height: calc(100% - 100px); // 减去top和number的高度，自适应剩余空间
        margin-top: 20px;
    }
}
</style>
<template>
    <div class="box">
        <div class="title">
            <p>男女比列</p>
        </div>
        <div class="sex">
            <div class="man">
                <img src="../../image/man.png" alt="">
            </div>
            <div class="women">
                <img src="../../image/women.png" alt="">
            </div>
        </div>
        <div class="rate">
            <p>男生58%</p>
            <p>女生42%</p>
        </div>
        <div class="charts" ref="charts"></div>
    </div>
</template>

<script setup lang="ts" name="sex">
import { Bottom, Right } from '@element-plus/icons-vue'
import * as echarts from 'echarts'
import { onMounted, ref } from 'vue'
//获取节点
let charts = ref()
onMounted(() => {
    let myCharts = echarts.init(charts.value)
    myCharts.setOption({
        xAxis: {
            show: false,
            min: 0,
            max: 100
        },
        yAxis: {
            show: false,
            type: 'category',
        },
        series:[
            {
                type: 'bar',
                data: [58],
                barWidth: 16,
                z: 100,
                itemStyle: {
                    borderRadius: 20,
                }
            },
            {
                type: 'bar',
                data: [100],
                barWidth: 16,
                //调整女生柱条位置
                barGap: '-100%',
                itemStyle: {
                    borderRadius: 20,
                }
            }
        ],
        grid: {
            left: 0,
            right: 0,
            top: 0,
            bottom: 0,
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
    .sex {
        display: flex;
        justify-content: center;
        .man {
            margin: 20px 20px;
        }
        .women {
            margin: 20px 20px;
        }
    }
    .rate {
        display: flex;
        justify-content: space-between;
    }
    .charts {
        height: 100px;
    }
}
</style>
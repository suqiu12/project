<template>
    <div class="box" ref="map">
        
    </div>
</template>

<script setup lang="ts" name="map">
import { ref, onMounted, onUnmounted } from 'vue';
import * as echarts from 'echarts';
//引入中国地图json数据
import chinaJson from './china.json';
//引入节点
let map = ref();
//注册中国地图
echarts.registerMap('china', chinaJson as any);
onMounted(() => {
    let myChart = echarts.init(map.value);
    //设置配置项
    myChart.setOption({
        //设置地图
        geo: {
            map: 'china',
            roam: true,//鼠标缩放效果
            //地图上的文字设置
            label: {
                show: true,//显示文字
                color: '#fff',//文字颜色
            },
            //地图区域的样式
            itemStyle: {
                areaColor: '#1752A1',//地图区域的颜色
                borderColor: '#fff',//地图边界的颜色
                borderWidth: 1,//地图边界的宽度
                opacity:0.5,//地图区域的透明度
            },
            //地图高亮效果
            emphasis: {
                itemStyle: {
                    color: '#fff',
                },
                label: {
                    fontSize: 30,
                }
            },
            rippleEffect: {
            //涟漪特效
            period: 4, //动画时间，值越小速度越快
            brushType: 'stroke', //波纹绘制方式 stroke, fill
            scale: 4, //波纹圆环最大限制，值越大波纹越大
            },
        },
        //设置系列
        series: [{
            type: 'lines',//航线系列
            effect: {
                show: true,
                period: 4, //箭头指向速度，值越小速度越快
                trailLength: 0.02, //特效尾迹长度[0,1]值越大，尾迹越长重
                symbol: 'arrow', //箭头图标
                symbolSize: 5, //图标大小
            },
            data: [
                {
                coords:[
                    [116.405285,39.904989], //起点
                    [108.479, 23.1152], //终点
                ],
                lineStyle: {
                    color: '#FF0000',
                    width: 1, //尾迹线条宽度
                    opacity: 1, //尾迹线条透明度
                    curveness: 0.3, //尾迹线条曲直度
                },
            },{
                coords:[
                    [103.9526, 30.7617],
                    [112.3352, 37.9413],
                ],
                lineStyle: {
                    color: '#FF0000',
                    width: 1, //尾迹线条宽度
                    opacity: 1, //尾迹线条透明度
                    curveness: 0.3, //尾迹线条曲直度
                }
            },
            {
                coords:[
                    [121.4648, 31.2891],
                    [91.11, 29.97],
                ],
                lineStyle: {
                    color: '#FF0000',
                    width: 1, //尾迹线条宽度
                    opacity: 1, //尾迹线条透明度
                    curveness: 0.3, //尾迹线条曲直度
                }
            }
        ],
        }]
    })
})
</script>

<style scoped lang="scss">
.box {
    width: 100%;
    height: 100%;
}
</style>
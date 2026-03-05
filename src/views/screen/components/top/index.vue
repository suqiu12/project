<template>
    <div class="top">
        <div class="left">
            <span class="lbtn" @click="goHome">首页</span>
        </div>
        <div class="center">
            <div class="title">智慧旅游可视化大数据平台</div>
        </div>
        <div class="right">
            <span class="rbtn">统计报告</span>
            <span class="nowtime">当前时间:{{ time }}</span>
        </div>
    </div>
</template>

<script setup lang="ts" name="screen_top">
import moment from 'moment'
import { ref, onMounted,onBeforeUnmount} from 'vue'

//点击首页按钮回到首页
import { useRouter } from 'vue-router'
let router = useRouter()
//存储当前时间
let time = ref(moment().format('YYYY年MM月DD日 HH:mm:ss'))
let timer = ref(0)

//按钮点击回调
const goHome = () => {
    router.push('/home')
}
//定时器
onMounted(() => {
    timer.value = setInterval(() => {
        time.value = moment().format('YYYY年MM月DD日 HH:mm:ss')
    }, 1000)
})
onBeforeUnmount(() => {
    clearInterval(timer.value)
})
</script>

<style scoped lang="scss">
.top {
    width: 100%;
    height: 100%; 
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 18px;
    .left {
        flex:1;
        height: 100%; /* 确保有高度 */
        display: flex;
        justify-content: flex-end; /* 内容靠右 */
        align-items: center; /* 垂直居中 */
        .lbtn {
            color:#29fcff;
            cursor: pointer;
        }
    }
    .center {
        flex: 2;
        height: 100%; /* 确保有高度 */
        display: flex;
        justify-content: center; /* 内容靠中 */
        align-items: center; /* 垂直居中 */
        .title {
            color:#29fcff;
            font-size: 24px;
        }
    }
    .right {
        flex: 1;
        height: 100%;
        display: flex;
        align-items: center; /* 垂直居中 */
        .rbtn {
            color: #29fcff;
            flex: 0 0 auto;
            margin-right: 10px;
        }
        .nowtime {
            flex: 1;
            display: flex;
            color: #29fcff;
            font-size: 12px;
        }
    }
}
</style>
<template>
    <el-card>
        <div class="box">
            <img :src="userStore.avatar" alt="" class="avatar">
            <div class="bottom">
                <h3 class="title">{{getTime()}}{{ userStore.username }}</h3>
                <p class="subtitle">xxx运营平台</p>
            </div>
        </div>
    </el-card>    
</template>

<script setup lang="ts">
//引入用户相关仓库
import userUserStore from '@/store/modules/user';
import { getTime } from '@/utils/time';

let userStore = userUserStore();
</script>

<style scoped lang="scss">
.box {
    display: flex;
    .avatar {
        width: 100px;
        height: 100px;
        border-radius: 50%;
    }
    .bottom {
        margin: 0 20px;
    }
    .title {
        font-size: 32px;
        margin-bottom: 20px;
        font-weight: 900;
    }
    .subtitle {
        font-size: 18px;
        color: blue;
    }
}
</style>
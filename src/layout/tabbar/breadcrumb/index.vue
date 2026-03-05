<template>
    <el-icon style="margin-right: 10px;" @click="changeicon">
        <component :is="settingStore?'Expand':'Fold'"></component>
    </el-icon>
    <!--左侧面包屑-->
    <el-breadcrumb separator-icon="ArrowRight">
        <!--面包动态展示路由名字-->
        <el-breadcrumb-item v-for="(item,index) in route.matched" :key="index" v-show="item.meta.title" :to="item.path">
            <!--路由图标-->
            <el-icon style="margin: 0 4px;">
                <component :is="item.meta.icon"></component>
            </el-icon>
            <!--展示匹配的路由标题-->
            <span>{{ item.meta.title }}</span>
        </el-breadcrumb-item>
    </el-breadcrumb>
</template>

<script setup lang="ts" name="Breadcrumb">
import { useRoute } from 'vue-router'
import { ref } from 'vue'
import useSettingStore from '@/store/modules/setting'
let settingStore = useSettingStore()
//获取路由对象
let route = useRoute()
//点击图标的修改
const changeicon = () => {
    //图标切换
    settingStore.fold = !settingStore.fold
}
</script>

<style scoped>

</style>
<template>
    <!--路由出口位置-->
    <router-view v-slot="{ Component }">
        <transition name="fade">
            <!--渲染layout一级路由组件的子路由-->
            <component :is="Component" v-if="flag" />
        </transition>
    </router-view>
</template>

<script setup lang="ts" name="Main">
import useSettingStore from '@/store/modules/setting'
import { watch, ref, nextTick } from 'vue'
let settingStore = useSettingStore()
//控制组件销毁重建
let flag = ref(true)

//监听仓库内部数据是否变化
watch(()=>settingStore.refresh,()=>{
    //点击刷新按钮路由组件销毁
    flag.value = false
    nextTick(()=>{
        //路由组件重建
        flag.value = true
    })
})
</script>

<style scoped>
.fade-enter-from {
    opacity: 0;
}
.fade-enter-active {
    transition: all 1s;
}
.fade-enter-to {
    opacity: 1;
}
</style>
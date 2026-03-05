<template>
    <template v-for="(item,index) in menuList" :key="item.path">
        <!--没有子路由-->
        <el-menu-item v-if="!item.children&&!item.meta.hidden" :index="item.path" @click="goRoute">
                            <el-icon>
                    <component :is="item.meta.icon"></component>
                </el-icon>
            <template #title>
                <span>{{ item.meta.title }}</span>
            </template>
        </el-menu-item>
        <!--有子路由但是只有一个-->
        <el-menu-item v-if="item.children&&item.children.length==1&&!item.children[0].meta.hidden" :index="item.children[0].path" @click="goRoute">
            <el-icon>
                <component :is="item.children[0].meta.icon"></component>
            </el-icon>
            <template #title>
                <span>{{ item.children[0].meta.title }}</span>
            </template>
        </el-menu-item>
        <!--有子路由但是有多个-->
        <el-sub-menu :index="item.path" v-if="item.children&&item.children.length>1">
            <template #title>
                <el-icon>
                    <component :is="item.meta.icon"></component>
                </el-icon>
                <span>{{ item.meta.title }}</span>
            </template>
            <Menu :menuList="item.children"></Menu>
        </el-sub-menu>
    </template>
</template>

<script setup lang="ts">
import { useRouter} from 'vue-router'
//获取父组件传递的所以路由数组
defineProps(['menuList'])
//获取路由器对象
let router = useRouter()
//点击菜单回调
const goRoute = (path: any) => {
    //路由跳转
    router.push(path.index)
}
</script>
<script lang="ts">
export default {
    name: 'Menu'
}
</script>
<style scoped>

</style>
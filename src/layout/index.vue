<template>
    <div class="layout_container">
        <!-- 左侧菜单 -->
         <div class="layout_slider" :class="{fold:settingStore.fold}">
            <logo></logo>
            <!--展示菜单-->
            <el-scrollbar height="scrollbar">
                <!--菜单组件-->
                <el-menu :collapse="settingStore.fold" :default-active="router.path" background-color="#001529" text-color="white">
                    <!--根据路由动态生成菜单-->
                    <Menu :menuList="userStore.menuRoutes"></Menu>
                </el-menu>
            </el-scrollbar>
         </div>
        <!-- 顶部导航 -->
        <div class="layout_tabbar" :class="{fold:settingStore.fold}">
            <!--layout顶部导航tabbar-->
            <tabbar></tabbar>
        </div>
        <!-- 内容区 -->
        <div class="layout_main" :class="{fold:settingStore.fold}">
            <Main></Main>
        </div>
    </div>
</template>

<script setup lang="ts" name="Layout">
//引入左侧菜单logo子组件
import logo from './logo/index.vue'
//引入菜单组件
import Menu from './menu/index.vue'
//获取用户相关小仓库
import userUserStore from '@/store/modules/user';
//引入右侧内容展示区域
import Main from './main/index.vue'
//获取路由对象
import { useRoute } from 'vue-router'
//引入tabbar
import tabbar from './tabbar/index.vue'
import useSettingStore from '@/store/modules/setting'

let userStore = userUserStore()
let settingStore = useSettingStore()
//获取路由对象
let router = useRoute()
</script>

<style scoped lang="scss">
.layout_container {
    height: 100vh;
    width: 100%;
    .layout_slider {
        color: white;
        width:$base-menu-width;
        height: 100vh;
        background: $base-menu-bg-color;
        transition: all 0.3s;
        .scrollbar {
            width: 100%;
            height: calc(100vh - $base-logo-height);
            .el-menu {
                border-right: none;
            }
        }
        &.fold {
            width: $base-menu-fold-width;
        }
    }
    .layout_tabbar {
        position: fixed;
        width: calc(100% - $base-menu-width);
        height: $base-header-height;
        top : 0;
        left: $base-menu-width;
        transition: all 0.3s;
        &.fold {
            width: calc(100% - $base-menu-fold-width);
            left: $base-menu-fold-width;
        }
        }
    }
    .layout_main {
        position: absolute;
        width: calc(100% - $base-menu-width);
        height: calc(100% - $base-header-height);
        top: $base-header-height;
        left: $base-menu-width;
        padding: 20px;
        overflow: auto;
        transition: all 0.3s;
        &.fold {
            width: calc(100% - $base-menu-fold-width);
            left: $base-menu-fold-width;
        }
    }
</style>
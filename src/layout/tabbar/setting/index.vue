<template>
    <el-button  size="small" icon="Refresh" circle @click="refresh"></el-button>
    <el-button  size="small" icon="FullScreen" circle @click="fullScreen"></el-button>
    <el-popover placement="bottom" title="主题设置" :width="200" trigger="hover">
        <!--表单元素-->
        <el-form>
            <el-form-item label="主题颜色">
                <el-color-picker @change="setColor" v-model="settingStore.color" show-alpha :predefine="predefineColors" :teleported="false"/>
            </el-form-item>
            <el-form-item label="黑夜模式">
                  <el-switch @change="changeDark" v-model="settingStore.dark" size="large" :active-icon="Moon" :inactive-icon="Sunny" inline-prompt/>
            </el-form-item>
        </el-form>
        <template #reference>
            <el-button  size="small" icon="Setting" circle></el-button>
        </template>
        </el-popover>
    <img :src="userStore.avatar" style="width: 24px; height: 24px; margin: 0 10px; border-radius: 50%;">
    <!--下拉菜单-->
    <el-dropdown>
        <span class="el-dropdown-link">
            {{ userStore.username}}
            <el-icon class="el-icon--right">
                <ArrowDown />
            </el-icon>
        </span>
        <template #dropdown>
            <el-dropdown-menu>
                <el-dropdown-item @click="logout">退出登录</el-dropdown-item>
            </el-dropdown-menu>
        </template>
    </el-dropdown>
</template>

<script setup lang="ts" name="Setting">
import { useRouter, useRoute} from 'vue-router'
import { ref,onMounted } from 'vue'
//获取骨架的小仓库
import useSettingStore from '@/store/modules/setting'
let settingStore = useSettingStore()
//获取用户相关小仓库
import useUserStore from '@/store/modules/user'
import { Moon, Sunny } from '@element-plus/icons-vue'
let userStore = useUserStore()
//获取路由对象
let router = useRouter()
let route = useRoute()

const predefineColors = ref([
  '#ff4500',
  '#ff8c00',
  '#ffd700',
  '#90ee90',
  '#00ced1',
  '#1e90ff',
  '#c71585',
  'rgba(255, 69, 0, 0.68)',
  'rgb(255, 120, 0)',
  'hsv(51, 100, 98)',
  'hsva(120, 40, 94, 0.5)',
  'hsl(181, 100%, 37%)',
  'hsla(209, 100%, 56%, 0.73)',
  '#c7158577',
])
//刷新按钮的点击回调
const refresh = () => {
    settingStore.refresh = !settingStore.refresh
}
//全屏按钮的点击回调
const fullScreen = () => {
    if (document.fullscreenElement) {
        document.exitFullscreen()
    } else {
        document.documentElement.requestFullscreen()
    }
}
//退出登录的点击回调
const logout = async () => {
    //第一件事：需要向服务器发请求
    //第二件事：清除仓库中相关用户信息
    //第三件事：跳转到登录页面
    await userStore.userLogout()
    //跳转到登录页面
    router.push({path:'/login',query:{redirect:route.path}})
}
//初始化：页面加载时同步仓库的 dark 状态到 HTML 根节点
onMounted(() => {
  const html = document.documentElement
  html.className = settingStore.dark ? 'dark' : ''
  // 初始化主题色：从仓库读取持久化的颜色并设置到根节点
  html.style.setProperty('--el-color-primary', settingStore.color)
})
//Switch开关的回调
const changeDark = () => {
  const html = document.documentElement
  // 使用仓库的 dark 状态，而非本地变量
  html.className = settingStore.dark ? 'dark' : ''
}
//主题颜色设置
const setColor = () => {
    //通过js修改根节点的样式对象的属性与属性值
    const html = document.documentElement
    html.style.setProperty('--el-color-primary', settingStore.color)
}
</script>

<style scoped>

</style>
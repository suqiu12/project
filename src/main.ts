import { createApp } from 'vue'
import App from './App.vue'
//引入element-plus
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
//配置element-plus国际化
import zhCn from 'element-plus/es/locale/lang/zh-cn'
//svg插件需要配置代码
import 'virtual:svg-icons-register'
//引入自定义插件对象：注册整个项目的全局组件
import globolComponents from '@/components'
// 引入SCSS重置样式
import './styles/reset.scss'
//注册路由
import router from './router'
//引入pinia
import pinia from './store'
//引入pinia持久化插件
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
//引入路由鉴权文件
import './permission'
//暗黑模式样式
import 'element-plus/theme-chalk/dark/css-vars.css'

pinia.use(piniaPluginPersistedstate)//pinia持久化插件
const app =createApp(App)
app.use(ElementPlus, {
    locale: zhCn//element-plus的国际化配置,配置为中文
})
app.use(router)
app.use(pinia)
app.use(globolComponents)
app.mount('#app')

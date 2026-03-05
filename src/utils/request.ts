//进行axios二次封装：使用请求与响应拦截器
import axios from 'axios'
import { ElMessage } from 'element-plus'
//引入用户相关的仓库
import userUserStore from '@/store/modules/user';
//引入路由
import router from '@/router';
//第一步：创建axios实例
let request = axios.create({
    //基础路径
    baseURL:import.meta.env.VITE_APP_BASE_API,//基础路径上不会携带/api
    timeout:5000,//请求超时时间  
})
//第二步：添加请求与响应拦截器
request.interceptors.request.use(config=>{
    //获取用户相关的小仓库:获取仓库内部的token，登录成功后携带给服务器
    let userStore = userUserStore()
    if(userStore.token){
        config.headers.token = userStore.token
    }
    //config是请求的配置对象,headers属性请求头，经常给服务器端携带公共参数
    //返回配置对象
    return config
})
//第三步：响应拦截器
request.interceptors.response.use(response=>{
    return response.data
}, async (error):Promise<any> => { // 改为async，支持await调用退出登录
    let message = ''
    // 加可选链，避免无响应时报错
    const status = error.response?.status 
    const userStore = userUserStore() // 获取用户仓库实例

    switch(status){
        case 401:
            message = '登录状态已过期，请重新登录'
            // 执行退出登录（清空token/用户信息）
            await userStore.userLogout()
            // 跳转到登录页，并携带当前页面路径（登录后可返回）
            router.push({
                path: '/login',
                query: { redirect: router.currentRoute.value.fullPath }
            })
            break
        case 403:
            message = '禁止访问'
            break
        case 404:
            message = '请求地址错误'
            break
        case 500:
            message = '服务器内部错误'
            break
        default:
            message = '网络错误'
            break
    }
    ElMessage({ type:'error', message })
    return Promise.reject(error)
})
export default request
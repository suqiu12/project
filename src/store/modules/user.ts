//创建用户相关的小仓库
import { defineStore } from "pinia";
import { reactive, ref } from "vue";
//引入接口
import { reqLogin,reqUserInfo,reqLogout } from "@/api/user";
import type { LoginForm,LoginResponseData, UserResponseData } from "@/api/user/type";
//引入路由(常量路由)
import { constantRoutes, asyncRoute, anyRoute } from "@/router/routers";
import router from "@/router";
import { ElMessage } from "element-plus";
//引入深拷贝
import { cloneDeep } from "lodash";

//过滤用户需要展示的异步路由
function filterAsyncRoute(asyncRoute:any,routes:any){
  return asyncRoute.filter((item:any)=>{
    if(routes.includes(item.name)){
      if(item.children && item.children.length>0){
        item.children = filterAsyncRoute(item.children,routes)
      }
      return true
    }
  })
}

//创建小仓库
let userUserStore = defineStore("user", () =>{
  //小仓库存储数据的地方
  const token = ref('')
  const menuRoutes = ref(constantRoutes)//仓库存储生成菜单需要的数组（路由）
  const username = ref('')//用户名
  const avatar = ref('')//头像
  const buttons = ref<any>([])//按钮权限
  //异步|逻辑的地方
  //用户登录方法
  const userLogin = async (data:LoginForm) => {
    // 登录请求（逻辑和原代码完全一致）
    const result: LoginResponseData = await reqLogin(data)
    // 成功/失败判断逻辑
    if (result.code === 200) {
      // 修改响应式状态（ref需要通过.value访问）
      token.value = (result.data as string)
      return 'ok'
    } else {
      return Promise.reject(new Error(result.data))
    }
  }
  //获取用户信息方法
  const getUserInfo = async () => {
    //获取用户信息
    const result:UserResponseData = await reqUserInfo()
    console.log(result)
    //如果获取用户的信息成功，存储用户信息
    if (result.code === 200) {
      username.value = result.data.name
      avatar.value = result.data.avatar
      //计算当前路由需要展示的路由
      let userAsyncRoute = filterAsyncRoute(cloneDeep(asyncRoute),result.data.routes)
      //菜单数据
      menuRoutes.value = [...constantRoutes, ...userAsyncRoute, anyRoute];
      //用户计算完毕的异步路由、任意路由动态追加
      userAsyncRoute.forEach((route: any) => {
        router.addRoute(route);
      });
      // 追加任意路由 (通常放在最后)
      router.addRoute(anyRoute);
      return 'ok'
    } else {
      return Promise.reject('获取用户信息失败')
    }
  }
  //退出登录方法
  const userLogout = async () => {
    try {
      // 调用后端退出接口
      const result = await reqLogout()
      if (result.code !== 200) {
        ElMessage.warning('退出接口调用失败，已清空本地登录状态')
      }
    } catch (error) {
      ElMessage.warning('退出接口请求异常，已清空本地登录状态')
    } finally {
      // 无论接口是否成功，强制清空本地状态
      token.value = ''
      username.value = ''
      avatar.value = ''
      localStorage.removeItem('user') // 清空持久化存储
    }
    return 'ok'
  }
  return { token, userLogin, menuRoutes, username, avatar, getUserInfo, userLogout }
}, {
  //配置项扁平化到persist顶层
  persist: {
    key: 'user', // 存储键名（对应localStorage的key）
    storage: localStorage, // 存储方式
    // @ts-ignore 忽略fields属性的类型警告
    fields: ['token', 'username', 'avatar'] // 仅持久化这三个状态，menuRoutes不持久化
  }
})
//对面暴露
export default userUserStore
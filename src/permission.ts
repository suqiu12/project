//路由鉴权：鉴权，项目当中路由能不能被访问，取决于用户有没有登录，有没有权限
import router from '@/router'
import nprogress from 'nprogress'
//引入进度条样式
import 'nprogress/nprogress.css'
//获取用户相关的小仓库内部token数据，去判断用户是否登陆成功
import userUserStore from './store/modules/user'
import pinia from './store'
import setting from './setting'
// 可选：配置NProgress，隐藏右上角转圈图标
nprogress.configure({ showSpinner: false })
// 核心新增：引入异步路由数据
import {asyncRoute} from '@/router/routers' 

// 核心优化：封装动态添加路由的函数，返回是否新增了路由（用于判断）
const addAsyncRoutes = () => {
  let isAdded = false
  asyncRoute.forEach(route => {
    // 判断路由是否已存在
    const isExist = router.hasRoute(route.name as string)
    if (!isExist) {
      router.addRoute(route)
      isAdded = true
    }
  })
  return isAdded
}

//全局守卫：项目当中任意路由切换都会触发的钩子
//全局前置守卫
router.beforeEach(async(to, from) => {
    //to:你将要访问的那个路由
    //from:你从哪个路由过来的
    nprogress.start()
    let userStore = userUserStore(pinia)
    //判断用户是否登录
    let token = userStore.token
    //获取用户名字
    let username = userStore.username

    if (token) {
        //用户登录了
        if (to.path == '/login') {
            //用户登录了，还想去login → 重定向到首页
            nprogress.done() 
            return '/'
        } else {
            try {
                // 1. 无用户信息则先获取（刷新时用户信息丢失）
                if (!username) {
                    await userStore.getUserInfo()
                }
                // 2. 注册动态路由（刷新时先注册再匹配）
                const isAdded = addAsyncRoutes()

                // 3. 核心修复：刷新时路由未匹配，需重新导航
                // 检查目标路由是否存在（注册后仍不存在则跳首页）
                const routeExists = !!router.getRoutes().find(
                  route => route.path === to.path || route.name === to.name
                )
                
                // 若路由未匹配到（刷新异步路由时的核心问题），重新触发导航
                if (isAdded || !routeExists) {
                    nprogress.done()
                    return { ...to, replace: true } // replace避免历史记录重复
                }

                nprogress.done()
                return
            } catch (error) {
                //token失效/获取用户信息失败，退出登录
                userStore.userLogout()
                nprogress.done()
                return ({path: '/login',query: {redirect:to.path}})
            }
        }
    } else {
        //用户未登录:不能访问login以外的路由
        if (to.path == '/login') {
            //用户未登录，想去login → 放行
            nprogress.done()
            return
        } else {
            //用户未登录，想去其他路由 → 重定向到login
            nprogress.done()
            return ({ path: '/login', query: { redirect: to.path } })
        }
    }
})

//全局后置守卫
router.afterEach((to, from) => {
    document.title = setting.title + ' - ' + (to.meta.title || '')
    nprogress.done()
})
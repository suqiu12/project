//通过vue-router插件实现模板路由配置
import { createRouter, createWebHistory,createWebHashHistory} from "vue-router";
import { constantRoutes } from "./routers";

//创建路由
let router = createRouter({
    //路由模式hash
    history: createWebHashHistory(),
    routes:constantRoutes,
    //滚动行为
    scrollBehavior: ()=> {
        return { left: 0, top: 0 }
    }
})

export default router;
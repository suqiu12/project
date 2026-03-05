//用户菜单接口管理
import request from '@/utils/request'
import type { ResponseMenuData,MenuParams } from './type'
enum API {
    //获取全部菜单与按钮全部数据
    ALLPERMISSION = '/admin/acl/permission',
    //给某一级菜单新增子菜单
    ADDMENU = '/admin/acl/permission/save',
    //更新某一个已有菜单
    UPDATEMENU = '/admin/acl/permission/update',
    //删除已有菜单
    REMOVEMENU = '/admin/acl/permission/remove/'
}
//获取全部菜单与按钮全部数据
export const reqAllPermission = () => request.get<any,ResponseMenuData>(API.ALLPERMISSION)
//添加和更新菜单
export const reqAddOrUpdateMenu = (data:any) => {
    if(data.id){
        return request.put<any,any>(API.UPDATEMENU,data)
    } else{
        return request.post<any,any>(API.ADDMENU,data)
    }
}
//删除菜单
export const reqRemoveMenu = (id:number) => request.delete<any,any>(API.REMOVEMENU+id)
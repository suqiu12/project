//角色管理接口
import request from '@/utils/request'
import type { RoleData, RoleResponseData,MenuResponseData } from './type'

enum API {
    //获取全部职位接口
    ALLROLE_URL = '/admin/acl/role/',
    //添加一个职位
    ADDROLE_URL = '/admin/acl/role/save',
    //更新已有职位
    UPDATEROLE_URL = '/admin/acl/role/update',
    //获取全部菜单与按钮的数据
    ALLMENU_URL = '/admin/acl/permission/toAssign/',
    //给角色分配权限
    SETPERMISSION_URL = '/admin/acl/permission/doAssign/?',
    //删除一个职位
    DELETEROLE_URL = '/admin/acl/role/remove/'
}
//获取全部职位接口
export const reqAllRoleList = (page: number, limit: number, roleName: string) => request.get<any,RoleResponseData>(API.ALLROLE_URL + `${page}/${limit}?roleName=${roleName}`)
//添加一个职位
export const reqAddAndUpdateRole = (data:RoleData) => {
    if(data.id){
        return request.put<any,RoleResponseData>(API.UPDATEROLE_URL, data)
    } else{
        return request.post<any,RoleResponseData>(API.ADDROLE_URL, data)
    }
}
//获取全部菜单与按钮的数据
export const reqAllMenuList = (roleId: number) => request.get<any,MenuResponseData>(API.ALLMENU_URL + roleId)
//给角色分配权限
export const reqSetPermission = (roleId: number, permissionId: number[]) => request.post<any,any>(API.SETPERMISSION_URL+`roleId=${roleId}&permissionId=${permissionId}`)
//删除一个职位
export const reqDeleteRole = (roleId: number) => request.delete<any,any>(API.DELETEROLE_URL + roleId)
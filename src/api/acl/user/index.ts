//用户管理接口
import request from '@/utils/request'
import type { UserData, UserResponseData,AllRoleResponseData,SetRoleData } from './type'
enum API {
    //获取全部已有用户信息
    ALLUSER_URL = '/admin/acl/user/',
    //添加用户
    ADDUSER_URL = '/admin/acl/user/save',
    //更新用户信息
    UPDATEUSER_URL = '/admin/acl/user/update',
    //获取全部职位当前账号拥有职位接口
    ROLE_URL = '/admin/acl/user/toAssign/',
    //分配用户角色
    SETROLE_URL = '/admin/acl/user/doAssignRole',
    //删除某一个账号
    DELETEUSER_URL = '/admin/acl/user/remove/',
    //批量删除
    DELETEALLUSER_URL = '/admin/acl/user/batchRemove'
}
//获取全部已有用户信息
export const reqUserInfo = (page:number, limit: number,username:string) => request.get<any,UserResponseData>(API.ALLUSER_URL + `${page}/${limit}?username = ${username}`)
//添加用户和更新用户信息
export const reqAddOrUpdateUser = (data:UserData) =>{
    if(data.id){
        return request.put<any,any>(API.UPDATEUSER_URL,data)
    }else{
        return request.post<any,any>(API.ADDUSER_URL,data)
    }
}
//获取全部职位当前账号拥有职位接口
export const reqRole = (userId:number) => request.get<any,AllRoleResponseData>(API.ROLE_URL + userId)
//分配用户角色
export const reqSetRole = (data:SetRoleData) => request.post<any,any>(API.SETROLE_URL,data)
//删除某一个账号
export const reqDeleteUser = (userId:number) => request.delete<any,any>(API.DELETEUSER_URL + userId)
//批量删除
export const reqDeleteAllUser = (idList:number[]) => request.delete<any,any>(API.DELETEALLUSER_URL,{data:idList})
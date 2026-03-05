export interface Response {
    code: number
    message: string
    ok: boolean
}
//账号信息的ts类型
export interface UserData {
    id?: number
    createTime?: string
    updateTime?: string
    username?: string
    password?: string
    name?: string
    phone?: string
    roleName?: string
}
//数组包含全部用户信息
export type Records = UserData[]
//获取全部用户信息接口返回的数据类型
export interface UserResponseData extends Response {
    data: {
        records: Records
        total: number
        size: number
        current: number
        pages: number
    }
}
//职位的ts类型
export interface RoleData {
    id?: number
    createTime?: string
    updateTime?: string
    name: string
    roleName: string
    remark:null
}
//全部职位列表
export type AllRole = RoleData[]
//获取全部职位的接口返回ts类型
export interface AllRoleResponseData extends Response {
    data: {
        assignRoles: AllRole
        allRolesList: AllRole
    }
}
//给用户分配职位接口携带参数的ts类型
export interface SetRoleData {
    userId: number
    roleIdList: number[]
}
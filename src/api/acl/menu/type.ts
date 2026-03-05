export interface ResponseData {
    code: number;
    message: string;
    ok: boolean;
}
//菜单数据与按钮数据的ts类型
export interface Permission {
    id?: number;
    createTime: string;
    updateTime: string;
    name: string;
    pid: number;
    code: null;
    toCde: null;
    type: number;
    status: null;
    level: number;
    children?:PermissionList
    select: boolean;
}
export type PermissionList = Permission[];
//菜单接口返回类型
export interface ResponseMenuData extends ResponseData {
    data: PermissionList;
}
//添加与修改菜单携带参数的ts类型
export interface MenuParams {
    id?: number;
    code: string;
    name: string;
    pid: number|string;
    level: number|string;
}
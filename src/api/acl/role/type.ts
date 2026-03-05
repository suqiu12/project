export interface ResponseData {
    code: number;
    message: string;
    ok: boolean;
}
//职位数据类型
export interface RoleData {
    id?: number;
    createTime?: string;
    updateTime?: string;
    roleName: string;
    remark?: null;
}
//全部职位数组数据类型
export type Records = RoleData[];
//全部职位数据返回类型
export interface RoleResponseData extends ResponseData {
    data: {
        records: Records;
        total: number;
        size: number;
        current: number;
        searchCount: boolean;
        pages: number;
    }
}
//获取全部菜单与按钮的数据类型
export interface MenuData {
  ID: number;
  createTime: string;
  id: number;
  level: number;
  name: string;
  pid: number;
  select: boolean;
  status: null;
  toCode: string;
  type: number;
  updateTime: string;
  children?: MenuList[];
  code: string;
}
export type MenuList = MenuData[];

export interface MenuResponseData extends ResponseData {
    data: MenuList;
}
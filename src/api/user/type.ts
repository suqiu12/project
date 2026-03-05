// 登录接口请求参数类型
export interface LoginForm {
  username: string;
  password: string;
}
//定义全部接口返回数据都拥有ts类型
export interface ResponseData {
  code: number;
  message: string;
  ok: boolean;
}

// 登录接口返回值类型
export interface LoginResponseData extends ResponseData{
  data: string;
}

// 用户信息接口返回值类型
export interface UserResponseData extends ResponseData{
  data: {
    avatar: string;
    buttons: string[];
    name: string;
    roles: string[];
    routes: string[];
  }
}

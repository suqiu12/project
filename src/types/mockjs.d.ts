// src/types/mockjs.d.ts
// 为mockjs添加TS类型声明，解决隐式any报错
declare module 'mockjs' {
  const Mock: any;
  export default Mock;
}
//属性相关的api文件
import request from '@/utils/request'
import type { CategoryResponseData, AttrResponseData,Attr } from './type'
//属性管理模块接口
enum API{
    //一级分类api
    C1_URL='/admin/product/getCategory1',
    //二级分类api
    C2_URL='/admin/product/getCategory2/',
    //三级分类api
    C3_URL='/admin/product/getCategory3/',
    //获取分类属性列表
    ATTR_URL='/admin/product/attrInfoList/',
    //添加或修改已有属性的接口
    ADDORUPDATE_URL='/admin/product/saveAttrInfo',
    //删除已有属性
    DELETE_URL='/admin/product/deleteAttr/'
}
//获取一级分类
export const reqC1 = () => request.get<any,CategoryResponseData>(API.C1_URL)
//获取二级分类
export const reqC2 = (category1Id:number|string) => request.get<any,CategoryResponseData>(API.C2_URL+category1Id)
//获取三级分类
export const reqC3 = (category2Id:number|string) => request.get<any,CategoryResponseData>(API.C3_URL+category2Id)
//获取分类属性列表
export const reqAttr = (category1Id:number|string,category2Id:number|string,category3Id:number|string) => request.get<any,AttrResponseData>(API.ATTR_URL+`${category1Id}/${category2Id}/${category3Id}`)
//添加或修改已有属性的接口
export const reqAddOrUpdateAttr = (data:Attr) => request.post<any,any>(API.ADDORUPDATE_URL,data)
//删除已有属性
export const reqDeleteAttr = (attrId:number|string) => request.delete<any,any>(API.DELETE_URL+attrId)
//统一管理项目品牌相关接口
import request from '@/utils/request'
import type { TrademarkResponseData, Trademark } from './type'
//获取品牌管理模块接口地址
enum API {
    //获取已有品牌接口
    TRADEMARK_URL = '/admin/product/baseTrademark/',
    //添加品牌接口
    ADDTRADEMARK_URL = '/admin/product/baseTrademark/save',
    //修改品牌接口
    UPDATETRADEMARK_URL = '/admin/product/baseTrademark/update',
    //删除品牌接口
    DELETETRADEMARK_URL = '/admin/product/baseTrademark/remove/'
}
//获取已有品牌接口方法
//page:获取的页码，默认第一页
//limit:每页显示的数据条数
export const reqHasTradeMark = (page: number, limit: number) => request.get<any,TrademarkResponseData>(API.TRADEMARK_URL+`${page}/${limit}`)
//添加与修改已有品牌接口方法
export const reqAddOrUpdateTradeMark = (data: Trademark) => {
    //修改已有品牌数据
    if(data.id){
        return request.put<any,any>(API.UPDATETRADEMARK_URL,data)
    }else{
        //新增品牌
        return request.post<any,any>(API.ADDTRADEMARK_URL,data)
    }
}
//删除品牌接口方法
export const reqDeleteTradeMark = (id: number) => request.delete<any,any>(API.DELETETRADEMARK_URL+id)
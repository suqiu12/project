//SKU模块接口管理
import request from '@/utils/request'
import type { SkuResponseData,SkuInfoData } from './type'
enum API {
    //获取SKU已有商品数据
    SKU_URL = '/admin/product/list/',
    //商品上架
    SKU_ONSALE_URL = '/admin/product/onSale/',
    //商品下架
    SkU_OFFSALE_URL = '/admin/product/cancelSale/',
    //获取商品详情接口
    SKUINFO_URL = '/admin/product/getSkuInfo/',
    //删除已有的SKU商品
    SKUDELETE_URL = '/admin/product/deleteSku/',
}
//获取SKU已有商品数据
export const reqSkuList = (page: number, limit: number) => request.get<any,SkuResponseData>(API.SKU_URL+`${page}/${limit}`)
//商品上架
export const reqOnSale = (skuId: number) => request.put<any,any>(API.SKU_ONSALE_URL+skuId)
//商品下架
export const reqOffSale = (skuId: number) => request.put<any,any>(API.SkU_OFFSALE_URL+skuId)
//获取商品详情接口
export const reqSkuInfo = (skuId: number) => request.get<any,SkuInfoData>(API.SKUINFO_URL+skuId)
//删除已有的SKU商品
export const reqDeleteSku = (skuId: number) => request.delete<any,any>(API.SKUDELETE_URL+skuId)
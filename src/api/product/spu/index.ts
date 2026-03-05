//SPU的API接口
import request from '@/utils/request'
import type { SkuInfoData, SkuData, SpuData,HasSpuResponseData, TradeMarkResponseData,SpuHasImg, SaleAttrResponseData, HasSaleAttrResponseData} from './type'
enum API {
    //获取SPU数据
    SpuList = '/admin/product/',
    //获取全部品牌
    AllTradeMark = '/admin/product/baseTrademark/getTrademarkList',
    //获取SPU图片
    SpuImageList = '/admin/product/spuImageList/',
    //获取全部已有销售属性
    HasSaleAttrList = '/admin/product/spuSaleAttrList/',
    //获取全部销售属性
    AllSaleAttrList = '/admin/product/baseSaleAttrList',
    //追加新的spu
    AddSpu = '/admin/product/saveSpuInfo',
    //更新spu
    UpdateSpu = '/admin/product/updateSpuInfo',
    //追加一个新的sku地址
    AddSku = '/admin/product/saveSkuInfo',
    //查看某一个已有的SPU下全部售卖的商品
    SkuInfo = '/admin/product/findBySpuId/',
    //删除已有spu
    DeleteSpu = '/admin/product/deleteSpu/'
}
//获取某一个三级分类下已有的SPU数据
export const reqSpuList = (page: number, limit: number, category3Id: number|string) => request.get<any,HasSpuResponseData>(API.SpuList + `${page}/${limit}?category3Id=${category3Id}`)
//获取全部SPU品牌
export const reqAllTradeMark = () => request.get<any,TradeMarkResponseData>(API.AllTradeMark)
//获取某一个SPU的图片
export const reqSpuImageList = (spuId: number|string) => request.get<any,SpuHasImg>(API.SpuImageList + spuId)
//获取全部已有销售属性
export const reqSaleAttrList = (spuId: number|string) => request.get<any,SaleAttrResponseData>(API.HasSaleAttrList+spuId)
//获取全部销售属性
export const reqAllSaleAttrList = () => request.get<any,HasSaleAttrResponseData>(API.AllSaleAttrList)
//添加和更新SPU
export const reqAddOrUpdateSpu = (data: SpuData) => {
    //如果data中包含id，则更新，否则添加
    if(data.id){
        return request.post<any,any>(API.UpdateSpu,data)
    }else{
        return request.post<any,any>(API.AddSpu,data)
    }
}
//添加sku的请求方法
export const reqAddSku = (data:SkuData) => request.post<any,any>(API.AddSku,data)
//获取spu的sku数据
export const reqSkuList = (spuId: number|string) => request.get<any,SkuInfoData>(API.SkuInfo+spuId)
//删除已有spu
export const reqDeleteSpu = (spuId: number|string) => request.delete<any,any>(API.DeleteSpu+spuId)
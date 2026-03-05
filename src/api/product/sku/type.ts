export interface ResponseData {
    code: number
    message: string
    ok: boolean
}
//定义SKU对象ts类型
export interface Attr {
    id?: string|number,
    attrId?: string|number,
    valueId?: string|number
    valueName?: string
}
export interface saleAttr {
    saleAttrId: string|number,
    saleAttrValueName: string
    id?: string|number
}
export interface SkuData {
    category3Id?: string|number,
    spuID?: string|number,
    tmId?: string|number,
    weight?: string|number,
    skuName?: string,
    price?: string|number,
    skuDesc?: string,
    skuAttrValueList?: Attr[],
    skuSaleAttrValueList?: saleAttr[],
    skuDefaultImg?: string,
    isSale?: number //控制商品上架与下架
    id?: string|number
    skuImageList?: any[]
}
//获取SKU接口返回的数据类型
export interface SkuResponseData extends ResponseData {
    data: {
        records: SkuData[],
        total: number,
        size: number,
        current: number,
        pages: number,
        orders: [],
        optimizeCountSql: boolean,
        hitCount: boolean,
        countId: null,
        maxLimit: null,
        searchCount: boolean,
    }
}
//获取SKU商品详情接口的ts类型
export interface SkuInfoData extends ResponseData {
    data: SkuData
}
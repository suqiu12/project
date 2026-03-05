//服务器接口返回类型
export interface ResponseData {
    code: number,
    message: string,
    ok: boolean,
}
//SPU数据类型
export interface SpuData {
    id?: number,
    spuName: string,
    description: string,
    category3Id: number|string,
    tmId: number|string,
    spuSaleAttrList: null|SaleAttr[],
    spuImageList: null|SpuImg[],
}
//数组：包含已有的SPU类型
export type Record = SpuData[]
//定义获取已有的SPU接口返回的数据ts类型
export interface HasSpuResponseData extends ResponseData {
    data: {
        records: Record,
        total: number,
        size: number,
        current: number,
        pages: number,
        searchCount: boolean,
    }
}
//品牌数据的ts类型
export interface TradeMark {
    id: number,
    tmName: string,
    logoUrl: string
}
//品牌数据接口返回的ts类型
export interface TradeMarkResponseData extends ResponseData {
    data: TradeMark[]
}
//商品图片ts类型
export interface SpuImg {
    id?:number,
    createTime?: string,
    updateTime?: string,
    spuId?: number,
    imgName?: string,
    imgUrl?: string,
    url?: string,
    name?: string,
}
//商品图片接口返回的ts类型
export interface SpuHasImg extends ResponseData {
    data: SpuImg[]
}
//销售属性ts类型
export interface SaleAttrValue {
    id?: number,
    baseSaleAttrId: number|string,
    saleAttrValueName: string,
    spuId?: number,
    saleAttrName?: string,
    createTime?: null,
    updateTime?: null,
}
//存储已有的销售属性值数组类型
export type SaleAttrValueList = SaleAttrValue[]
//销售属性对象ts类型
export interface SaleAttr {
    id?: number,
    baseSaleAttrId: number,
    saleAttrName: string,
    spuId?: number,
    createTime?: null,
    updateTime?: null,
    saleAttrValueList: SaleAttrValueList
    flag?: boolean
    saleAttrValue?: string
    spuSaleAttrValueList: SaleAttrValueList
}
//销售属性接口返回的ts类型
export interface SaleAttrResponseData extends ResponseData {
    data: SaleAttr[]
}
//全部SPU的返回数据ts类型
export interface HasSaleAttr {
    id: number,
    name: string,
}
export interface HasSaleAttrResponseData extends ResponseData {
    data: HasSaleAttr[]
}

export interface SkuData {
    category3Id: string|number,
    spuID: string|number,
    tmId: string|number,
    weight: string|number,
    skuName: string,
    price: string|number,
    skuDesc: string,
    skuAttrValueList: [
        attrId?: string|number,
        valueId?: string|number
    ],
    skuSaleAttrValueList: [
        saleAttrId?: string|number,
        saleAttrValueId?: string|number
    ]
    skuDefaultImg: string,
}
export interface SkuInfoData extends ResponseData {
    data: SkuData[]
}
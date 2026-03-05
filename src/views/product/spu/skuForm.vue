<template>
    <el-form label-width="100px">
        <el-form-item label="SKU名称">
            <el-input placeholder="SKU名称" v-model="skuParams.skuName"></el-input>
        </el-form-item>
        <el-form-item label="价格(元)">
            <el-input placeholder="价格(元)" type="number" v-model="skuParams.price"></el-input>
        </el-form-item>
        <el-form-item label="重量(g)">
            <el-input placeholder="重量(g)" type="number" v-model="skuParams.weight"></el-input>
        </el-form-item>
        <el-form-item label="SKU描述">
            <el-input placeholder="SKU描述" type="textarea" v-model="skuParams.skuDesc"></el-input>
        </el-form-item>
        <el-form-item label="平台属性">
            <el-form :inline="true" label-width="80px">
                <el-form-item v-for="(item,index) in attrArr" :key="item.id" :label="item.attrName">
                    <el-select style="width: 150px;" v-model="item.attrIdAndValueId">
                        <el-option v-for="(attrValue,index) in item.attrValueList" :key="attrValue.id" :label="attrValue.valueName" :value="`${item.id}:${attrValue.id}`"></el-option>
                    </el-select>
                </el-form-item>
            </el-form>
        </el-form-item>
        <el-form-item label="销售属性">
            <el-form :inline="true" label-width="50px">
                <el-form-item v-for="(item,index) in saleArr" :key="item.id" :label="item.saleAttrName">
                    <el-select style="width: 150px;" v-model="item.saleIdAndValueId">
                        <el-option v-for="(saleAttrValue,index) in item.spuSaleAttrValueList" :key="saleAttrValue.id" :label="saleAttrValue.saleAttrValueName" :value="`${item.id}:${saleAttrValue.id}`"></el-option>
                    </el-select>
                </el-form-item>
            </el-form>
        </el-form-item>
        <el-form-item label="图片名称">
            <el-table border :data="imageArr" ref="table">
                <el-table-column type="selection" align="center" width="80px"></el-table-column>
                <el-table-column label="图片">
                    <template #="{row,$index}">
                        <img :src="row.imgUrl" style="width: 100px;height: 100px;">
                    </template>
                </el-table-column>
                <el-table-column label="名称" prop="imgName"></el-table-column>
                <el-table-column label="操作">
                    <template #="{row,$index}">
                        <el-button type="primary" size="default" @click="handler(row)">默认设置</el-button>
                    </template>
                </el-table-column>
            </el-table>
        </el-form-item>
        <el-form-item>
            <el-button type="primary" size="default" @click="save">保存</el-button>
            <el-button type="primary" size="default" @click="cancel">取消</el-button>
        </el-form-item>
    </el-form>
</template>

<script setup lang="ts">
//引入请求的api
import { reqAttr } from '@/api/product/attr';
import { reqSpuImageList,reqSaleAttrList,reqAddSku} from '@/api/product/spu';
import { ref,reactive } from 'vue';
import type { SkuData } from '@/api/product/spu/type';
import { ElMessage } from 'element-plus';
//获取父组件传递过来的props
let emit = defineEmits(['update:scene'])
//平台属性
let attrArr = ref<any>([])
//销售属性
let saleArr = ref<any>([])
//图片列表
let imageArr = ref<any>([])
//收集SKU参数
let skuParams = reactive<SkuData>({
    //父组件传来的数据
    category3Id: '',
    spuID: '',
    tmId: '',
    //v-model双向绑定收集
    weight: '',
    skuName: '',
    price: '',
    skuDesc: '',
    skuAttrValueList: [

    ],
    skuSaleAttrValueList: [

    ],
    skuDefaultImg: '',
})
//获取table组件实例
let table = ref<any>()
//取消按钮回调
const cancel = () => {
    emit('update:scene', 0)
}

//当前子组件的方法对外暴露
const initSkuData = async (c1Id:number|string,c2Id:number|string,spu:any) => {
    //收集数据
    skuParams.category3Id = spu.category3Id
    skuParams.spuID = spu.id
    skuParams.tmId = spu.tmId
    //获取平台属性
    let result:any = await reqAttr(c1Id,c2Id,spu.category3Id)
    //获取对应的销售属性
    let result2:any = await reqSaleAttrList(spu.id)
    //获取图片列表
    let result3:any = await reqSpuImageList(spu.id)
    //存储平台属性
    attrArr.value = result.data
    //存储销售属性
    saleArr.value = result2.data
    //存储图片列表
    imageArr.value = result3.data
}
//设置默认图片的方法回调
const handler = (row:any) => {
    //复选框选中
    table.value.clearSelection();
    table.value.toggleRowSelection(row,true)
    skuParams.skuDefaultImg = row.imgUrl
}
//保存按钮方法
const save = async () => {
    //整理参数
    //1.平台属性
    skuParams.skuAttrValueList = attrArr.value.reduce((prev:any,next:any)=>{
        if(next.attrIdAndValueId){
            let [attrId,valueId] = next.attrIdAndValueId.split(':')
            prev.push({attrId,valueId})
        }
        return prev
    },[])
    //2.销售属性
    skuParams.skuSaleAttrValueList = saleArr.value.reduce((prev:any,next:any)=>{
        if(next.saleIdAndValueId){
            let [saleAttrId,saleAttrvalueId] = next.saleIdAndValueId.split(':')
            prev.push({saleAttrId,saleAttrvalueId})
        }
        return prev
    },[])
    //发请求
    let result:any = await reqAddSku(skuParams)
    if(result.code == 200){
        ElMessage({
            type:'success',
            message:'添加SKU成功'
        })
        //切换场景
        emit('update:scene', 0)
    } else{
        ElMessage({
            type:'error',
            message:'添加SKU失败'
        })
    }
}
//对外暴露的方法
defineExpose({
    initSkuData
})
</script>

<style scoped>

</style>
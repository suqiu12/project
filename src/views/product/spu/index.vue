<template>
    <div>
        <!--三级分类-->
        <Category/>
        <el-card style="margin: 10px 0;">
            <div v-show="scene==0">
                <el-button type="primary" size="default" icon="Plus" :disabled="!category.c3Id" @click="addSpu">添加SPU</el-button>
                <!--展示已有SPU数据-->
                <el-table style="margin: 10px 0;" border :data="records">
                    <el-table-column label="序号" type="index" align="center"></el-table-column>
                    <el-table-column label="SPU名称" prop="spuName"></el-table-column>
                    <el-table-column label="SPU描述" prop="description" show-overflow-tooltip></el-table-column>
                    <el-table-column label="SPU操作">
                        <template #="{row,$index}">
                            <el-button type="primary" size="small" icon="Plus" title="添加SKU" @click="addSku(row)"></el-button>
                            <el-button type="primary" size="small" icon="Edit" title="修改SPU" @click="updateSpu(row)"></el-button>
                            <el-button type="primary" size="small" icon="View" title="查看SKU" @click="findSku(row)"></el-button>
                            <el-popconfirm :title="`确认删除${row.spuName}吗？`" @confirm="deleteSpu(row)" icon="Delete">
                                <template #reference>
                                    <el-button type="primary" size="small" icon="Delete" title="删除SPU"></el-button>
                                </template>
                            </el-popconfirm>
                        </template>
                    </el-table-column>
                </el-table>
                <!--分页器-->
                <el-pagination
                    v-model:current-page="pageNo"
                    v-model:page-size="pageSize"
                    :page-sizes="[3, 5, 7, 9]"
                    :background="true"
                    layout="prev, pager, next, jumper, ->, sizes, total"
                    :total="total"
                    @change="getHasSpu"
                />
            </div>
             <!--添加SPU的子组件-->
            <SpuForm v-show="scene==1" v-model:scene="scene" ref="spu"></SpuForm>
             <!--添加SKU的子组件-->
            <SkuForm v-show="scene==2" v-model:scene="scene" ref="sku"></SkuForm>
            <!--dialog对话框-->
            <el-dialog v-model="show" title="SKU列表">
                <el-table border :data="skuArr">
                    <el-table-column label="SKU名字" prop="skuName"></el-table-column>
                    <el-table-column label="SKU价格" prop="price"></el-table-column>
                    <el-table-column label="SKU重量" prop="weight"></el-table-column>
                    <el-table-column label="SKU图片">
                        <template #="{row,$index}">
                            <img :src="row.skuDefaultImg" style="width:100px;height:100px"alt="">
                        </template>
                    </el-table-column>
                </el-table>
            </el-dialog>
        </el-card>
    </div>
</template>

<script setup lang="ts">
import {ref,watch,onBeforeUnmount} from 'vue'
//引入分类仓库
import categoryStore from '@/store/modules/category'
import { reqSpuList,reqSkuList,reqDeleteSpu } from '@/api/product/spu'
import type { HasSpuResponseData,Record, SpuData, SkuInfoData,SkuData } from '@/api/product/spu/type'
//引入子组件
import SpuForm from './spuForm.vue'
import SkuForm from './skuForm.vue'
import { ElMessage } from 'element-plus'
let category = categoryStore()
//场景数据
let scene = ref<number>(0) //0 显示已有SPU 1 显示添加或修改SPU 2 显示添加SKU
//分页器默认页码
let pageNo = ref<number>(1)
//每一页展示多少数据
let pageSize = ref<number>(3)
//存储已有SPU数据
let records = ref<Record>([])
let total = ref<number>(0)
//获取子组件实列SpuForm
let spu = ref<any>()
//获取子组件实列SkuForm
let sku = ref<any>()
//存储全部SKU数组
let skuArr = ref<SkuData[]>([])
let show = ref<boolean>(false)
//监听三级分类id变化
watch(()=>category.c3Id,()=>{
    //如果三级分类id存在，发送请求获取数据
    if(!category.c3Id){
        return
    }
    getHasSpu()
})
//获取三级分类下全部的spu
const getHasSpu = async (pager=1)=>{
    pageNo.value = pager
    let result:HasSpuResponseData = await reqSpuList(pageNo.value,pageSize.value,category.c3Id)
    if(result.code == 200){
        records.value = result.data.records
        total.value = result.data.total
    }
}
//添加spu按钮回调
const addSpu = ()=>{
    //切换场景
    scene.value = 1
    //点击添加SPU按钮
    spu.value.initAddSpu(category.c3Id)
}
//修改已有的SPU的按钮回调
const updateSpu = (row:SpuData)=>{
    //切换场景
    scene.value = 1
    //调用子组件实例方法获取完整已有的SPU数据
    spu.value.initHasSpuData(row)
}
//添加sku按钮回调
const addSku = (row:SpuData) => {
    //切换场景
    scene.value = 2
    //调用子组件方法初始化添加SKU数据
    sku.value.initSkuData(category.c1Id,category.c2Id,row)
}
//查看SKU列表数据
const findSku = async (row:SpuData)=>{
    let result:SkuInfoData = await reqSkuList((row.id as number))
    if(result.code == 200){
        skuArr.value = result.data
        //对话框显示
        show.value = true
    }
}
//删除已有spu
const deleteSpu = async (row:SpuData)=>{
    let result:any = await reqDeleteSpu(row.id as number)
    if(result.code == 200){
        ElMessage.success('删除成功')
        getHasSpu()
    }else{
        ElMessage.error('删除失败')
    }
}
//切换路由时清空数据
onBeforeUnmount(()=>{
    category.clearCategoryData()
})
</script>

<style scoped>

</style>
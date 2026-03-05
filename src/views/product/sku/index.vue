<template>
    <el-card>
        <el-table border style="margin: 10px 0;" :data="skuArr">
            <el-table-column label="序号" type="index" align="center" width="80px"></el-table-column>
            <el-table-column label="名称" show-overflow-tooltip width="200px" prop="skuName"></el-table-column>
            <el-table-column label="描述" show-overflow-tooltip width="200px" prop="skuDesc"></el-table-column>
            <el-table-column label="图片" width="200px">
                <template #="{row,$index}">
                    <img :src="row.skuDefaultImg" style="width: 100px; height: 100px;" alt="">
                </template>
            </el-table-column>
            <el-table-column label="价格" width="200px" prop="price"></el-table-column>
            <el-table-column label="重量" width="200px"prop=weight></el-table-column>
            <el-table-column label="操作" width="300px" fixed="right">
                <template #="{row,$index}">
                    <el-button type="primary" size="small" :icon="row.isSale==1?'Bottom':'Top'" @click="changeSale(row.id)"></el-button>
                    <el-button type="primary" size="small" icon="Edit" @click="updateSku"></el-button>
                    <el-button type="primary" size="small" icon="InfoFilled" @click="findSku(row)"></el-button>
                    <el-popconfirm :title="`确认删除${row.skuName}吗？`" width="250px"  @confirm="deleteSku(row.id)">
                        <template #reference>
                            <el-button type="primary" size="small" icon="Delete"></el-button>
                        </template>
                    </el-popconfirm>
                </template>
            </el-table-column>
        </el-table>
        <el-pagination
            v-model:current-page="pageNo"
            v-model:page-size="pageSize"
            :page-sizes="[10, 20, 30, 40]"
            :background="true"
            layout=" prev, pager, next, jumper,->, sizes, total"
            :total="total"
            @change="handler"
        />
        <!--抽屉组件-->
        <el-drawer v-model="drawer">
            <template #header>
                <h4>查看商品详情</h4>
            </template>
            <template #default>
                <el-row style="margin: 10px 0;">
                    <el-col :span="6">名称</el-col>
                    <el-col :span="18">{{ skuInfo.skuName }}</el-col>
                </el-row>
                <el-row style="margin: 10px 0;">
                    <el-col :span="6">描述</el-col>
                    <el-col :span="18">{{ skuInfo.skuDesc }}</el-col>
                </el-row>
                <el-row style="margin: 10px 0;">
                    <el-col :span="6">价格</el-col>
                    <el-col :span="18">{{ skuInfo.price }}</el-col>
                </el-row>
                <el-row style="margin: 10px 0;">
                    <el-col :span="6">平台属性</el-col>
                    <el-col :span="18">
                        <el-tag style="margin: 5px 5px;" v-for="item in skuInfo.skuAttrValueList" :key="item.id">{{ item.valueName }}</el-tag>
                    </el-col>
                </el-row>
                <el-row style="margin: 10px 0;">
                    <el-col :span="6">销售属性</el-col>
                    <el-col :span="18">
                        <el-tag style="margin: 5px 5px;" v-for="item in skuInfo.skuSaleAttrValueList" :key="item.id">{{ item.saleAttrValueName }}</el-tag>
                    </el-col>
                </el-row>
                <el-row style="margin: 10px 0;">
                    <el-col :span="6">商品图片</el-col>
                    <el-col :span="18">
                        <el-carousel :interval="4000" type="card" height="200px">
                            <el-carousel-item v-for="item in skuInfo.skuImageList" :key="item.id">
                                <img :src="item.imgUrl" alt="" style="width: 100%; height: 100%;">
                            </el-carousel-item>
                        </el-carousel>
                    </el-col>
                </el-row>
            </template>
            <template #footer>

            </template>
        </el-drawer>
    </el-card>
</template>

<script setup lang="ts">
import { ref,onMounted } from 'vue'
import { reqSkuList,reqOnSale,reqOffSale,reqSkuInfo,reqDeleteSku } from '@/api/product/sku'
import type { SkuResponseData, SkuData,SkuInfoData } from '@/api/product/sku/type'
import { ElMessage } from 'element-plus'
//分页器当前页码
let pageNo = ref<number>(1)
//每一页展示多少条数据
let pageSize = ref<number>(10)
let total = ref<number>(0)
let skuArr = ref<SkuData[]>([])
//控制抽屉显示与隐藏
let drawer = ref<boolean>(false)
let skuInfo = ref<SkuData>({})
//组件挂载就获取一次数据
onMounted(()=>{
    getSkulist()
})
//获取sku列表数据
const getSkulist = async (pager=1)=>{
    pageNo.value = pager
    let result:SkuResponseData = await reqSkuList(pageNo.value,pageSize.value)
    if(result.code == 200){
        skuArr.value = result.data.records
        total.value = result.data.total
    }
}
const handler = (num:number)=>{
    getSkulist(num)
}
//商品上架与下架按钮点击事件
const changeSale = async (row:SkuData)=>{
    //如果当前商品isSale==1说明商品为上架状态，更新为下架,else情况与之相反
    if(row.isSale==1){
        //下架操作
        let result = await reqOffSale(row.id as number)
        if(result.code == 200){
            ElMessage.success('下架成功')
        }
        getSkulist(pageNo.value)
    } else{
        //上架操作
        let result2 = await reqOnSale(row.id as number)
        if(result2.code == 200){
            ElMessage.success('上架成功')
        }
        getSkulist(pageNo.value)
    }
}
//更新已有SKU
const updateSku = () => {
    ElMessage.success('程序员在努力更新中')
}
//查看商品详情按钮回到
const findSku = async(row:SkuData) => {
    //抽屉展示出来
    drawer.value = true
    //获取当前商品的详情信息
    let result:SkuInfoData= await reqSkuInfo(row.id as number)
    //存储已有的SKU
    skuInfo.value = result.data
}
//删除已有SKU商品
const deleteSku = async(num:number)=>{
    let result:any = await reqDeleteSku(num)
    if(result.code == 200){
        ElMessage.success('删除成功')
        getSkulist(pageNo.value)
    } else{
        ElMessage.error('删除失败')
    }
}
</script>

<style scoped>
.el-carousel__item h3 {
  color: #475669;
  opacity: 0.75;
  line-height: 200px;
  margin: 0;
  text-align: center;
}

.el-carousel__item:nth-child(2n) {
  background-color: #99a9bf;
}

.el-carousel__item:nth-child(2n + 1) {
  background-color: #d3dce6;
}
</style>
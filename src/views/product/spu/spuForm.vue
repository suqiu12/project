<template>
    <el-form label-width="100px">
        <el-form-item label="SPU名称">
            <el-input placeholder="请输入SPU名称" v-model="SpuParams.spuName"></el-input>
        </el-form-item>
        <el-form-item label="SPU品牌">
            <el-select style="width:220px" v-model="SpuParams.tmId">
                <el-option v-for="(item,index) in AllTradeMark" :key="item.id" :label="item.tmName" :value="item.id"></el-option>
            </el-select>
        </el-form-item>
        <el-form-item label="SPU描述">
            <el-input type="textarea" placeholder="请输入SPU描述" v-model="SpuParams.description"></el-input>
        </el-form-item>
        <el-form-item label="SPU图片">
            <!--v-model:fileList展示默认图片
                action:上传图片的接口地址
                list-type:展示图片的格式
            -->
            <el-upload
                v-model:file-list="imgList"
                action="/api/admin/product/fileUpload"
                list-type="picture-card"
                :on-preview="handlePictureCardPreview"
                :on-remove="handleRemove"
                :headers="uploadHeaders"
            >
                <el-icon><Plus /></el-icon>
            </el-upload>

            <el-dialog v-model="dialogVisible">
                <img w-full :src="dialogImageUrl" alt="Preview Image" />
            </el-dialog>
        </el-form-item>
        <el-form-item label="SPU销售属性">
            <el-select style="width:220px" :placeholder="unSelectSaleAttr.length?`还未选择${unSelectSaleAttr.length}个`:'无'" v-model="saleAttrIdName">
                <el-option v-for="(item,index) in unSelectSaleAttr" :key="item.id" :label="item.name" :value="`${item.id}:${item.name}`"></el-option>
            </el-select>
            <el-button style="margin-left: 10px;" type="primary" size="default" icon="Plus" :disabled="!saleAttrIdName" @click="addSaleAttr">添加属性</el-button>
        </el-form-item>
        <!--table展示销售属性与属性值-->
        <el-table border style="margin: 10px 0;" :data="saleAttr">
            <el-table-column label="序号" type="index" align="center" width="80px"></el-table-column>
            <el-table-column label="销售属性名字" width="120px" prop="saleAttrName"></el-table-column>
            <el-table-column label="销售属性值">
                <!--row：即为当前SPU已有的销售属性对象-->
                <template #="{ row, $index }">
                    <el-tag
                        v-for="(item,index) in row.spuSaleAttrValueList" :key="item.id"
                        closable
                        :disable-transitions="false"
                        style="margin: 0 3px;"
                        @close="row.spuSaleAttrValueList.splice(index,1)"
                    >
                        {{ item.saleAttrValueName}}
                    </el-tag>
                    <el-input @blur="toLook(row)" v-model="row.saleAttrValue" v-if="row.flag==true" placeholder="请输入属性值" size="small" style="width: 120px;"></el-input>
                    <el-button v-else type="primary" size="small" icon="Plus" @click="toEdit(row)"></el-button>
                </template>
            </el-table-column>
            <el-table-column label="操作" width="120px">
                <template #="{row,$index}">
                    <el-button type="primary" size="small" icon="Delete" @click="saleAttr.splice($index,1)"></el-button>
                </template>
            </el-table-column>
        </el-table>
        <el-form-item>
            <el-button type="primary" size="default" @click="save" :disabled="!saleAttr.length">保存</el-button>
            <el-button type="primary" size="default" @click="cancel">取消</el-button>
        </el-form-item>
    </el-form>
</template>

<script setup lang="ts">
import type { SpuData,TradeMarkResponseData,SaleAttrResponseData,SpuHasImg,HasSaleAttrResponseData,TradeMark,SpuImg,SaleAttr,HasSaleAttr,SaleAttrValue} from '@/api/product/spu/type';
import { reqAllTradeMark, reqSpuImageList, reqSaleAttrList,reqAllSaleAttrList,reqAddOrUpdateSpu } from '@/api/product/spu';
import { ref,computed} from 'vue';
import { ElMessage } from 'element-plus';
import userUserStore from '@/store/modules/user'
const userStore = userUserStore()
let emit = defineEmits(['update:scene'])
//存储已有SPU数据
let AllTradeMark = ref<TradeMark[]>([])
//存储已有SPU图片数据
let imgList = ref<SpuImg[]>([])
//存储已有的销售属性数据
let saleAttr = ref<SaleAttr[]>([])
//存储已有的全部销售属性数据
let AllSaleAttr = ref<HasSaleAttr[]>([])
//存储已有的SPU对象
let SpuParams = ref<SpuData>({
    category3Id:0,
    description:'',
    spuName:'',
    tmId:'',
    spuImageList:[],
    spuSaleAttrList:[]
})
//控制对话框显示与隐藏
let dialogVisible = ref(false)
//存储预览图片地址
let dialogImageUrl = ref<string>('')
//存储还未选择的销售属性的id与属性名
let saleAttrIdName = ref<string>('')
//上传图片中携带的请求头，需要携带token
const uploadHeaders = ref({
    Token: userStore.token
})
//点击取消按钮
const cancel = () => {
    emit('update:scene', 0)
}
//子组件书写一个方法
const initHasSpuData = async (spu: SpuData) => {
    //存储已有的SPU对象，将来在模板中展示
    SpuParams.value = spu
    //spu即为父组件传过来的spu对象（不完整）
    //获取全部品牌数据
    let result:TradeMarkResponseData = await reqAllTradeMark()
    //获取某一品牌旗下的全部商品图片
    let result1:SpuHasImg = await reqSpuImageList(spu.id as number)
    //获取已有的SPU销售属性数据
    let result2:SaleAttrResponseData = await reqSaleAttrList(spu.id as number)
    //获取整个项目全部spu的销售属性
    let result3:HasSaleAttrResponseData = await reqAllSaleAttrList()
    //存储全部品牌数据
    AllTradeMark.value = result.data
    //存储全部商品图片
    imgList.value = result1.data.map(item => {
        return {
            name: item.imgName,
            url: item.imgUrl
        }
    })
    //存储已有的销售属性数据
    saleAttr.value = result2.data
    //存储全部销售属性数据
    AllSaleAttr.value = result3.data
}
//照片墙点击预览的回调
const handlePictureCardPreview = (file: any) => {
    //存储图片地址
    dialogImageUrl.value = file.url
    //显示预览的对话框
    dialogVisible.value = true
}
//照片墙删除图片的回调
const handleRemove = (file: any, fileList: any) => {
    // 根据删除的图片url，过滤掉imgList中对应的项
    imgList.value = imgList.value.filter(item => item.imgUrl !== file.url)
}
//计算出当前SPU还未选择的销售属性
const unSelectSaleAttr = computed(()=>{
    let unSelectAttr = AllSaleAttr.value.filter(item=>{
        return saleAttr.value.every(item1=>{
            return item.name !== item1.saleAttrName
        })
    })
    return unSelectAttr
})
//添加销售属性方法
const addSaleAttr = () => {
    const [baseSaleAttrId,saleAttrName] = saleAttrIdName.value.split(':')
    let newSaleAttr:any = {
        baseSaleAttrId,
        saleAttrName,
        spuSaleAttrValueList: []
    }
    //追加到数组中
    saleAttr.value.push(newSaleAttr)
    //清空收集的数据
    saleAttrIdName.value = ''
}
//属性值按钮回调
const toEdit = (row:SaleAttr)=>{
    //点击按钮input显示
    row.flag = true
    row.saleAttrValue = ''
}
//表单失去焦点事件回调
const toLook = (row:SaleAttr)=>{
    const {baseSaleAttrId,saleAttrValue} = row
    //整理成服务器需要的数据
    let newSaleAttrValue:SaleAttrValue = {
        baseSaleAttrId,
        saleAttrValueName: (saleAttrValue as string)
    }
    //非法情况判断
    if((saleAttrValue as string).trim() == ''){
        ElMessage({
            type: 'error',
            message: '属性值不能为空'
        })
        return
    }
    //判断属性值是否重复
    let repeat = row.spuSaleAttrValueList.find(item=>{
        return item.saleAttrValueName == row.saleAttrValue
    })
    if(repeat) {
        ElMessage({
            type: 'error',
            message: '属性值不能重复'
        })
        return
    }
    //追加新属性值对象
    row.spuSaleAttrValueList.push(newSaleAttrValue)
    //切换未查看模式
    row.flag = false
}
//保存按钮回调
const save = async ()=>{
    //整理参数,再发请求
    //1.照片墙
    SpuParams.value.spuImageList = imgList.value.map((item: any) => {
        return {
            imgName: item.name,
            imgUrl: (item.response && item.response.data) || item.url
        }
    })
    //2.整理销售属性数据
    SpuParams.value.spuSaleAttrList = saleAttr.value
    //3.发请求
    let result = await reqAddOrUpdateSpu(SpuParams.value)
    if(result.code == 200){
        ElMessage({
            type: 'success',
            message: SpuParams.value.id?'修改成功':'添加成功'
        })
        //通知父组件回到列表界面
        emit('update:scene', 0)
    } else {
        ElMessage({
            type: 'error',
            message: SpuParams.value.id?'修改失败':'添加失败'
        })
    }
}
//添加一个新的SPU初始化请求方法
const initAddSpu = async (c3Id:number)=>{
    //清空数据
    Object.assign(SpuParams.value, {
        category3Id: '',
        spuName: '',
        description: '',
        spuImageList: [],
        spuSaleAttrList: [],
        tmId: ''
    })
    //清空照片墙
    imgList.value = []
    //清空销售属性
    saleAttr.value = []
    saleAttrIdName.value = ''
    //收集三级id
    SpuParams.value.category3Id = c3Id
    //获取全部品牌数据
    let result:TradeMarkResponseData = await reqAllTradeMark()
    //获取整个项目全部spu的销售属性
    let result2:HasSaleAttrResponseData = await reqAllSaleAttrList()
    //存储数据
    AllTradeMark.value = result.data
    AllSaleAttr.value =  result2.data
}
//对外暴露方法
defineExpose({
    initHasSpuData,
    initAddSpu
})
</script>

<style scoped>

</style>
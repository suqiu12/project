<template>
    <div>
        <!--三级分类全局组件-->
        <Category :scene="scene"/>
        <el-card style="margin: 10px 0;">
            <div v-show="scene==0">
                <el-button type="primary" size="default" icon="Plus" :disabled="!category.c3Id" @click="addAttr">添加属性</el-button>
                <el-table border style="margin: 10px 0;" :data="attrArr">
                    <el-table-column label="序号" type="index" align="center" width="80px"></el-table-column>
                    <el-table-column label="属性名称" width="120px" prop="attrName"></el-table-column>
                    <el-table-column label="属性值名称">
                        <!--row：已有属性对象-->
                        <template #="{row,$index}">
                        <el-tag style="margin: 5px 5px;" v-for="(item,index) in row.attrValueList" :key="item.id" >{{item.valueName}}</el-tag>
                        </template>
                    </el-table-column>
                    <el-table-column label="操作" width="120px">
                        <template #="{row,$index}">
                            <!--row：已有属性对象-->
                            <el-button type="primary" size="small" icon="Edit" @click="updateAttr(row)"></el-button>
                            <el-popconfirm :title="`确定删除${ row.attrName}?`" width="200px" @confirm="deleteAttr(row.id)">
                                <template #reference>
                                    <el-button type="primary" size="small" icon="Delete"></el-button>
                                </template>
                            </el-popconfirm>
                        </template>
                    </el-table-column>
                </el-table>
            </div>
            <div v-show="scene==1">
                <!--展示添加属性与修改数据的结构-->
                <el-form :inline="true">
                    <el-form-item label="属性名称">
                        <el-input placeholder="请输入属性名称" v-model="attrParams.attrName"></el-input>
                    </el-form-item>
                </el-form>
                <el-button type="primary" size="default" icon="Plus" :disabled="!attrParams.attrName" @click="add">添加属性值</el-button>
                <el-button type="primary" size="default" @click="cancel">取消</el-button>
                <el-table border style="margin: 10px 0;" :data="attrParams.attrValueList">
                    <el-table-column width="80px" type="index" align="center"></el-table-column>
                    <el-table-column label="属性值名称">
                        <template #="{row,$index}">
                            <el-input :ref="(vc:any)=>inputArr[$index]=vc" v-show="row.flag" @blur="toLook(row,$index)" placeholder="请输入属性值名称" v-model="row.valueName"></el-input>
                            <div v-show="!row.flag" @click="toEdit(row,$index)">{{ row.valueName }}</div>
                        </template>
                    </el-table-column>
                    <el-table-column label="操作">
                        <template #="{row,$index}">
                            <el-button type="primary" size="small" icon="Delete" @click="attrParams.attrValueList.splice($index,1)"></el-button>
                        </template>
                    </el-table-column>
                </el-table>
                <el-button type="primary" size="default" @click="save" :disabled="!attrParams.attrValueList.length">保存</el-button>
                <el-button type="primary" size="default" @click="cancel">取消</el-button>
            </div>
        </el-card>
    </div>
</template>

<script setup lang="ts">
//获取分类仓库
import categoryStore from '@/store/modules/category';
let category = categoryStore();
//引入组合式API函数watch
import {watch, ref,reactive,nextTick, onBeforeUnmount } from 'vue';
//引入获取已有属性与属性值的接口
import { reqAttr,reqAddOrUpdateAttr,reqDeleteAttr } from '@/api/product/attr';
import type { AttrResponseData, Attr, AttrValue } from '@/api/product/attr/type';
import { ElMessage } from 'element-plus';

//存储已有属性与属性值
let attrArr = ref<Attr[]>([]);
//定义card组件内容切换变量
let scene = ref<number>(0); //0代表展示平台属性，1代表展示添加与修改属性结构
//收集新增属性数据
let attrParams = reactive<Attr>({
    attrName: '',//新增属性名字
    attrValueList:[ //新增属性值数组

    ],
    categoryId: '', //三级分类id
    categoryLevel: 3 //代表三级分类
})
//准备一个数组：将来存储对应组件实例：el-input
let inputArr = ref<any>([]);
//监听仓库三级分类id的变化
watch(() => category.c3Id, () => {
    //清空上次查询的属性值
    attrArr.value = [];
    //保证三级分类得有才能发请求
    if(!category.c3Id) {
        return
    }
    getAttr();
});
//获取已有属性与属性值方法
const getAttr = async () => {
    //获取分类的ID
    const {c1Id, c2Id, c3Id} = category;
    //获取已有属性与属性值
    let result:AttrResponseData = await reqAttr(c1Id, c2Id, c3Id);
    if(result.code === 200) {
        attrArr.value = result.data;
    }
}
//添加属性按钮回调
const addAttr = () => {
    //每一次点击先清空数据
    Object.assign(attrParams,{
        attrName: '',
        attrValueList:[ //新增属性值数组
],
        categoryId: category.c3Id, //三级分类id
        categoryLevel: 3
    }
    )
    //切换场景
    scene.value = 1;
}
//table表格修改已有属性按钮回调
const updateAttr = (row:Attr) => {
    //切换场景
    scene.value = 1;
    //将已有属性对象赋予attrParams
    Object.assign(attrParams,JSON.parse(JSON.stringify(row)));
}
const cancel = () => {
    //切换场景
    scene.value = 0;
}
//添加属性值按钮回调
const add = () => {
    attrParams.attrValueList.push({
        valueName: '', //新增属性值名字
        flag:true //控制每一个属性值的控制模式
    })
    //获取最后el-input聚焦
    nextTick(()=>{
        inputArr.value[attrParams.attrValueList.length-1].focus()
    })
}
//保存按钮回调
const save = async () => {
    //收集参数，发请求
    let result = await reqAddOrUpdateAttr(attrParams)
    if(result.code === 200) {
        //切换场景
        scene.value = 0;
        ElMessage({
            type: 'success',
            message: attrParams.id?'修改成功':'添加成功'
        })
        //重新获取已有属性与属性值
        getAttr();
    } else {
        ElMessage({
            type: 'error',
            message: attrParams.id?'修改失败':'添加失败'
        })
    }
}
//属性值表单失去焦点事件回调
const toLook = (row:AttrValue,$index:number) => {
    //异常情况的判断
    if(row.valueName.trim() === '') {
        //删除调用对应属性值为空的元素
        attrParams.attrValueList.splice($index, 1);
        ElMessage({
            type: 'error',
            message: '属性值不能为空'
        })
        return;
    }
    //判断属性值是否重复
    let repeat = attrParams.attrValueList.find((item)=>{
        //切记把当前失去焦点的属性值对象从当前数组中排除
        if(item != row){
            return item.valueName === row.valueName
        }
    })
    if(repeat) {
        ElMessage({
            type: 'error',
            message: '属性值不能重复'
        })
        return;
    }
    row.flag = false;
}
const toEdit = (row:AttrValue,$index:number) => {
    row.flag = true;
    //nextTick()作用：当页面上的元素被重新渲染之后，会执行回调函数
    nextTick(()=>{
        inputArr.value[$index].focus();
    })
}
//删除已有属性方法回调
const deleteAttr = async (attrId:number) => {
    //发送请求删除
    let result:any = await reqDeleteAttr(attrId)
    if(result.code == 200) {
        ElMessage({
            type: 'success',
            message: '删除成功'
        })
        //获取一次属性值
        getAttr()
    }else {
        ElMessage({
            type: 'error',
            message: '删除失败'
        })
    }
}
//切换路由时清空数据
onBeforeUnmount(()=>{
    category.clearCategoryData()
})
</script>

<style scoped>

</style>
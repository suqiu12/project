<template>
    <el-card>
        <el-form :inline="true">
            <el-form-item label="一级分类">
                <el-select :disabled="scene" style="width: 220px;" v-model="category.c1Id" @change="handler">
                    <!--label即为展示数据 value:即为select下拉菜单收集数据-->
                    <el-option v-for="(c1,index) in category.categoryList" :key="c1.id" :label="c1.name" :value="c1.id"></el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="二级分类">
                <el-select :disabled="scene" style="width: 220px;" v-model="category.c2Id" @change="handlers">
                    <el-option v-for="(c2,index) in category.categoryList2" :key="c2.id" :label="c2.name" :value="c2.id"></el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="三级分类">
                <el-select :disabled="scene" style="width: 220px;" v-model="category.c3Id">
                    <el-option v-for="(c3,index) in category.categoryList3" :key="c3.id" :label="c3.name" :value="c3.id"></el-option>
                </el-select>
            </el-form-item>
        </el-form>
    </el-card>
</template>

<script setup lang="ts">
//引入组件挂载方法
import { onMounted } from 'vue';
//引入分类相关仓库
import categoryStore from '@/store/modules/category';
let category = categoryStore();
//页面加载时获取一级分类数据
onMounted(() => {
    getc1();
})
//通知仓库获取一级分类数据
const getc1 = () => {
    category.getc1();
}
//一级分类下拉菜单的change事件(选中值的时候触发)
const handler = (value: number) => {
    //需要将二级、三级分类数据清空
    category.categoryList3 = []
    category.c2Id = ''
    category.c3Id = ''
    //通知仓库获取二级分类数据
    category.getc2(value);
}
//二级分类下拉菜单的change事件(选中值的时候触发)
const handlers = (value: number) => {
    //需要将三级分类数据清空
    category.c3Id = ''
    //通知仓库获取三级分类数据
    category.getc3(value);
}
//接收父组件传来的scene
defineProps(['scene'])
</script>

<style scoped>

</style>
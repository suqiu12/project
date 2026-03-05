//商品分类全局组件小仓库
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { reqC1, reqC2, reqC3} from '@/api/product/attr'
import type { CategoryResponseData } from '@/api/product/attr/type'
const categoryStore = defineStore('category',() => {
    //存储一级分类数据
    let categoryList = ref<any>([])
    //存储一级分类的id
    let c1Id = ref<number|string>('')
    //存储一级分类下对应的二级分类数据
    let categoryList2 = ref<any>([])
    //存储二级分类的id
    let c2Id = ref<number|string>('')
    //存储二级分类下对应的三级分类数据
    let categoryList3 = ref<any>([])
    //存储三级分类的id
    let c3Id = ref<number|string>('')
    const getc1 = async () => {
        //发请求获取一级分类数据
        let result:CategoryResponseData = await reqC1()
        if (result.code == 200) {
            categoryList.value = result.data
        }
    }
    const getc2 = async (id:number|string) => {
        //发请求获取二级分类数据
        c1Id.value = id
        let result:CategoryResponseData = await reqC2(c1Id.value)
        if (result.code == 200) {
            categoryList2.value = result.data
        }
    }
    const getc3 = async (id:number|string) => {
        c2Id.value = id
        let result:CategoryResponseData = await reqC3(c2Id.value)
        if (result.code == 200) {
            categoryList3.value = result.data
        }
    }
    // 新增：清空所有分类数据的方法
    const clearCategoryData = () => {
        categoryList.value = [];    // 清空一级分类列表
        c1Id.value = '';            // 清空一级分类ID
        categoryList2.value = [];   // 清空二级分类列表
        c2Id.value = '';            // 清空二级分类ID
        categoryList3.value = [];   // 清空三级分类列表
        c3Id.value = '';            // 清空三级分类ID
    }
    return { categoryList,getc1,c1Id,getc2,categoryList2,c2Id,getc3,categoryList3,c3Id,clearCategoryData }
})
export default categoryStore
<template>
    <div>
        <el-table :data="menuList" style="width: 100%; margin-bottom: 20px" row-key="id" border>
            <el-table-column label="名称" prop="name"></el-table-column>
            <el-table-column label="权限值" prop="code"></el-table-column>
            <el-table-column label="修改时间" prop="updateTime"></el-table-column>
            <el-table-column label="操作">
                <template #="{row,$index}">
                    <el-button @click="addPermission(row)" type="primary" size="small" :disabled="row.level==4">{{ row.level==3? '添加功能': '添加菜单'}}</el-button>
                    <el-button @click="updatePermission(row)" type="primary" size="small" :disabled="row.level==1">编辑</el-button>
                    <el-popconfirm :title="`确认删除${row.name}?`" width="250px" @confirm="removeMenu(row.id)">
                        <template #reference>
                            <el-button type="primary" size="small" :disabled="row.level==1">删除</el-button>
                        </template>
                    </el-popconfirm>
                </template>
            </el-table-column>
        </el-table>
        <!--对话框组件：添加或者更新已有的菜单结构-->
        <el-dialog v-model="dialogFormVisible" :title="menuData.id?'更新菜单':'添加菜单'">
            <!--表单组件-->
            <el-form label-width="80px">
                <el-form-item label="名称">
                    <el-input placeholder="请输入菜单名称" v-model="menuData.name"></el-input>
                </el-form-item>
                <el-form-item label="权限值">
                    <el-input placeholder="请输入权限值" v-model="menuData.code"></el-input>
                </el-form-item>
            </el-form>
            <template #footer>
                <div class="dialog-footer">
                <el-button @click="dialogFormVisible = false">取消</el-button>
                <el-button type="primary" @click="save">确定</el-button>
                </div>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import  { ref,onMounted,reactive } from 'vue'
//引入接口
import {reqAllPermission,reqAddOrUpdateMenu,reqRemoveMenu} from '@/api/acl/menu'
import type { ResponseMenuData,Permission,MenuParams } from '@/api/acl/menu/type';
import { ElMessage } from 'element-plus'

//存储所有菜单数据
let menuList = ref<Permission[]>([])
//控制对话框显示隐藏
let dialogFormVisible = ref(false)
//携带的参数
let menuData = reactive<MenuParams>({
    code: '',
    name: '',
    pid: '',
    level: '',
})

//组件挂载
onMounted(()=>{
    getPermission()
})

//获取所有菜单数据
const getPermission = async () => {
    //发请求获取数据
    let result:ResponseMenuData = await reqAllPermission()
    if(result.code == 200){
        //存储数据
        menuList.value = result.data
    }
}
//添加菜单按钮回调
const addPermission = async (row:Permission) => {
    //清空数据
    Object.assign(menuData,{code:'',name:'',pid:'',level:'',id:''})
    //显示对话框
    //显示对话框
    dialogFormVisible.value = true
    //收集新增的菜单的level
    menuData.level = row.level + 1
    //给谁新增子菜单
    menuData.pid = row.id as number
}
//编辑按钮回调
const updatePermission = (row:Permission) => {
    //显示对话框
    dialogFormVisible.value = true
    //收集数据
    Object.assign(menuData,row)
}
//确定按钮回调
const save = async () => {
    let result = await reqAddOrUpdateMenu(menuData)
    if(result.code == 200){
        //关闭对话框
        dialogFormVisible.value = false
        //提示
        ElMessage.success(menuData.id?'更新成功':'添加成功')
        //刷新列表
        getPermission()
    }
}//删除按钮回调
const removeMenu = async (id:number) => {
    let result = await reqRemoveMenu(id)
    if(result.code == 200){
        ElMessage.success('删除成功')
        //刷新列表
        getPermission()
    }
}
</script>

<style scoped>

</style>
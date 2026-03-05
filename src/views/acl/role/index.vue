<template>
    <div>
        <el-card>
            <el-form :inline="true" class="form">
                <el-form-item label="职位搜索">
                    <el-input placeholder="请输入搜索职位关键字" v-model="keywords"></el-input>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" size="default" @click="searchword":disabled="!keywords.trim()">搜索</el-button>
                    <el-button type="primary" size="default" @click="reSet">重置</el-button>
                </el-form-item>
            </el-form>
        </el-card>
        <el-card style="margin: 10px 0;">
            <el-button type="primary" size="default" icon="Plus" @click="addRole">添加职位</el-button>
            <el-table border style="margin: 10px 0;" :data="allRole">
                <el-table-column type="index" align="center" label="#"></el-table-column>
                <el-table-column label="ID" align="center" prop="id"></el-table-column>
                <el-table-column label="职位名称" align="center" show-overflow-tooltip prop="roleName"></el-table-column>
                <el-table-column label="创建时间" align="center" show-overflow-tooltip prop="createTime"></el-table-column>
                <el-table-column label="更新时间" align="center" show-overflow-tooltip prop="updateTime"></el-table-column>
                <el-table-column label="操作" width="300px" align="center">
                    <template #default="{ row }">
                        <el-button type="primary" size="small" icon="User" @click="setPermission(row)">分配权限</el-button>
                        <el-button type="primary" size="small" icon="Edit" @click="updateRole(row)">编辑</el-button>                        
                        <el-popconfirm :title="`确定删除${row.roleName}吗?`" width="250px" @confirm="removeRole(row.id)">
                            <template #reference>
                                <el-button type="primary" size="small" icon="Delete">删除</el-button>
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
                layout=" prev, pager, next, jumper, ->, sizes, total"
                :total="total"
                @change="getHasRole"
            />
        </el-card>
        <!--添加职位与更新已有职位结构-->
        <el-dialog v-model="dialogVisible" :title="RoleParams.id?'更新职位':'添加职位'">
            <el-form :model="RoleParams" :rules="rules" ref="form">
                <el-form-item label="职位名称" prop="roleName">
                    <el-input placeholder="请输入职位名称" v-model="RoleParams.roleName"></el-input>
                </el-form-item>
            </el-form>
            <template #footer>
            <div class="dialog-footer">
                <el-button type="primary" @click="dialogVisible = false">取消</el-button>
                <el-button type="primary" @click="save">确定</el-button>
            </div>
            </template>
        </el-dialog>
        <!--抽屉组件:分配职位的菜单权限与按钮的权限-->
        <el-drawer v-model="drawer">
            <template #header>
                <h4>分配权限</h4>
            </template>
            <template #default>
                <!--树形控件-->
                <el-tree
                    style="max-width: 600px"
                    :data="menuArr"
                    show-checkbox
                    node-key="id"
                    default-expand-all
                    :default-checked-keys="selectArr"
                    :props="defaultProps"
                    ref="tree"
                />
            </template>
            <template #footer>
                <div style="flex: auto">
                    <el-button type="primary" @click="drawer = false">取消</el-button>
                    <el-button type="primary" @click="handler">确定</el-button>
                </div>
            </template>
        </el-drawer>
    </div>
</template>

<script setup lang="ts">
import { ref,onMounted,reactive,nextTick } from 'vue'
import { reqAllRoleList,reqAddAndUpdateRole,reqAllMenuList,reqSetPermission,reqDeleteRole } from '@/api/acl/role'
import type { RoleResponseData,RoleData,MenuResponseData,MenuData, MenuList } from '@/api/acl/role/type'
import useSettingStore from '@/store/modules/setting'
import { ElMessage } from 'element-plus'
//当前页码
let pageNo = ref(1)
//每页显示条数
let pageSize = ref(10)
//搜索职位关键字
let keywords = ref<string>('')
//存储全部已有职位
let allRole = ref<RoleData[]>([])
//职位总个数
let total = ref<number>(0)
//仓库实例
let settingStore = useSettingStore()
//控制对话框显示与隐藏
let dialogVisible = ref<boolean>(false)
//收集新增岗位数据
let RoleParams = reactive<RoleData>({
    roleName:'',
})
//获取form组件实例
let form =ref<any>()
//控制抽屉显示与隐藏
let drawer = ref<boolean>(false)
//存储用户权限
let menuArr = ref<MenuList>([])
const defaultProps = {
  children: 'children',
  label: 'name',
}
//准备一个数组:存储所有被选中的节点ID（四级的ID）
let selectArr = ref<number[]>([])
//获取tree组件实例
let tree = ref<any>()

//组件挂载就获取数据
onMounted(() => {
    getHasRole()
})
//获取职位请求
const getHasRole = async (pager=1) => {
    pageNo.value = pager
    let result: RoleResponseData = await reqAllRoleList(pageNo.value, pageSize.value,keywords.value)
    if (result.code == 200) {
        allRole.value = result.data.records
        total.value = result.data.total
    }
}
//搜索按钮回调
const searchword = () => {
    getHasRole()
    keywords.value = ''
}
//重置按钮回调
const reSet = () => {
    settingStore.refresh = !settingStore.refresh
}
//添加职位按钮回调
const addRole = () => {
    //对话框显示
    dialogVisible.value = true
    //清空数据
    Object.assign(RoleParams, {
        roleName:'',
        id:0
    })
    nextTick(() => {
        form.value.clearValidate('roleName')
    })
}
//更新职位按钮回调
const updateRole = (row: RoleData) => {
    //对话框显示
    dialogVisible.value = true
    //存储已有职位
    Object.assign(RoleParams, row)
    nextTick(() => {
        form.value.clearValidate('roleName')
    })
}
//自定义校验规则方法
const validateRoleName = (rule: any, value: any, callback: any) => {
    if (value.length >=2 && value.length <= 10) {
        callback()
    } else {
        callback(new Error('职位名称2-10个字符'))
    }
}
//职位相关校验规则
const rules = {
    roleName:[
        { required: true, trigger: 'blur',validator: validateRoleName },
    ]
}
//确定按钮回调
const save = async () => {
    //表格校验通过后再发请求
    await form.value.validate()
    let result:any = await reqAddAndUpdateRole(RoleParams)
    if (result.code == 200) {
        ElMessage.success(RoleParams.id?'更新成功':'添加成功')
        //关闭对话框
        dialogVisible.value = false
        //再次获取已有职位
        getHasRole(RoleParams.id?pageNo.value:1)
    } else {
        ElMessage.error(RoleParams.id?'更新失败':'添加失败')
    }
}
//分配权限按钮回调
const setPermission = async (row: RoleData) => {
    //抽屉显示
    drawer.value = true
    //收集当前要分配权限数据
    Object.assign(RoleParams, row)
    //发请求获取当前职位权限数据
    let result:MenuResponseData = await reqAllMenuList((RoleParams.id as number))
    if (result.code == 200) {
        menuArr.value = result.data
        selectArr.value = filterSelectArr(menuArr.value,[])
    }
}
const filterSelectArr = (allData:any,initArr:any) => {
    allData.forEach((item:any) => {
        if(item.children && item.children.length == 4){
            initArr.push(item.id)
        }
        if (item.children && item.children.length > 0){
            filterSelectArr(item.children,initArr)
        }
    })
    return initArr
}
//抽屉确定按钮回调
const handler = async () => {
    //职位ID
    const roleId = RoleParams.id as number
    //选择节点ID
    let arr = tree.value.getCheckedKeys()
    //半选节点ID
    let arr1 = tree.value.getHalfCheckedKeys()
    let permissionId = arr.concat(arr1)
    //下发权限
    let result = await reqSetPermission(roleId,permissionId)
    if (result.code == 200) {
        //抽屉关闭
        drawer.value = false
        ElMessage.success('分配权限成功')
        window.location.reload()
    }
}
//删除已有职位
const removeRole = async (id:number) => {
    let result = await reqDeleteRole(id)
    if (result.code == 200) {
        ElMessage.success('删除成功')
        //获取所有职位
        getHasRole(allRole.value.length>1?pageNo.value:pageNo.value-1)
}
}
</script>

<style scoped>
.form {
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 50px;
}
</style>
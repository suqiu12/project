<template>
  <div>
    <el-card style="height: 80px;">
        <el-form :inline="true" class="form">
            <el-form-item label="用户名：">
                <el-input placeholder="请输入搜索用户名" v-model="keyword" ></el-input>
            </el-form-item>
            <el-form-item>
                <el-button type="primary" size="default" :disabled="!keyword.trim()" @click="searchWord">搜索</el-button>
                <el-button type="primary" size="default" @click="reset">重置</el-button>
            </el-form-item>
        </el-form>
    </el-card>
    <el-card style="margin: 10px 0;">
        <el-button type="primary" size="default" @click="addUser"> 添加用户</el-button>
        <el-button type="primary" size="default" :disabled="!deleteIdArr" @click="deleteSelectUser"> 批量删除</el-button>
        <!--table展示用户信息-->
        <el-table style="margin: 10px 0;" border :data="userArr" @selection-change="selectChange">
            <el-table-column type="selection" align="center"></el-table-column>
            <el-table-column label="#" align="center" type="index"></el-table-column>
            <el-table-column label="ID" align="center" prop="id"></el-table-column>
            <el-table-column label="用户名字" align="center" prop="username"></el-table-column>
            <el-table-column label="用户名称" align="center" prop="name"></el-table-column>
            <el-table-column label="用户角色" align="center" prop="roleName"></el-table-column>
            <el-table-column label="创建时间" align="center" prop="createTime" show-overflow-tooltip></el-table-column>
            <el-table-column label="更新时间" align="center" prop="updateTime" show-overflow-tooltip></el-table-column>
            <el-table-column label="操作" width="300px" align="center">
                <template #="{row,$index}">
                    <el-button type="primary" size="small" icon="User" @click="setRole(row)">分配角色</el-button>
                    <el-button type="primary" size="small" icon="Edit" @click="updateUser(row)">编辑</el-button>
                    <el-popconfirm :title="`确定删除${row.username}?`" width="250px" @confirm="reqDeleteUser(row.id)">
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
            :page-sizes="[5, 7, 9, 11]"
            :background="true"
            layout=" prev, pager, next, jumper,->, sizes, total"
            :total="total"
            @change="getUserInfo"
        />
    </el-card>
    <!--抽屉结构：添加和修改用户信息-->
    <el-drawer v-model="drawer" >
    <template #header>
      <h4>{{userParams.id?'更新用户':'添加用户' }}</h4>
    </template>
    <template #default>
        <el-form :model="userParams" :rules="rules" ref="formRef">
            <el-form-item label="用户姓名" prop="username">
                <el-input placeholder="请输入用户姓名" v-model="userParams.username"></el-input>
            </el-form-item>
            <el-form-item label="用户呢称" prop="name">
                <el-input placeholder="请输入用户昵称" v-model="userParams.name"></el-input>
            </el-form-item>
            <el-form-item label="用户密码" prop="password" v-if="!userParams.id">
                <el-input placeholder="请输入用户密码" v-model="userParams.password"></el-input>
            </el-form-item>
        </el-form>
    </template>
    <template #footer>
        <div style="flex: auto">
            <el-button type="primary" @click="cancel">取消</el-button>
            <el-button type="primary" @click="save">确定</el-button>
        </div>
    </template>
  </el-drawer>
  <!--抽屉结构：用于某一个已有账号进行角色分配-->
  <el-drawer v-model="drawer2">
    <template #header>
      <h4>分配角色</h4>
    </template>
    <template #default>
        <el-form>
            <el-form-item label="用户姓名">
                <el-input v-model="userParams.username" disabled></el-input>
            </el-form-item>
            <el-form-item label="职位列表">
                <el-checkbox v-model="checkAll" :indeterminate="isIndeterminate" @change="handelecheckAll">全选</el-checkbox>
                <!--显示职位复选框-->
                <el-checkbox-group v-model="userRole" @change="handleCheckedCitiesChange">
                    <el-checkbox v-for="(role,index) in allRole" :key="index" :label="role">{{ role.roleName }}</el-checkbox>
                </el-checkbox-group>
            </el-form-item>
        </el-form>
    </template>
    <template #footer>
      <div style="flex: auto">
        <el-button @click="drawer2 = false">取消</el-button>
        <el-button type="primary" @click="confirm">确定</el-button>
      </div>
    </template>
  </el-drawer>
  </div>
</template>

<script setup lang="ts">
import { ref,onMounted, reactive,nextTick } from 'vue'
import { reqUserInfo,reqAddOrUpdateUser,reqRole,reqSetRole,reqDeleteUser,reqDeleteAllUser } from '@/api/acl/user'
import type { UserResponseData,Records, UserData,AllRoleResponseData, AllRole,SetRoleData } from '@/api/acl/user/type'
import { ElMessage } from 'element-plus'
// 新增：引入用户仓库和路由
import userUserStore from '@/store/modules/user'
import useSettingStore from '@/store/modules/setting'
import router from '@/router'

//默认页码
let pageNo = ref<number>(1)
//每页显示条数
let pageSize = ref<number>(5)
//用户总个数
let total = ref<number>(0)
//存储全部用户数组
let userArr = ref<Records>([])
//抽屉的显示与隐藏
let drawer = ref<boolean>(false)
//控制分配角色抽屉的显示与隐藏
let drawer2 = ref<boolean>(false)
//收集用户信息
let userParams = reactive<UserData>({
    username:'',
    name:'',
    password:''
})
// 新增：保存要修改的用户「原始用户名」（修改前的用户名）
let currentUsername = ref<string>('')
//获取form组件实例
let formRef = ref<any>()
// 新增：获取用户仓库实例
const userStore = userUserStore()
// 全选框的选中状态（初始未选中）
let checkAll = ref(false)
//全选框的选中状态（半选中）
const isIndeterminate = ref(true)
//存储全部职位数据
let allRole = ref<AllRole>([])
//当前用户已有的职位
let userRole = ref<AllRole>([])
//存储批量删除的用户id
let deleteIdArr = ref<UserData[]>([])
//收集用户输入的关键字
let keyword = ref<string>('')
//获取设置仓库实例
let settingStore = useSettingStore()
//一挂载就获取全部数据
onMounted(()=>{
    getUserInfo()
})

//获取用户数据
const getUserInfo = async (pager=1)=>{
    //收集当前页码
    pageNo.value = pager
    let result:UserResponseData = await reqUserInfo(pageNo.value,pageSize.value,keyword.value)
    if(result.code==200){
        userArr.value = result.data.records
        total.value = result.data.total
    }
}

//添加用户按钮点击事件
const addUser = ()=>{
    //显示抽屉
    drawer.value = true
    //清空数据
    Object.assign(userParams,{
        username:'',
        name:'',
        password:'',
        id:0
    })
    // 新增：清空原始用户名
    currentUsername.value = ''
    //清除表单校验错误信息
    nextTick(()=>{
        formRef.value.resetFields()
    })
}

//更新用户信息
const updateUser = (row:UserData)=>{
    //显示抽屉
    drawer.value = true
    //存储收集已有信息
    Object.assign(userParams,row)
    // 新增：保存「修改前的原始用户名」（用于判断是否是当前登录用户）
    currentUsername.value = (row.username as string)
    //清除表单校验错误信息
    nextTick(()=>{
        formRef.value.clearValidate('username')
        formRef.value.clearValidate('name')
    })
}

//保存按钮回调
const save = async ()=>{
    try {
        //点击保存时保证表单验证通过，再发请求
        await formRef.value.validate()
        //保存按钮：添加新用户或者更新已有用户信息
        let result:any = await reqAddOrUpdateUser(userParams)
        if(result.code==200){
            //关闭抽屉
            drawer.value = false
            // 标记是否是修改当前登录用户的用户名
            const isModifySelf = userParams.id && currentUsername.value === userStore.username
            
            if(isModifySelf){
                // 1. 提示用户名已修改，需重新登录
                ElMessage.success('用户名已修改，请使用新用户名重新登录')
                // 2. 清空登录状态（同步执行，确保状态清空）
                await userStore.userLogout()
                // 3. 强制跳转到登录页（replace避免返回按钮回到修改页）
                router.replace({ path: '/login' })
                // 退出后续逻辑，无需重新获取列表
                return
            } else {
                // 不是修改自己，正常提示
                ElMessage.success(userParams.id?'更新成功':'添加成功')
                //重新获取用户数据
                getUserInfo(userParams.id?pageNo.value:1)
            }
        } else {
            //关闭抽屉
            drawer.value = false
            ElMessage.error(userParams.id?'更新失败':'添加失败')
        }
    } catch (error) {
        // 捕获表单验证失败/请求失败的异常
        ElMessage.error('操作失败，请重试')
        console.error('保存失败：', error)
    }
}
//取消按钮回调
const cancel = ()=>{
    //关闭抽屉
    drawer.value = false
    // 新增：清空原始用户名
    currentUsername.value = ''
}

//校验用户名字的回调函数
const validatorUsername = (rule:any,value:any,callback:any)=>{
    if(value.trim().length>=5 && value.trim().length<=10){
        callback()
    } else {
        callback(new Error('用户名长度在5到10之间'))
    }
}

//校验用户昵称的回调函数
const validatorname = (rule:any,value:any,callback:any)=>{
    if(value.trim().length>=5 && value.trim().length<=10){
        callback()
    } else {
        callback(new Error('用户昵称长度在5到10之间'))
    }
}

//校验用户密码的回调函数
const validatorpassword = (rule:any,value:any,callback:any)=>{
    if(value.trim().length>=5 && value.trim().length<=10){
        callback()
    } else {
        callback(new Error('用户密码长度在5到10之间'))
    }
}

//表单校验的规则对象
const rules = {
    //用户名字
    username:[{required:true,trigger:'blur',validator:validatorUsername},],
    //用户昵称
    name:[{required:true,trigger:'blur',validator:validatorname},],
    //用户密码
    password:[{required:true,trigger:'blur',validator:validatorpassword},]
}
//分配角色按钮回调
const setRole = async (row:UserData)=>{
    //存储已有用户信息
    Object.assign(userParams,row)
    //获取全部职位数据
    let result:AllRoleResponseData = await reqRole((userParams.id as number))
    if(result.code == 200){
        //存储全部职位数据
        allRole.value = result.data.allRolesList
        //存储已有职位数据
        userRole.value = result.data.assignRoles
        //抽屉显示
        drawer2.value = true
    }
}
//全选复选框的change事件
const handelecheckAll = (val:boolean)=>{
    //val:true/false
    userRole.value = val?allRole.value:[]
    isIndeterminate.value = false
}
const handleCheckedCitiesChange = (value: string[]) => {
    //顶部复选框勾选数据
    checkAll.value = value.length === allRole.value.length
    isIndeterminate.value = value.length !== allRole.value.length
}
//分配职位确定按钮回调
const confirm = async ()=>{
    //收集参数
    let data:SetRoleData = {
        userId:userParams.id as number,
        roleIdList:(userRole.value.map(item=>item.id)as number[])
    }
    //分配用户职位
    let result:any = await reqSetRole(data)
    if(result.code == 200){
        ElMessage.success('分配成功')
        //关闭抽屉
        drawer2.value = false
        getUserInfo(pageNo.value)
    }
}
//删除某一个用户
const deleteUser = async (userId:number)=>{
    let result:any = await reqDeleteUser(userId)
    if(result.code == 200){
        ElMessage.success('删除成功')
        //重新获取用户列表
        getUserInfo(userArr.value.length>1?pageNo.value:pageNo.value-1)
    }
}
//复选框勾选触发事件
const selectChange = (val: any)=>{
    deleteIdArr.value = val
}
//批量删除按钮回调
const deleteSelectUser = async ()=>{
    //整理批量删除参数
    let idsList:any = deleteIdArr.value.map(item=>{
        return item.id
    })
    //批量删除请求
    let result:any = await reqDeleteAllUser(idsList)
    if(result.code == 200){
        ElMessage.success('批量删除成功')
        //重新获取用户列表
        getUserInfo(userArr.value.length>1?pageNo.value:pageNo.value-1)
    }
}
//搜索按钮回调
const searchWord = async ()=>{
    //获取搜索框的值
    getUserInfo()
    keyword.value = ''
}
//重置按钮回调
const reset = ()=>{
    settingStore.refresh = !settingStore.refresh
}
</script>

<style scoped>
.form{
    display: flex;
    justify-content: space-between;
    align-items: center;
}
</style>
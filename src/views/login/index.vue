<template>
    <div class="login_container">
        <el-row>
            <el-col :span="12" :xs="0"></el-col>
            <el-col :span="12" :xs="24">
                <el-form class="login_form" :model="loginForm" :rules="rules" ref="loginForms">
                    <h1>HELLO</h1>
                    <h2>欢迎来到xx平台</h2>
                    <el-form-item prop="username">
                        <el-input placeholder="请输入用户名" :prefix-icon="User" v-model="loginForm.username"></el-input>
                    </el-form-item>
                    <el-form-item prop="password">
                        <el-input type="password" placeholder="请输入密码" :prefix-icon="Lock" v-model="loginForm.password" show-password></el-input>
                    </el-form-item>
                    <el-form-item>
                        <el-button :loading="loading" class="login_btn" type="primary" size="default" @click="login">登录</el-button>
                    </el-form-item>
                </el-form>
            </el-col>
        </el-row>
    </div>
</template>

<script setup lang="ts">
import { User, Lock} from '@element-plus/icons-vue'
import { reactive, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
//引入用户相关的小仓库
import useUserStore from '@/store/modules/user'
import { ElNotification } from 'element-plus'
//引入获取当前时间的函数
import { getTime } from '@/utils/time'
//定义变量控制按钮加载效果
let loading=ref(false)
let userStore=useUserStore()
//获取路由器
let router=useRouter()
let route=useRoute()
//获取el-form组件
let loginForms=ref()
//收集账号与密码的数据
let loginForm=reactive({
    username:'admin',
    password:'111111'
})
//登录按钮回调
const login= async () => {
    //保证全部表单校验通过后再发请求
    await loginForms.value.validate()
    //开启按钮加载效果
    loading.value=true
    //点击登录后通知仓库发请求
    //请求成功展示数据，失败弹出登录失败信息
    try{
        await userStore.userLogin(loginForm)
        //编程式导航跳转首页
        //判断登录的时候路由路径中是否有query参数，如果有则跳到query参数指定的地址，否则跳到首页
        let redirect:any = route.query.redirect
        router.push({ path:redirect || '/' })
        //登录成功提示信息
        ElNotification({
            type:'success',
            message:'欢迎回来',
            title:`HI,${getTime()}`
        })
        //关闭按钮加载效果
        loading.value=false
    }catch(error){
        //失败处理
        loading.value=false
        ElNotification({
            type:'error',
            message:(error as Error).message
        })
    }
}
//自定义校验规则函数
const validateUsername=(rule:any,value:any,callback:any)=>{
    if(value.length>=5&&value.length<=10){
        callback()
    }else{
        callback(new Error('请输入5-10位数字账号'))
    }
}
const validatePassword=(rule:any,value:any,callback:any)=>{
    if(value.length>=6&&value.length<=12){
        callback()
    }else{
        callback(new Error('请输入6-12位密码'))
    }
}

//定义表单校验的对象
const rules=reactive({
    username:[
        // {required:true,message:'请输入账号',trigger:'blur'},
        // {min:3,max:12,message:'账号长度在3-12之间',trigger:'change'}
        {trigger:'change',validator:validateUsername}
    ],
    password:[
        // {required:true,message:'请输入密码',trigger:'blur'},
        // {min:6,max:12,message:'密码长度在6-12之间',trigger:'change'}
        {trigger:'change',validator:validatePassword}
    ]
})
</script>

<style scoped lang="scss">
.login_container {
    width: 100%;
    height: 100vh;
    background:url('@/assets/images/bgr.jpeg') no-repeat;
    background-size: cover;
    .login_form {
        position: relative;
        width: 80%;
        top:30vh;
        padding: 40px;
        h1{
            color:white;
            font-size: 40px;
        }
        h2{
            font-size: 20px;
            color: white;
            margin:20px 0;
        }
        .login_btn {
            width: 100%;
        }
    }
}
</style>
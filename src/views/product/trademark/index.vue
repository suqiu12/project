<template>
    <div>
        <el-card>
        <!--卡片顶部添加品牌按钮-->
        <el-button type="primary" size="default" icon="Plus" @click="addTrademark">添加品牌</el-button>
        <!--表格:展示已有品牌组件-->
        <!--
            table:
            border:是否带有纵向边框
            table-column:
            label:显示的标题
            width:列宽
            align:对齐方式
        -->
        <el-table style="margin: 10px 0;" border :data="trademarkList">
            <!--table-column:默认展示数据用div-->
            <el-table-column label="序号" width="80px" align="center" type="index"></el-table-column>
            <el-table-column label="品牌名称" align="center">
                <template #="{row,$index}">
                    <pre>{{row.tmName}}</pre>
                </template>
            </el-table-column>
            <el-table-column label="品牌Logo" align="center" >
                <template #="{row,$index}">
                    <img :src="row.logoUrl" style="width: 100px; height: 100px;" alt="图片无法显示">
                </template>
            </el-table-column>
            <el-table-column label="品牌操作" align="center">
                <template #="{row,$index}">
                    <el-button type="primary" size="small" icon="Edit" @click="updateTrademark(row)"></el-button>
                    <el-popconfirm :title="`您确定要删除${row.tmName}?`" width="250px" icon="Delete" @confirm="removeTrademark(row.id)">
                        <template #reference>
                            <el-button type="primary" size="small" icon="Delete"></el-button>
                        </template>
                    </el-popconfirm>
                </template>
            </el-table-column>
        </el-table>
        <!--分页器
            pagination:
             v-model:current-page:设置当前页码数
             v-model:page-size:设置每页数量
             :page-sizes:设置每页显示个数选择器的选项设置
             layout:组件布局
             :total:数据总数
             size-change和current-change事件现在已经可以只用一个change事件来代替，最新写法这是，效果一致
        -->
        <div>
            <el-pagination
                v-model:current-page="pageNo"
                v-model:page-size="pageSize"
                :page-sizes="[3, 5, 7, 9]"
                :background="true"
                layout="prev, pager, next, jumper, ->,sizes, total"
                :total="total"
                @change="getHasTradeMark"
            />
        </div>
        </el-card>
        <!--对话框组件：在添加品牌与修改已有品牌的业务时候使用结构-->
        <!--
            v-model:控制对话框显示与隐藏
            title:对话框标题
            width:对话框宽度
            before-close:关闭对话框的回调函数
        -->
        <el-dialog v-model="dialogFormVisible" :title="trademarkparams.id?'修改品牌':'添加品牌'" @close="handleDialogClose">
            <el-form style="width: 80%" :model="trademarkparams" :rules="rules" ref="formRef">
                <el-form-item label="品牌名称" label-width="100px" prop="tmName">
                    <el-input placeholder="请输入品牌名称" v-model="trademarkparams.tmName"></el-input>
                </el-form-item>
                <el-form-item label="品牌LOGO" label-width="100px" prop="logoUrl">
                    <!--upload组件属性：action图片上传路径书写/api-->
                    <el-upload
                        class="avatar-uploader"
                        action="/api/admin/product/fileUpload"
                        :show-file-list="false"
                        :on-success="handleAvatarSuccess"
                        :before-upload="beforeAvatarUpload"
                        :headers="uploadHeaders"
                    >
                    <img v-if="trademarkparams.logoUrl" :src="trademarkparams.logoUrl" class="avatar" />
                    <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
                    </el-upload>
                </el-form-item>
            </el-form>
            <!--具名插槽:footer-->
            <template #footer>
                <el-button type="primary" size="default" @click="cancel">取消</el-button>
                <el-button type="primary" size="default" @click="confirm">确定</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import type { UploadProps } from 'element-plus'
import { ref, onMounted, reactive } from 'vue'
import { reqHasTradeMark, reqAddOrUpdateTradeMark, reqDeleteTradeMark } from '@/api/product/trademark';
import type { Records, TrademarkResponseData, Trademark} from '@/api/product/trademark/type';
import { ElMessage } from 'element-plus'
import userUserStore from '@/store/modules/user'
const userStore = userUserStore()
//当前页码
let pageNo = ref<number>(1)
//每页显示条数
let pageSize = ref<number>(3)
//存储已有品牌总数量
let total = ref<number>(0)
//存储已有品牌数据
let trademarkList = ref<Records>([])
//控制对话框显示与隐藏
let dialogFormVisible = ref<boolean>(false)
//收集新增品牌数据
let trademarkparams = reactive<Trademark>({
    tmName:'',
    logoUrl:''
})
//获取el-form组件实例
let formRef = ref()
//上传图片中携带的请求头，需要携带token
const uploadHeaders = ref({
    Token: userStore.token
})
//获取已有品牌的接口封装成为一个函数
const getHasTradeMark = async (pager = 1) => {
    pageNo.value = pager
    let result:TrademarkResponseData = await reqHasTradeMark(pageNo.value, pageSize.value)
    if (result.code == 200) {
        //存储已有品牌总数量
        total.value = result.data.total
        //存储已有品牌数据
        trademarkList.value = result.data.records
    }
}
//组件挂载完毕发送请求，获取第一页、一页三个品牌数据
onMounted(() => {
    getHasTradeMark()
})
//点击添加品牌按钮回调，显示对话框
const addTrademark = () => {
    //对话框显示
    dialogFormVisible.value = true
    trademarkparams.tmName = ''
    trademarkparams.logoUrl = ''
    trademarkparams.id = undefined

}
//修改已有品牌按钮回调
const updateTrademark = (row:Trademark) => {
    //对话框显示
    dialogFormVisible.value = true
    // trademarkparams.id = row.id
    // //展示已有品牌数据
    // trademarkparams.tmName = row.tmName
    // trademarkparams.logoUrl = row.logoUrl
    //上述三条可以合并为一条
    Object.assign(trademarkparams,row)
}
//对话框底部取消按钮
const cancel = () => {
    //对话框隐藏
    dialogFormVisible.value = false

}
//对话框底部确定按钮
const confirm = async () => {
    //在发请求之前，先进行表单验证
    //调用方法进行表单校验，如果校验全部通过，执行后面语句
    await formRef.value.validate()
    let result = await reqAddOrUpdateTradeMark(trademarkparams)
    if (result.code == 200) {
        //对话框隐藏
        dialogFormVisible.value = false
        //弹出提示信息
        ElMessage({
            type: 'success',
            message: trademarkparams.id ? '修改品牌成功' : '添加品牌成功'
        })
        //重新获取品牌列表
        getHasTradeMark(trademarkparams.id ? pageNo.value : 1)
    } else {
        ElMessage({
            type: 'error',
            message: trademarkparams.id ? '修改品牌失败' : '添加品牌失败'
        })
    }
}
//上传图片组件：上传图片之前触发钩子函数
const beforeAvatarUpload: UploadProps['beforeUpload'] = (rawFile) => {
  if (rawFile.type == 'image/png'||rawFile.type == 'image/jpeg'||  rawFile.type == 'image/gif') {
    if(rawFile.size / 1024 / 1024 < 4) {
        return true
    } else {
        ElMessage({
            type: 'error',
            message: '上传图片大小不能超过 4MB!',
        })
        return false
    }
  } else {
    ElMessage({
        type: 'error',
        message: '上传图片只能是 JPG/PNG/GIF 格式!',
    })
    return false
  }
}
//上传图片组件：上传图片成功触发钩子函数
const handleAvatarSuccess: UploadProps['onSuccess'] = (response,uploadFile) => {
  //response:上传图片成功后，服务器返回的数据
  //收集上传图片的地址，添加一个新的品牌时候带给服务器
  trademarkparams.logoUrl = response.data
  //图片上传成功，清除图片校验错误
  formRef.value.clearValidate('logoUrl')
}
//品牌自定义校验规则方法
const validatorTmName = (rule: any, value: any, callback: any) => {
    if(value.trim().length >= 2 && value.trim().length <= 10) {
        callback()
    } else {
        //校验失败返回的信息
        callback(new Error('品牌名称长度在2到10个字符之间'))
    }
}
//品牌logo自定义校验规则方法
const validatorlogoUrl = (rule: any, value: any, callback: any) => {
    if(value) {
        callback()
    } else {
        //校验失败返回的信息
        callback(new Error('品牌logo必须上传'))
    }
}
//表单规则校验
const rules = {
    tmName:[
        {required: true, trigger: 'blur',validator:validatorTmName},
    ],
    logoUrl:[
        {required: true, validator:validatorlogoUrl},
    ]
}
//dialog关闭后清除表单校验错误信息
const handleDialogClose = () => {
  // 关键1：清除表单的校验错误提示（核心解决你的问题）
  if (formRef.value) {
    formRef.value.clearValidate(); // 清除所有表单项的校验状态
    // 若只需清除指定项：formRef.value.clearValidate(['tmName', 'logoUrl'])
  }
}
//气泡确认框确定按钮的回调
const removeTrademark = async (id: number) => {
    //发送请求删除品牌
    let result = await reqDeleteTradeMark(id)
    console.log(result)
    if(result.code == 200) {
        ElMessage({
            type: 'success',
            message: '删除品牌成功'
        })
        //再次获取已有品牌
        getHasTradeMark()
    }else {
        ElMessage({
            type: 'error',
            message: '删除品牌失败'
        })
    }
}
</script>

<style scoped>
.avatar-uploader .avatar {
  width: 178px;
  height: 178px;
  display: block;
}
</style>

<style>
.avatar-uploader .el-upload {
  border: 1px dashed var(--el-border-color);
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: var(--el-transition-duration-fast);
}

.avatar-uploader .el-upload:hover {
  border-color: var(--el-color-primary);
}

.el-icon.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  text-align: center;
}
</style>
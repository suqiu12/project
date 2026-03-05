//小仓库:layout组件相关配置仓库
import { defineStore } from 'pinia'
import { ref } from 'vue'

let useSettingStore = defineStore('settingStore', () =>{
    const fold = ref(false)//用于控制菜单折叠还是收起的控制
    const refresh = ref(false)//用于控制页面数据刷新的效果
    const dark = ref(false)//用于控制暗黑模式
    //颜色选择器
    const color = ref('rgba(255, 69, 0, 0.68)')

    return { fold, refresh, dark, color }
},{
    // 关键：配置持久化（需要先安装 pinia-plugin-persistedstate 插件）
    persist: {
        key: 'setting', // 自定义本地存储的key（可选，默认是仓库名）
        storage: localStorage, // 存储方式：localStorage（永久）/ sessionStorage（会话）
        // @ts-ignore 忽略fields属性的类型警告
        fields: ['dark','color'] // 只持久化 fold 和 dark，refresh 不需要持久化
    }
})
export default useSettingStore
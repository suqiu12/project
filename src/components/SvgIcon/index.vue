<template>
    <!-- svg图标外层容器节点，内部需要与use标签结合使用-->
    <svg :style="{width,height}">
       <!-- use标签，通过xlink:href属性指定要使用的svg图标 -->
       <!--use标签中fill可以设置图标颜色-->
      <use :xlink:href="prefix + name" :fill="color"></use>
    </svg>
</template>

<script setup lang="ts" name="svg">
defineProps({
    //xlink:href属性值前缀
    prefix: {
        type: String,
        default: '#icon-'
    },
    //图标名称
    name: String,
    //图标颜色
    color: {
        type: String,
        default: ''
    },
    //接受父组件传递的图标宽度
    width: {
        type: String,
        default: '16px'
    },
    //接受父组件传递的图标高度
    height: {
        type: String,
        default: '16px'
    }
})
</script>

<style scoped>

</style>
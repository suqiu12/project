import { fileURLToPath, URL } from 'node:url'

import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import { viteMockServe } from 'vite-plugin-mock'
import path from 'path'
//引入svg需要用到的插件
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'
// https://vite.dev/config/
export default defineConfig(({ command, mode }) =>{
  let env = loadEnv(mode, process.cwd())
  return {
    plugins: [
    vue(),
    vueDevTools(),
    createSvgIconsPlugin({
      //指定需要缓存的图标文件夹
      iconDirs: [path.resolve(process.cwd(), 'src/assets/icons')],
      //指定symbolId格式
      symbolId: 'icon-[dir]-[name]'
    }),
    // 配置mock插件
    viteMockServe({
      mockPath: 'src/mock', // 指定mock文件目录
      enable: true, // 开发环境启用mock
      watchFiles: true, // 监听mock文件变化
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        // additionalData：给每个SCSS文件的开头自动注入指定内容
        // 注意：
        // 1. 末尾必须加 ; 否则可能语法报错
        // 2. 使用@别名需先配置resolve.alias
        additionalData: '@use "@/styles/variables.scss" as *;'
      }
    }
  },
  //代理跨域
  server: {
    proxy: {
      [env.VITE_APP_BASE_API]: {
        //获取数据的服务器地址设置
        target: env.VITE_SERVE,
        //需要代理跨域
        changeOrigin: true,
        //路径重写
        rewrite: (path) => path.replace(/^\/api/, ''),
      }
    }
  }
  }
})

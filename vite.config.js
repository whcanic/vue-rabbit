import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

import path from 'path'
// 修正：去掉 @hc/ 前缀，使用官方包名
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
const pathSrc = path.resolve(__dirname, 'src')

// https://vite.dev/config/
export default defineConfig({
  base: '/vue-rabbit/',
  plugins: [
    vue(),
    vueDevTools(),
    Components({
      // 允许自动加载 ./src/components/ 下的 markdown 组件
      extensions: ['vue', 'md'],
      // 允许自动导入并注册 markdown 中使用的组件
      include: [/\.vue$/, /\.vue\?vue/, /\.md$/],
      resolvers: [
        // Element Plus 按需引入（不自动导入样式，适配自定义主题）
        ElementPlusResolver({ importStyle: "sass" }),
      ],
      // 生成组件类型声明文件，方便 TS 提示
      dts: 'src/components.d.ts',
    }),
  ],
  resolve: {
    alias: {
      // 保留 @ 别名（Vue 官方推荐写法）
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      // 新增 ~/ 别名，方便引用 src 下的文件
      '~/': `${pathSrc}/`,
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        // 自动导入定制化样式文件进行样式覆盖
        additionalData: `
          @use "@/styles/element/index.scss" as *;
          @use "@/styles/var.scss" as *;
        `,
      }
    }
  }
})
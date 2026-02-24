import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import router from './router'

//引入懒加载指令插件并注册
import { lazyPlugin } from './directives'

//引入全局组件插件
import { componentPlugin } from './components'

//引入初始化样式文件
import '@/styles/common.scss'
const app = createApp(App)

const pinia = createPinia()

//注册持久化插件
pinia.use(piniaPluginPersistedstate)
app.use(pinia)
app.use(router)
app.use(lazyPlugin)
app.mount('#app')
app.use(componentPlugin)
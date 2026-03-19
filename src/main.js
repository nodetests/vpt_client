import { createApp } from 'vue'
import App from './App.vue'

import router from './router'
import pinia from './stores'

import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'

import './style.css'

const app = createApp(App)

app.use(pinia)
app.use(router)
app.use(ElementPlus, { locale: zhCn })

// 路由守卫（必须在 pinia 和 router 注册后引入）
import './router/permission'

app.mount('#app')

import App from '@/App.vue'
import router from '@/router'
import { setupStore } from '@/stores'
import '@/styles/index.scss'
import 'element-plus/theme-chalk/dark/css-vars.css'
import 'element-plus/theme-chalk/el-message.css'
import 'nprogress/nprogress.css'
import 'virtual:svg-icons-register'
import { createApp } from 'vue'
import '~/mock'

const app = createApp(App)

app.use(router)
setupStore(app)

app.mount('#app')

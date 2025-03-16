import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import '@yike-design/ui/es/index.less'
//引入全局方法
import { YkMessage, YkNotification } from '@yike-design/ui'
//引入路由
import router from './router'

const app = createApp(App)
app.config.globalProperties.$notification = YkNotification
app.config.globalProperties.$message = YkMessage

app.use(router)
app.mount('#app')

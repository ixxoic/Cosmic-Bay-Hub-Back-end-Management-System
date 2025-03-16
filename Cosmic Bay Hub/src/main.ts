import { createApp } from 'vue'
import App from './App.vue'
import '@yike-design/ui/es/index.less'
//引入全局方法
import { YkMessage, YkNotification } from '@yike-design/ui'
import './style.less'
//注意这两个样式引入的顺序，因为样式是层叠式表现

//引入路由
import router from './router'

const app = createApp(App)
app.config.globalProperties.$notification = YkNotification
app.config.globalProperties.$message = YkMessage

app.use(router)
app.mount('#app')

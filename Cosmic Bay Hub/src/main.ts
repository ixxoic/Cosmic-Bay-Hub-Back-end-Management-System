import { createApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import App from './App.vue'
import '@yike-design/ui/es/index.less'
//引入全局方法
import { YkMessage, YkNotification } from '@yike-design/ui'
//引入图标库
import Icon from '@yike-design/ui/es/components/svg-icon'
import './style.less'
//注意这两个样式引入的顺序，因为样式是层叠式表现

//引入路由
import router from './router'

const app = createApp(App)
app.config.globalProperties.$notification = YkNotification
app.config.globalProperties.$message = YkMessage
const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)

app
  .use(router)
  .use(Icon)
  .use(pinia)
  .mount('#app')

// 导入createApp用于创建应用
import { createApp } from 'vue' 
import { createPinia } from 'pinia'

// 导入App根组件
import App from './App.vue'
const app = createApp(App)

// tailwind css导入
import './css/style.css'

// pinia
app.use(createPinia())

// 创建App并挂载#app的容器
app.mount('#app')

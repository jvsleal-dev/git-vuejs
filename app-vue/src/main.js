// módulo create app
import { createApp } from 'vue'

// importar App.vue
import App from './App.vue'

// importar css
import './assets/css/styles.css'

// importar router
import router from './router'
//importa o pinia
import { createPinia } from 'pinia'
// criar app
const app = createApp(App)
//usar o pinia
app.use(createPinia())
// usar o router
app.use(router)

// montar a aplicação
app.mount('#app')

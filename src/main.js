import { createApp, reactive } from 'vue'
import App from './App.vue'
import router from './router'

// Creamos un estado global simple para el login
const auth = reactive({
  isAuthenticated: false,
  login() { this.isAuthenticated = true },
  logout() { this.isAuthenticated = false }
})

const app = createApp(App)
app.provide('auth', auth) // Proveemos el estado a toda la app
app.use(router).mount('#app')
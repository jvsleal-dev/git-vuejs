// Importa funções do vue-router
// createRouter → cria o sistema de rotas
// createWebHistory → permite URLs normais (/login, /home)
import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import About from '../views/About.vue'


const routes = [
  {
    // URL principal do site
    path: '/',
    // Página que será exibida
    component: Home,
  },
  {
    // URL /login

    path: '/About',
    // Página de login
    component: About,
  },
]
//criao router
const router = createRouter({
//usar historico de navegação sem # na URL
history:createWebHistory(),
//passa o array de rotas
routes


})
//exposta o router para usar no main.js
export default router
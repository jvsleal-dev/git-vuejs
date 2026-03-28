import { createRouter, createWebHistory } from 'vue-router'

import Home from '../views/Home.vue'
import Sobre from '../views/Sobre.vue'
import Servicos from '../views/ServicesView.vue'
import UsuarioEd from '../views/Usuario_Ed.vue'



const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/sobre',
    name: 'Sobre',
    component: Sobre
  },
  {
    path: '/Servicos',
    name: 'Servicos',
    component: Servicos
  },
  {
    path: '/Usuarios/:id',
    name: 'Usuario-Editar',
    component: UsuarioEd
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
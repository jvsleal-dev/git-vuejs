import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Contato from '../views/Contato.vue'
import AdminLayout from '@/layouts/AdminLayout.vue'
import Dashboard from '../views/admin/Dashboard.vue'
import Clientes from '@/views/admin/Clientes.vue'
import Produtos from '@/views/admin/Produtos.vue'
import Horarios from '@/views/admin/Horarios.vue'
const routes = [
  {
    path: '/',
    component: Home,
  },
  {
    path: '/contato',
    component: Contato,
  },
  {
    path: '/admin',
    component: AdminLayout,
    children: [
      {
        path: '',
        component: Dashboard,
      },
      {
        path:'clientes',
        component:Clientes
      },
      {
        path:'produtos',
        component:Produtos
      },
      {
        path:'horarios',
        component:Horarios
      }
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})
export default router

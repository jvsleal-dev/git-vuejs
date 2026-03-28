import { createRouter, createWebHistory } from 'vue-router'
import AdminLayout from '../layouts/AdminLayout.vue'
import Imoveis from '@/views/site/Imoveis.vue'
import Config from '@/views/admin/Config.vue'
import ImoveisAdmin from '@/views/admin/ImoveisAdmin.vue'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import Dashboard from '@/views/admin/Dashboard.vue'
import Cliente from '@/views/admin/Cliente.vue'
import Contato from '@/views/site/Contato.vue'
import Sobre from '@/views/site/Sobre.vue'
import Home from '@/views/site/Home.vue'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
{
path:'/',
component:DefaultLayout,
children:[
  {
    path:'home',
    name:'Home',
    component:Home,
  },
  {
    path:'sobre',
    name:'Sobre',
    component:Sobre
  },
  {
    path:'contato',
    name:'contato',
    component:Contato
  },
  {
    path:'imoveis',
    name:'imoveis',
    component:Imoveis
  }
]
},
{
  path:'/admin',
  name:'admin',
  component:AdminLayout,
  children:[
    {
      path:'config',
      name:'config',
      component:Config
    },
    {
path:'dashboard',
name:'dashboard',
component:Dashboard
    },
    {
      path:'cliente',
      name:'cliente',
      component:Cliente
    },
    {
      path:'imoveisadmin',
      name:'ImoveisAdmin',
      component:ImoveisAdmin
    }
  ]
}

  ],
})

export default router

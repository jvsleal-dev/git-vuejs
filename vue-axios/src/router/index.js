import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import Videos from '../pages/Videos.vue'
import Sobre from '../pages/sobre.vue'
import Testes from '../pages/Testes.vue'
import Layout from '../layouts/layoutteste.vue'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
  {
    path:'/',
    component:Home
  },
  {
    path:'/videos',
    component:Videos
  },
  {
    path:'/sobre',
    component:Sobre
  },
  {
    path:'/layout',
    component:Layout
  },
 

  ],
})

export default router

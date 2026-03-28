import { createRouter,createWebHistory } from "vue-router";
//importando paginas
import Home from '../views/Home.vue'
import Post from '../views/Post.vue'
import User from '../views/Usuario.vue'
import Comentario from '../views/Comentario.vue'
import cep from '../views/CidadeCep.vue'

//lista de rotas do site
const routes = [
  {
    path:'/',//pagina inicial
    component:Home
  },
  {
    path:'/post/:id', //rota denâmica do post
    component:Post
  },
  {
    path:'/usuario/:id',//isso que tenho que colocar no to da rota
    component:User
  },
  {
    path:'/comentario/:id',
    component:Comentario

  },
  {
    path:'/cep',
    component:cep
  },
 
  
]
const router = createRouter({
  history:createWebHistory(),
  routes
})
export default router
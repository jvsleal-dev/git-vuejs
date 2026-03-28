<script setup>
//importa as rotas
import { useRoute } from 'vue-router'
//importa metodos do  vue
import { ref, onMounted } from 'vue'
//importa a função da API
import { getCommentsById } from '../services/comments'
//variavel com os dados darota
const route = useRoute()
//varivel id recendo o id da rota e transforma em numero caso seja String
const id = Number(route.params.id)
//varivel que guarda o comentarios
const comment = ref(null)
//varivel de carregamento
const loading = ref(true)
//assim que a pagina froma carregada/componet montado assa função sera execultada
onMounted(async () => {
    //função asincrona,permite awat dantro da fução
  try {
    //chama a funçãomaguardando a resposta com await e armazena os dados em comment.value 
     comment.value = await getCommentsById(id)
  } catch (error) {
    console.log('erro ao carrregar')
  }
})
</script>
<template>
  <div v-if="comment">
    <!--só é mostrando quando o coment deixa de ser null e recebe um valor-->
    <h2>{{ comment.name }}</h2>
    <p>email:{{ comment.email }}</p>
    <p>{{ comment.body }}</p>
  </div>
  <router-link :to="'/'">voltar</router-link>
</template>
<style scoped>

</style>
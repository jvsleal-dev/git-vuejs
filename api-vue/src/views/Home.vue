<script setup>
//importa os posts

//importa os usuarios
import { getUsers } from '../services/users'
//importa metodos do vue
import { ref, onMounted } from 'vue'
//importa a função para buscar os usuarios
import { getComments } from '../services/comments'
//variavei comments reativa
const comments = ref([])
//variavei loading reativa
const loading = ref(true)
const users = ref([])
//execultado quando o componente estiver montado na tela
onMounted(async () => {
  try {
    //chama a função que busca comentario e aguarda resposta com await e guarda em comments.value
    comments.value = await getComments()
    users.value = await getUsers()
  } catch (error) {
    console.log('erro ao carregar comentarios ou usuarios')
  } finally {
    loading.value = false
  }
})

//importa
</script>
<template>
  <h1>meu blog</h1>
  <!--rota que redirecina para a pagina que busca o cep-->

  <router-link to="/cep">Ir para CEP</router-link>

  <h2>usuarios do blog</h2>
  <div v-for="user in users" :key="user.id">
    <h4>{{ user.name }}</h4>
    <router-link :to="'/usuario/' + user.id">ver dados</router-link>
    <hr />
    <br />
  </div>
  <h2>comentarios do blog</h2>
  <div v-for="comment in comments" :key="comment.id">
    <h3>{{ comment.name }}</h3>
    <router-link :to="'/comentario/' + comment.id">ver comentario</router-link>
    <hr />
  </div>
</template>
<style scoped>
h1 {
  text-align: center;
  margin: 20px 0;
}

h2 {
  margin-top: 30px;
  color: #333;
}

div {
  max-width: 700px;
  margin: auto;
}

h4 {
  margin: 5px 0;
}

a {
  display: inline-block;
  margin-top: 5px;
  padding: 6px 12px;
  background: #42b883;
  color: white;
  text-decoration: none;
  border-radius: 6px;
  transition: 0.3s;
}

a:hover {
  background: #36966f;
}

hr {
  margin: 15px 0;
  border: none;
  height: 1px;
  background: #ddd;
}
</style>

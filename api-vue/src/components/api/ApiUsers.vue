<template>
  <div>
    <h1>lista de usuarios</h1>
    <!--mostra a mensagem em quanto carrega -->
    <p v-if="loading">carregando usuarios loading...</p>
    <!--mostra o erro na tela-->
    <p v-if="error">{{ erro }}</p>
    <!--lista os usuarios quando chegam-->
    <ul v-if="!loading">
      <li v-for="user in users" :key="user.id">{{ user.name }} - {{ user.email }}</li>
    </ul>
    <!--botão para buscar novamente-->
    <button @click="buscarUsuarios">buscar usuarios novamente</button>
  </div>
</template>
<script setup>
import { ref, onMounted } from 'vue'
//quarda os usuarios
const users = ref([])

const loading = ref(false)
const error = ref(null)

async function buscarUsuarios() {
  //ativa o loading
  loading.value = true
  //limpa o erro anterior
  error.value = null
  try {
    //faz a requisição da api
    const response = await fetch('https://jsonplaceholder.typicode.com/users')
    //converte para json

    const data = await response.json()
    //guarda dados no estado
    users.value = data
  } catch (err) {
    //caso erro
    error.value = 'erro ao conectar ususarios'
    console.log(err)
  } finally {
    //execulta ao final
    loading.value = false
  }
}
//onmounted roda automaticamente quando o componetes aparece na tela
//assim que a tela carrega tudo aparece
onMounted(() => {
  buscarUsuarios()
})
</script>
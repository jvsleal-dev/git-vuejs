<template>
  <h1>buscar cidade eplo cep</h1>
  <!--input que pega o cep da cidade e armazena em CEP-->
  <input type="text" placeholder="digite o cep" v-model="CEP" />
  <!--chma a função que buca a cidade pelo cep-->
  <button @click="buscar">buscar cidade</button>
  <p v-if="loading">bucando cidade...</p>
  <div v-if="cidade">
    <!--mostra a cidade na tela-->
    <h2>cidade: {{ cidade }}</h2>
  </div>
</template>
<script setup>
//importa a retividade do vue
import { ref } from 'vue'
//importa função de busca a cidade eplo cep
import { buscarCEP } from '../services/apiCEP'
const cidade = ref('')
const CEP = ref('')
const loading = ref(false)
const error = ref(null)
//função chamada ao clicar no botão
async function buscar() {
  loading.value = true //ativa o loading na tela
  cidade.value = '' //deixa o campo de cidade vazio
  error.value = null //deixa o antigo erro vazio
  try {
    //data recebe a função buscar cep
    const data = await buscarCEP(CEP.value)
    //cidade recebe data com todas as infromações da busca da api
    cidade.value = data.localidade
  } catch (err) {
    //caso a chamada da api de erro
    error.value = err.message
  } finally {
    //loading fica falso e e para de aparece na tela
    loading.value = false
  }
}
</script>

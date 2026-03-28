<script setup>
import { ref } from 'vue'
import { buscarCep } from '../services/cep'

const cep = ref('')
const loading = ref(false)
const error = ref(null)
const endereco = ref(null)

async function consultarCep() {
  try {
    loading.value = true
    error.value = null
    endereco.value = null

    const data = await buscarCep(cep.value)
    endereco.value = data
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="cep">
    <input type="text" v-model="cep" placeholder="digite seu CEP" />
    <button @click="consultarCep" :disabled="loading">
      {{ loading ? 'buscando...' : 'consultar' }}
    </button>
    <p v-if="loading">buscando cidade</p>
    <p v-if="error">{{ error }}</p>

 <article v-if="endereco">
  
      <p><strong>Cidade:</strong> {{ endereco.localidade }}</p>
     <p><strong>uf:</strong> {{ endereco.uf }} </p>
      <p><strong>CEP:</strong> {{ endereco.cep }}</p>
    </article>
  </div>
</template>
<style scoped>
.cep {
  background-color: rgb(104, 104, 104);
  height: 100vh;
  color: aliceblue;
}
</style>

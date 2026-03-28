<template>
<h1>buscas cidade pelo CEP</h1>
<input type="text"
v-model="CEP"
placeholder="digite seu CEP"
>
<p v-if="loading">buscando cidade...</p>
<p v-if="error">erro ao buscar cidade</p>
<button @click="buscarCidade">buscar</button>
<div v-if="cidade">
    <h2>nome da cidade: {{ cidade }}</h2>
    </div>
</template>
<script setup>
import { ref } from 'vue';
const cidade = ref('')
const CEP = ref('')
const loading = ref(false)
const error = ref(null)
async function buscarCidade(){
loading.value = true
cidade.value = ''
error.value = null
setTimeout(async ()=>{
    try{
const response = await fetch(`https://viacep.com.br/ws/${CEP.value}/json/`)
const data = await response.json()

cidade.value = data.localidade
}catch(err){
error.value = 'erro ao bucar cidade'
console.log(error)
}
finally{
    loading.value = false
    
}
},2000)
}

</script>
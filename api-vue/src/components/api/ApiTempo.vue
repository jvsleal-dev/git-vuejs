<template>
<h1>consultar clima</h1>
<input type="text" v-model="cidade" placeholder="digite a cidade">
<button @click="buscarClima">buscar</button>
<p v-if="loading">buscando clima</p>
<p v-if="error">{{ error }}</p>
<div v-if="clima">
    <h2>cidade: {{ cidade }}</h2>
<h3>temperatura{{ clima.temp_C }}°C</h3>
<h3>clima: {{ clima.weatherDesc[0].value }}</h3>
<h3>umidade: {{ clima.humidity }}%</h3>
<h3></h3>
</div>
</template>
<script setup>
import { ref } from 'vue'

const cidade = ref('')
const clima = ref(null)
const loading = ref(false)
const error = ref(null)

async function buscarClima(){
    loading.value = true 
    error.value = null

    setTimeout(async()=>{
        try{
const response = await fetch(`https://wttr.in/${cidade.value}?format=j1`)
const data = await response.json()
clima.value = data.current_condition[0]
        }catch(err){
            error.value = 'erro ao buscar clima'
            console.log(err)
        }finally{
loading.value = false
        }

    },1500)
}

</script>
<template>
  <h1>Característica de Rick e Morty</h1>

  <p v-if="erro">Erro ao carregar personagens</p>

  <div v-for="personagem in caracteristicas" :key="personagem.id">
    <img :src="personagem.image" width="150">
    <p>{{ personagem.name }}</p>
  </div>
</template>

<script setup>
import axios from 'axios'
import { ref, onMounted } from 'vue'

const api = "https://rickandmortyapi.com/api/character"
const caracteristicas = ref([])
const erro = ref(null)

async function carac(){
  try{
    const response = await axios.get(api)
    caracteristicas.value = response.data.results
    
  }catch(err){
    console.log(err)
    erro.value = err
  }
}

onMounted(()=>{
  carac()
})
</script>
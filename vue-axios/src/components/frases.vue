<template>
    <h1>fase do dia</h1>
    <button @click="frases">nova frase</button>
    <p>{{ frase }}</p>
    
</template>
<script setup>
import axios from "axios"
import { onMounted,ref } from "vue";
const frase = ref(null)
const api = 'https://api.adviceslip.com/advice'
async function frases(){
    try{
        const response = await axios.get(api)
        frase.value = response.data.slip.advice
    }catch(err){
        console.error('erro ao buscar frase')
    }
}
onMounted(()=>{
    frases()
})
</script>
<style scoped>
h1 {
  text-align: center;
  margin-bottom: 20px;
  color: #333;
}

button {
  display: block;
  margin: 0 auto 20px auto;
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  background-color: #4CAF50;
  color: white;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
}

button:hover {
  background-color: #45a049;
  transform: scale(1.05);
}

p {
  max-width: 500px;
  margin: 0 auto;
  padding: 20px;
  background-color: #f4f4f4;
  border-radius: 12px;
  text-align: center;
  font-size: 18px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
}
</style>
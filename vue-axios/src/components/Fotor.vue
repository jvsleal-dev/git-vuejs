<template>
<h1>dicionario em inglês</h1>
<input type="text"
v-model="palavra"
placeholder="palavra"

>
<button @click="consultar">consultar</button>
<p v-if="loading">buscando ...</p>
<p>{{ erro }}</p>
<div v-if="significado">
   <p><strong>Definição:</strong> 
      {{ significado.meanings[0].definitions[0].definition }}
    </p>

</div>
</template>
<script setup>
import axios from 'axios';
import { ref,onMounted } from "vue"
const api = "https://api.dictionaryapi.dev/api/v2/entries/en/"
const palavra = ref('')
const loading = ref(false)
const erro = ref(null)
const significado = ref(null)
async function consultar(){
try{
    loading.value = true
    const response = await axios.get(`${api}${palavra.value}`)
    significado.value = response.data[0]
}catch(err){
console.error('erro ao buscar palavra')
erro.value = err
}finally{
    loading.value = false
}
}
</script>
<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}

#app {
  background-color: white;
  border-radius: 20px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  padding: 40px;
  width: 100%;
  max-width: 600px;
  transition: transform 0.3s ease;
}

#app:hover {
  transform: translateY(-5px);
}

h1 {
  color: #333;
  text-align: center;
  margin-bottom: 30px;
  font-size: 2.5em;
  font-weight: 600;
  background: linear-gradient(135deg, #667eea, #764ba2);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

input[type="text"] {
  width: 100%;
  padding: 15px 20px;
  font-size: 16px;
  border: 2px solid #e0e0e0;
  border-radius: 12px;
  outline: none;
  transition: all 0.3s ease;
  margin-bottom: 15px;
  background-color: #f8f9fa;
}

input[type="text"]:focus {
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  background-color: white;
}

input[type="text"]::placeholder {
  color: #999;
  font-style: italic;
}

button {
  width: 100%;
  padding: 15px 20px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 20px;
}

button:hover {
  background: linear-gradient(135deg, #764ba2, #667eea);
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(102, 126, 234, 0.3);
}

button:active {
  transform: translateY(0);
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

p {
  margin: 10px 0;
  line-height: 1.6;
}

.loading {
  text-align: center;
  color: #667eea;
  font-weight: 600;
  padding: 15px;
  background-color: #f0f4ff;
  border-radius: 8px;
  animation: pulse 1.5s infinite;
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

.erro {
  color: #dc3545;
  background-color: #f8d7da;
  border: 1px solid #f5c6cb;
  border-radius: 8px;
  padding: 12px;
  text-align: center;
  font-weight: 500;
}

.significado {
  margin-top: 30px;
  padding: 25px;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  animation: slideIn 0.5s ease;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.significado strong {
  color: #764ba2;
  font-size: 1.1em;
  display: block;
  margin-bottom: 10px;
}

.significado p {
  color: #333;
  font-size: 1.1em;
  line-height: 1.6;
  background-color: white;
  padding: 15px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

/* Responsividade para telas menores */
@media (max-width: 768px) {
  #app {
    padding: 30px 20px;
  }
  
  h1 {
    font-size: 2em;
  }
  
  input[type="text"],
  button {
    padding: 12px 15px;
    font-size: 14px;
  }
  
  .significado p {
    font-size: 1em;
  }
}

/* Responsividade para telas muito pequenas */
@media (max-width: 480px) {
  #app {
    padding: 20px 15px;
  }
  
  h1 {
    font-size: 1.8em;
    margin-bottom: 20px;
  }
  
  .significado {
    padding: 15px;
  }
}
</style>
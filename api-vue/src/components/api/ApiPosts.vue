<template>
<h1>lista de posts
</h1>
<p v-if="loading">carregando ...</p>
<p v-if="error">erro ao buscar posts</p>
<button @click="buscarPosts">buscar</button>
<div v-if="!loading">

<div v-for="Post in Posts">
    <h1>{{ Post.title }}</h1>
    <h4>{{ Post.title }}</h4>
    <p>{{ Post.id }}</p>
    <p>{{ Post.body }}</p>

</div>
    
</div>

</template>
<script setup>
import { ref } from 'vue'
const Posts = ref([])
const loading = ref(false)
const error = ref(null)
async function buscarPosts(){
    loading.value = true
    error.value = null
    
    try{
const response = await fetch('https://jsonplaceholder.typicode.com/posts')

const data = await response.json()
Posts.value = data

    }catch(err){
error.value = 'erro ao buscar usuarios'
console.log(erro)
    }
    finally{
        loading.value = false
    }
}

</script>
<style scoped>
h1 {
  color: #2c3e50;
  text-align: center;
  margin-bottom: 1.5rem;
  font-size: 2rem;
}

p {
  text-align: center;
  padding: 1rem;
  border-radius: 4px;
  margin: 1rem auto;
  max-width: 500px;
}

p[v-if="loading"] {
  background-color: #e3f2fd;
  color: #1565c0;
  border: 1px solid #bbdefb;
}

p[v-if="error"] {
  background-color: #ffebee;
  color: #c62828;
  border: 1px solid #ffcdd2;
}

button {
  display: block;
  margin: 1rem auto;
  padding: 0.75rem 1.5rem;
  background-color: #3498db;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
  transition: background-color 0.3s;
}

button:hover {
  background-color: #2980b9;
}

button:active {
  transform: scale(0.98);
}

div[v-if="!loading"] {
  max-width: 800px;
  margin: 2rem auto;
  padding: 0 1rem;
}

div[v-for="Post in Posts"] {
  background-color: white;
  border-radius: 8px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-left: 4px solid #3498db;
}

div[v-for="Post in Posts"] h1 {
  color: #2c3e50;
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
  text-align: left;
}

div[v-for="Post in Posts"] h4 {
  color: #7f8c8d;
  font-size: 1rem;
  margin-bottom: 0.75rem;
  font-weight: normal;
  text-align: left;
}

div[v-for="Post in Posts"] p {
  margin: 0.5rem 0;
  text-align: left;
  padding: 0;
}

div[v-for="Post in Posts"] p:first-of-type {
  color: #95a5a6;
  font-size: 0.9rem;
}

div[v-for="Post in Posts"] p:last-of-type {
  color: #34495e;
  line-height: 1.6;
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid #ecf0f1;
}
</style>
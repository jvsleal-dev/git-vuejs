<script setup>
import { useRoute } from 'vue-router';
import { ref,onMounted } from 'vue'
import { getUserById } from '@/services/users';
const route = useRoute()
const id = Number(route.params.id)
const user = ref(null)
const loading = ref(true)
onMounted(async()=>{
  try{
    user.value = await getUserById(id)
  }catch{
    console.log('erro ao carregar usuario')
  }finally{
    loading.value = false
  }
})
</script>
<template>
<div v-if="user">
  <h4>{{ user.id }}</h4>
  <h3>{{ user.name }}</h3>
  <small>{{ user.email }}</small>

</div>
<router-link :to="'/'">voltar</router-link>

</template>
<style scoped>
/* Container do usuário */
div {
  max-width: 500px;
  margin: 50px auto;
  padding: 25px;
  background-color: #f9f9f9; /* fundo leve */
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  text-align: left;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

/* Pequeno efeito ao passar o mouse */
div:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(0,0,0,0.15);
}

/* ID do usuário */
h4 {
  font-size: 0.9rem;
  color: #888;
  margin-bottom: 6px;
}

/* Nome do usuário */
h3 {
  font-size: 1.6rem;
  color: #333;
  margin-bottom: 8px;
  border-bottom: 1px solid #ccc;
  padding-bottom: 4px;
}

/* Email do usuário */
small {
  font-size: 0.95rem;
  color: #555;
  display: block;
  margin-top: 6px;
}
</style>

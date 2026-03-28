<template>
<div>
    <h2>login</h2>
    <input v-model="email" type="email" placeholder="email">
    <input 
    v-model="password"
    type="password"
    placeholder="senha">
    <!--botão que chama a função de login-->
    <button @click="handleLogin">entrar</button>
</div>

</template>
<script setup>
//ref cria variaveis reativas locais
import { ref } from 'vue';
//importa a store de autenticação 
import { useAuthStore } from '../stores/authStore';
//cria variaveis locais para o formulario
const email= ref('')
const password = ref('')
//acessa a store
const auth = useAuthStore()
//função que chama a action de store
function handleLogin(){
    auth.login(email.value,password.value)
}
</script>
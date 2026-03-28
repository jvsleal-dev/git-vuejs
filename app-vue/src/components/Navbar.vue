<template>
  <nav>
    <!--se estive logado-->
    <div v-if="auth.isLogged">
      olá {{ auth.userName }}
      <button @click="auth.logout" >sair</button>
    </div>
    <div v-else>
usuario não logado
    </div>
  </nav>

</template>
<script setup>
//importa a store de autenticação
import { useAuthStore } from '../stores/authStore';
//acessa a store
const auth = useAuthStore()


</script>

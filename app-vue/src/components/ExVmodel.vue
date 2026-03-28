<script setup>
import { ref } from 'vue';

    let nome = ref('');
    //v-modelconecta um campo com uma variável.
    
</script>
<template>
    <input type="text" name="" id="" v-model="nome">
    <br>
   
    <p>{{ 'meu nome : ' + nome }}</p>
   
</template>

<template>
    <main>
        <h1>sobre</h1>
        <div class="sobre" v-html="sobre">
        </div>
    </main>
</template>
<script setup>
import api from '../services/api.js'
import { onMounted,ref } from 'vue';
const sobre = ref([]);
onMounted(async()=>{
    try{
        const response = await api.get('/about.json')
sobre.value = response.data.about
    }catch(error){
console.error('erro ao buscar sobre',error)
    }
})
</script>
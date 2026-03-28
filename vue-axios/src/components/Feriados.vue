<script setup>
import { ref } from "vue"
import { buscarferiados } from "@/services/feriados";
const pais = ref("BR")
const ano = ref(new Date().getFullYear())
const listadeferiados = ref([])
const loading = ref(false)
const erro = ref("")
async function carregar(){
  loading.value = true
  erro.value = ""
  try{
    const dados = await buscarferiados(
      pais.value,
      ano.value
    )
    listadeferiados.value = dados
  }catch(e){
    erro.value = "erro ao buscar feriados"
  }
  loading.value = false
}
</script>
<template>

  <div>
    <h1>consultar feriados </h1>
    <input type="text"
    v-model="pais"
    placeholder="digite o codigo do pais :BR,US"
    >
    <input type="text"
    v-model="ano"
    placeholder="ano"
    >
    <button @click="carregar">buscar feriados</button>
    <p v-if="loading">buscando feriados</p>
    <p v-if="erro">{{ erro }}</p>
    <ul>
    <li v-for="feriados in listadeferiados" :key="feriados.date">
      {{ feriados.name }} - {{ feriados.date }}
    </li>
    </ul>
  </div>
</template>
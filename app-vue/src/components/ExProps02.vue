<script setup>
//com props podemos chamar components podemos enviar propriedades informações
//obter props
const props = defineProps(["nome", "idade", "cidade", "cidades", "fct"]);
//props dinamicos:variaveis e funções
</script>
<template>
  <h1>Nome: {{ nome }}</h1>
  <h1>Idade: {{ idade }}</h1>
  <p>cidade: {{ cidade }}</p>
  <ul>
    <li v-for="c1 in cidades">
      {{ c1 }}
    </li>
  </ul>
  <button @click="fct">clique aqui</button>
</template>

<script setup>

let media = 5;
let exibir = 19;
</script>

<template>
  <div class="comp">
    <h1>Situação do aluno</h1>

    <!-- primeira condição -->
    <p v-if="media >= 7">Aprovado</p>

    <!-- segunda condição -->
    <p v-else-if="media >= 5">Em exame</p>

    <!-- condição final -->
    <p v-else>Reprovado</p>
  </div>
</template>


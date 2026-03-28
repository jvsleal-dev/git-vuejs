<script setup>
// Importa a função ref do Vue
// ref serve para criar variáveis REATIVAS
import { ref } from 'vue'

// Criamos uma variável reativa chamada "validacao"
// O valor inicial é true
// ⚠️ Sempre que quiser que o HTML reaja a mudanças,
// você PRECISA usar ref ou reactive
const validacao = ref(true)

// Função que será chamada ao clicar no botão
function alternarValidacao() {
  // .value é obrigatório no JavaScript
  // Aqui estamos invertendo o valor:
  // true → false | false → true
  validacao.value = !validacao.value
}
</script>

<template>
  <!-- 
    :class é uma diretiva do Vue
    Ela permite mudar a classe dinamicamente
    
    Se validacao for true → classe "ok"
    Se validacao for false → classe "falha"
  -->
  <p :class="validacao ? 'ok' : 'falha'">
    Utilizando diretiva class
  </p>

  <!-- 
    @click é o evento de clique do Vue
    Quando o botão for clicado,
    a função alternarValidacao será executada
  -->
  <button @click="alternarValidacao">
    Alterar validação
  </button>
</template>

<style>
/* Classe aplicada quando validacao === true */
.ok {
  color: green;
}

/* Classe aplicada quando validacao === false */
.falha {
  color: red;
}

/* Estilo geral do parágrafo */
p {
  font-size: 30px;
}

/* Estilo do botão (opcional) */
button {
  margin-top: 10px;
  padding: 8px 15px;
  font-size: 16px;
  cursor: pointer;
}
</style>

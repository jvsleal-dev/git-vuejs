<!--html
props - prorpriedades
a utilização de props fornece uma comunicação entre components,podemos enviar informações estáticas,variáveis e funções 
-->
<script setup>
import ExProps02 from "./ExProps02.vue";
let cidade = "ceará";
let cidades = ["ceará", "são paulo", "alagoas", "acre"];
function msg() {
  alert("função crada no component props 01");
}
</script>
<template>
  <ExProps02
    nome="ralf"
    idade="44"
    :cidade="cidade"
    :cidades="cidades"
    :fct="msg">
  </ExProps02>
</template>

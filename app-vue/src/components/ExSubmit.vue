<script setup>
function validar(event) {
  alert("formulario enviado");
  event.preventDefault();
//prevent default evira o redirecinamento após o form
}
</script>
<template>
  <form @submit="validar" action="google.com">
   
    <input type="submit" name="" id="" value="enviar formulario" />
  </form>
</template>

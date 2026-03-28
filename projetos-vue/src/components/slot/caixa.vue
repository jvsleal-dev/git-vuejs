<template>
  <div class="caixa">
    <slot></slot> <!-- Aqui vai aparecer o que o pai colocar -->
  </div>
</template>

<script>
export default {}
</script>

<style scoped>
.caixa {
  border: 2px solid #333;
  padding: 1rem;
  margin: 1rem 0;
}
</style>

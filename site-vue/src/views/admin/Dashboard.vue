<script setup>
import { ref } from 'vue'

const totalClientes = ref(32)
const totalProdutos = ref(18)
const totalPedidos = ref(54)
const faturamento = ref('R$ 3.250,00')
</script>

<template>
  <div>
    <h1>Dashboard</h1>

    <div class="cards">
      <div class="card">
        <h3>Clientes</h3>
        <p>{{ totalClientes }}</p>
      </div>

      <div class="card">
        <h3>Produtos</h3>
        <p>{{ totalProdutos }}</p>
      </div>

      <div class="card">
        <h3>Pedidos</h3>
        <p>{{ totalPedidos }}</p>
      </div>

      <div class="card">
        <h3>Faturamento</h3>
        <p>{{ faturamento }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-top: 20px;
}

.card {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 6px rgba(0,0,0,0.1);
}

.card h3 {
  margin-bottom: 10px;
}

.card p {
  font-size: 22px;
  font-weight: bold;
}
</style>

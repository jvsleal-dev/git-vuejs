<template>
  <div>
    <h2>Carrinho</h2>

    <p v-if="cart.items.length === 0">Carrinho vazio</p>

    <div v-for="item in cart.items" :key="item.id">
      <p>{{ item.name }}</p>
      <p>Quantidade: {{ item.quantity }}</p>
      <p>Preço: R$ {{ item.price }}</p>
     <button @click="cart.clearCart()">Limpar carrinho</button>

    </div>

    <div v-if="cart.items.length > 0">
      <hr />
      <p>Total de itens: {{ cart.totalItems }}</p>
      <p>Total a pagar: R$ {{ cart.totalPrice }}</p>
      <button @click="cart.clearCart">Limpar carrinho</button>
    </div>
  </div>
</template>

<script setup>
import { useCartStore } from '../stores/cartStore'

const cart = useCartStore()
</script>

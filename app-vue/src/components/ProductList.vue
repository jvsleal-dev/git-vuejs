<template>
<div>
    <h2>lista de produtos</h2>
    <div v-for="lista in produtos" class="pd">
<p>{{ lista.name }}</p>
<p>{{ lista.price }}</p>
<button @click="cart.addProduct(produtos)">adicionar</button>
    </div>
</div>

</template>
<script setup>
import { useCartStore } from '../stores/cartStore';
const cart = useCartStore()
const produtos = [
    { id: 1, name: 'Camiseta', price: 49.9 },
  { id: 2, name: 'Tênis', price: 199.9 },
  { id: 3, name: 'Boné', price: 39.9 }
]

</script>
<style>
.pd{
    border: 1px solid black;
}
</style>
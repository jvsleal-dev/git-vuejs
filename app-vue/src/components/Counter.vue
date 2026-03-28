<template>
  <div>
    <h2>Componente Counter.vue component</h2>
    <h3>Contador: {{ counter.count }}</h3>
    <button @click="counter.increment">+</button>
    <p>{{ counter.showCount }}</p>
  </div>
</template>

<script setup>
import { useCounterStore } from '../stores/CounterStore'


const counter = useCounterStore()
</script>



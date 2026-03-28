<script setup>
let texto = '<h3 style="color:red">aprendendo  diretiva v-html</h3>';
//coparativo de interpolarização e v-html
</script>

<template>
<div v-html="texto"></div>
<br>
<div>{{ texto }}</div>
</template>
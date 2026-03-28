<script setup>
import api from '../services/api.js'
import { onMounted, ref } from 'vue'
//executa o código quando o componente termina de carregar na tela.
const sociallinks = ref([])

onMounted(() => {
  //requisição depo GET
  api.get('/social-links.json').then((response) => {
    //execulta quando a requisição acabar
    sociallinks.value = response.data
  })
})
</script>

<template>
  <footer>
    <a class="sociallink" v-for="(sociallink, index) in sociallinks" :key="index" :href="sociallink.link"
      ><img :src="sociallink.icon" :alt="sociallink.label" :title="sociallink.label"
    /></a>
  </footer>
</template>
<style scoped>
footer {
  width: 100%;
  height: 60px;
  background-color: var(--color-background-nav);
  display: flex;
  justify-content: center;
  align-items: center;
}
.sociallink img{
width: 20px;
}
.sociallink{
    border: 2px solid var(--color-text-light);
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    width: 40px;
    height: 40px;
    margin: 0 10px;
}
</style>

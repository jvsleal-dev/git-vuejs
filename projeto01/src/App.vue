<template>
  <!--<Produtos :nome="nome" :idade="16" /> -->

  <!--links de navegação , router-link troca de pagina sem recarregar -->
<router-link to="/">home | </router-link>
<router-link to="/About"> About</router-link>
<!--aqui é onde as pagina aparecem-->
<router-view/>



</template>
<script>
import Produtos from './components/Props.vue'

export default {
  name: 'app',
  data() {
    return {
      nome: 'vitor',
      idade: 19,
    }
  },
  components: {
    Produtos,
  },
}
</script>

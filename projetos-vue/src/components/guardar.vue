<template>
  <Mensagem texto="vitor"></Mensagem>
  <Usuarios :usuarios="userlista"></Usuarios>
  <obgUser :usuarios="userobg"></obgUser>
  <valorPadrao :label="textobutton"></valorPadrao>
  <Caixa>
    <h1>olá isso veio do pai</h1>
    <p>eu estou dentro do pai
    </p>
  </Caixa>
</template>

<script>
import Mensagem from './components/props/Mensagem.vue';
import obgUser from './components/props/ObgUser.vue'
import Usuarios from './components/props/ListaUsuarios.vue'
import valorPadrao from './components/props/valorPadrao.vue';
import Caixa from './components/slot/caixa.vue';

export default {
  data() {
    return {
      userlista: [
        {id: 1, nome: 'vitor'},
        {id: 2, nome: 'pedro'},
        {id: 3, nome: 'joão'}
      ],
      userobg: {id: 1, nome: 'ana', email: 'ana@gmail', idade: 10},
      textobutton: 'clica aqui porra' 
    } 
  },
  components: {
    Mensagem,
    Usuarios,
    obgUser,
    valorPadrao,
    Caixa
  }
}
</script>
<template>
  <h1>lista de contado</h1>
  <p>nome:</p>
  <input type="text" name="" v-model="nome" placeholder="nome" />
  <br />
  <p>numero</p>
  <input type="text" name="" v-model="numero" placeholder="numero" />
  <br />
  <button @click="adicionar">adicionar</button>

  <div v-for="lista in contato.listacontato" :key="lista.numero">
    <ul>
      <li><p>{{'nome: ' +  lista.nome + ', numero: ' + lista.numero }}</p> </li>  
    </ul>
<button @click="remove(lista.numero)">remover</button>
<


  </div>
</template>
<script>
import { useContatoStore } from '@/stores/ContatosStore'
export default {
  name: 'contato',
  data() {
    return {
      contato: useContatoStore(),
      nome: '',
      numero: '',
      novonumero:'',
      aberto:false
    }
  },
  methods: {
    adicionar(nome, numero) {
      this.contato.addContato(this.nome, this.numero)
      this.nome = '',
      this.numero = ''
    },
    remove(numero){
this.contato.remove(numero)
    },
  
  },
}
</script>

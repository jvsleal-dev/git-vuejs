<template>
<h1>produtos</h1>
<div v-for="produto in produtos">
    <h2>{{ produto.nome }}</h2>
    <h3>{{ produto.preco }}</h3>
    <button @click="adicionar(produto)">adicionar</button>

</div>

</template>
<script>
import { useCarrinhoStore } from '../stores/CarrinhoStore'
export default{
    name:'produtos',
    data(){
        return{
          produtos:[{id:1,nome:'pastel',preco:10.80},
            {id:2,nome:'hamburgues',preco:12.80},
            {id:3,nome:'refrigerante',preco:5.60}

          ]
        }
    },
  methods:{
    adicionar(produto){
        const carrinho = useCarrinhoStore()
        carrinho.addCarrinho(produto)
    }
  }
}
 
</script>
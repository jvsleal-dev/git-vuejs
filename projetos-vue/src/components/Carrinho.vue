<template>
<h1>carrinho</h1>
<div>
    <p>valor total do carrinho: {{ carrinho. totalPreco }}</p>
    <p>quantidade de produtos do seu carrinho: {{ carrinho.quantidade }}</p>
</div>
</template>
<script>
import { useCarrinhoStore } from '@/stores/CarrinhoStore';
export default{
    name:'carrinho',
    data(){
        return{
carrinho:useCarrinhoStore()
        }
    },

}
</script>
// Importa a função que cria uma store no Pinia
import { defineStore } from 'pinia'

// Cria e exporta a store chamada "carrinho"
export const useCarrinhoStore = defineStore('carrinho', {

  // STATE = dados globais da store
  state: () => ({
    // Array onde ficam os produtos do carrinho
    itens: [],
  }),

  // ACTIONS = funções que alteram o state
  actions: {

    // Função para adicionar produto ao carrinho
    addCarrinho(produto, quantidade = 1) {

      // Procura no array se já existe produto com mesmo id
      //find é um metodo que retorna o primeiro elemento que satisfaz uma condição
      const novoProduto = this.itens.find((item) => item.id == produto.id)

      // Se o produto já existir
      if (novoProduto) {

        // Atualiza a quantidade do produto
        novoProduto.quantidade += quantidade
        // "+" força o valor ser número

      } else {

        // Se não existir, adiciona um novo item ao array
        this.itens.push({
          id: produto.id,       // id do produto
          nome: produto.nome,   // nome do produto
          preco: produto.preco, // preço
          quantidade,           // quantidade adicionada
        })
      }
    },

    // Remove item do carrinho pelo id
    removerItem(id) {

      // filter cria um novo array removendo o item com id passado
      //filter retorna um novo array com todos os elementos que passam por um teste 
      this.itens = this.itens.filter((item) => item.id !== id)
    },
  },

  // GETTERS = valores calculados automaticamente
  getters: {

    // Calcula o preço total do carrinho
    totalPreco(state) {

      // reduce percorre o array somando valores
      return state.itens.reduce((total, item) => {

        // soma preço * quantidade
        return total + (item.preco * item.quantidade)

      },0)
    },
  

  // Getter para calcular quantidade total de itens
  quantidade(state) {
//reduce transforma um arrayem um unico valor 
    // percorre os itens somando quantidades
    return state.itens.reduce((total, item) => {

      // soma quantidade do item ao total
      return total + item.quantidade

    },0)
  },
produtosadd(state){
  //map é metodo que cria um novo array transdormando um item do aaray original
  //ou seja ele percorre um array mostrando seus elelementos
  return state.itens.map(item => item.nome)
}
},
})

import { defineStore } from "pinia";
//importa a função que criar a store no pinia
export const useCartStore = defineStore("cart", {
  //dados globais e reativos
  state: () => ({
    items: [],
  }),
  actions: {
    addProduct(product) {
      // Verifica se o produto já existe no carrinho
      const existing = this.items.find((item) => item.id == product.id);
      if (existing) {
        existing.quantity++;
      } else {
        // Adiciona novo produto com quantidade inicial 1
        this.items.push({
          //... destrincha o objeto
          ...product,
          quantity: 1,
        });
      }
    },
    removeProduct(id) {
      // Remove o item da lista filtrando pelo ID
      this.items = this.items.filter((item) => item.id != id);
    },
    clearCart() {
      this.items = [];
    },
  },
  getters:{
    // Soma a quantidade total de itens no carrinho
    totalItems(state){
        return state.items.reduce((total,item) => total + item.quantity,0)
    },
    // Calcula o valor total da compra (preço x quantidade)
    totalPrice(state) {
  return state.items.reduce(
    (total, item) => total + Number(item.price) * item.quantity,
    0
  )
}

  }
});

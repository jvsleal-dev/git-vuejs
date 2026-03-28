<template>
  <div class="section">
    <nav>
      <ul>
        <li>pasteis</li>
        <li>bebidas</li>
        <li>sobremesas</li>
      </ul>
    </nav>
    <section class="produtos">
      <!-- Carrinho - agora como overlay -->
      <div class="carrinho-overlay" :class="{ 'carrinho-aberto': carrinhoAberto }" @click.self="fecharCarrinho">
        <div class="carrinho">
          <div class="carrinho-header">
            <h3>seu produtos adicionados</h3>
            <button class="fechar-carrinho" @click="fecharCarrinho">×</button>
          </div>
          <ul>
            <li v-for="(car, index) in carrinho" :key="index">
              {{ car.nome }} - R$ {{ car.preco }}
            </li>
            <li v-if="carrinho.length === 0" class="carrinho-vazio">
              Nenhum produto adicionado
            </li>
          </ul>
          <button class="btn-finalizar">finalizar compra</button>
        </div>
      </div>

      <!-- Botão do carrinho flutuante -->
      <div class="carrinho-flutuante" @click="abrirCarrinho">
        <div class="carrinho-icon">🛒</div>
        <span class="carrinho-contador" v-if="carrinho.length > 0">
          {{ carrinho.length }}
        </span>
      </div>

      <!-- Produtos -->
      <div class="card" v-for="(produto,index) in produtos" :key="index">
        <img :src="produto.img" alt="">
        <h3>{{ produto.nome }}</h3>
        <h3>{{`preço: ` + produto.preco }}</h3>
        <button @click="adicionar(index)">
          adicionar
        </button>
      </div>
    </section>
  </div>
</template>

<script>
export default{
  name:'app',
  data(){
    return{
      carrinho:[],
      carrinhoAberto: false,
      produtos: [
        {
          id: 1,
          img: "https://images.unsplash.com/photo-1550547660-d9450f859349",
          nome: "Hambúrguer Clássico",
          preco: 18.90
        },
        {
          id: 2,
          img: "https://images.unsplash.com/photo-1601924582975-7e670b16f5a9",
          nome: "Pizza Calabresa",
          preco: 32.00
        },
        {
          id: 3,
          img: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5",
          nome: "Batata Frita",
          preco: 12.50
        },
        {
          id: 4,
          img: "https://images.unsplash.com/photo-1598514982353-df94c9a9cfd0",
          nome: "Refrigerante Lata",
          preco: 6.00
        },
        {
          id: 5,
          img: "https://images.unsplash.com/photo-1551024709-8f23befc6cf7",
          nome: "Milkshake Chocolate",
          preco: 14.00
        }
      ],
    }
  },
  methods:{
    adicionar(index){
      const produtoSelecionado = this.produtos[index]
      this.carrinho.push(produtoSelecionado)
    },
    abrirCarrinho() {
      this.carrinhoAberto = true
    },
    fecharCarrinho() {
      this.carrinhoAberto = false
    }
  }
}
</script>

<style scoped>
.section {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #bc1823;
  padding: 20px;
}

nav {
  width: 100%;
  max-width: 1200px;
  margin-bottom: 40px;
}

ul {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 45px;
  list-style: none;
  padding: 0;
  margin: 0;
}

li {
  text-decoration: underline;
  color: aliceblue;
  font-size: 20px;
  cursor: pointer;
  transition: all 0.3s ease;
  padding: 8px 16px;
  border-radius: 8px;
}

li:hover {
  background-color: rgba(255, 255, 255, 0.1);
  transform: translateY(-2px);
}

.produtos {
  display: flex;
  flex-wrap: wrap;
  gap: 30px;
  justify-content: center;
  align-items: stretch;
  max-width: 1200px;
  width: 100%;
  position: relative;
}

.card {
  background: white;
  border-radius: 16px;
  padding: 20px;
  width: 250px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 25px rgba(0, 0, 0, 0.3);
}

.card img {
  height: 180px;
  width: 100%;
  object-fit: cover;
  border-radius: 12px;
  margin-bottom: 15px;
}

.card h3 {
  color: #bc1823;
  font-size: 24px;
  font-weight: bold;
  margin: 10px 0;
}

.card button {
  background-color: #ffcc00;
  color: #333;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: auto;
  width: 100%;
}

.card button:hover {
  background-color: #ffdb4d;
  transform: scale(1.05);
}

.card button:active {
  transform: scale(0.95);
}

/* Carrinho Flutuante */
.carrinho-flutuante {
  position: fixed;
  bottom: 30px;
  right: 30px;
  width: 70px;
  height: 70px;
  background-color: #ffcc00;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease;
  z-index: 999;
}

.carrinho-flutuante:hover {
  background-color: #ffdb4d;
  transform: scale(1.1);
}

.carrinho-icon {
  font-size: 28px;
}

.carrinho-contador {
  position: absolute;
  top: -5px;
  right: -5px;
  background-color: #bc1823;
  color: white;
  width: 25px;
  height: 25px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: bold;
}

/* Overlay do Carrinho */
.carrinho-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: flex-end;
  align-items: flex-start;
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s ease;
  z-index: 1000;
}

.carrinho-overlay.carrinho-aberto {
  opacity: 1;
  visibility: visible;
}

/* Conteúdo do Carrinho */
.carrinho {
  background-color: white;
  width: 100%;
  max-width: 400px;
  height: 100%;
  padding: 30px;
  display: flex;
  flex-direction: column;
  transform: translateX(100%);
  transition: transform 0.3s ease;
  box-shadow: -5px 0 15px rgba(0, 0, 0, 0.1);
}

.carrinho-aberto .carrinho {
  transform: translateX(0);
}

.carrinho-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  padding-bottom: 15px;
  border-bottom: 2px solid #eee;
}

.carrinho-header h3 {
  color: #bc1823;
  font-size: 24px;
  margin: 0;
}

.fechar-carrinho {
  background: none;
  border: none;
  font-size: 40px;
  color: #bc1823;
  cursor: pointer;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  padding: 0;
  line-height: 1;
}

.fechar-carrinho:hover {
  color: #ffcc00;
  transform: scale(1.2);
}

.carrinho ul {
  display: flex;
  flex-direction: column;
  gap: 15px;
  flex: 1;
  overflow-y: auto;
  padding: 10px 0;
}

.carrinho ul li {
  color: #333;
  text-decoration: none;
  font-size: 16px;
  padding: 12px;
  background-color: #f9f9f9;
  border-radius: 8px;
  border-left: 4px solid #ffcc00;
}

.carrinho-vazio {
  color: #888 !important;
  font-style: italic !important;
  text-align: center !important;
  padding: 20px !important;
}

.btn-finalizar {
  background-color: #bc1823;
  color: white;
  border: none;
  padding: 15px;
  border-radius: 8px;
  font-size: 18px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 20px;
}

.btn-finalizar:hover {
  background-color: #ffcc00;
  color: #333;
  transform: translateY(-2px);
}

/* Responsividade */
@media (max-width: 768px) {
  ul {
    flex-direction: column;
    gap: 20px;
  }
  
  li {
    font-size: 18px;
  }
  
  .produtos {
    flex-direction: column;
    align-items: center;
  }
  
  .card {
    width: 90%;
    max-width: 300px;
  }
  
  .carrinho {
    max-width: 100%;
    padding: 20px;
  }
  
  .carrinho-flutuante {
    bottom: 20px;
    right: 20px;
    width: 60px;
    height: 60px;
  }
  
  .carrinho-icon {
    font-size: 24px;
  }
}
</style>
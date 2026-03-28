<template>
  <main class="imoveis-page">
    <!-- Hero da página -->
    <section class="hero-imoveis">
      <div class="container">
        <h1>Imóveis disponíveis</h1>
        <p>Encontre o lar perfeito para você e sua família</p>
      </div>
    </section>

    <!-- Barra de filtros -->
    <section class="filtros">
      <div class="container">
        <div class="filtros-wrapper">
          <select v-model="filtros.tipo" class="filtro-select">
            <option value="">Todos os tipos</option>
            <option value="apartamento">Apartamentos</option>
            <option value="casa">Casas</option>
            <option value="cobertura">Coberturas</option>
            <option value="comercial">Comercial</option>
          </select>

          <select v-model="filtros.cidade" class="filtro-select">
            <option value="">Todas as cidades</option>
            <option value="sao-paulo">São Paulo</option>
            <option value="rio">Rio de Janeiro</option>
            <option value="curitiba">Curitiba</option>
            <option value="porto-alegre">Porto Alegre</option>
          </select>

          <select v-model="filtros.quartos" class="filtro-select">
            <option value="">Qualquer quarto</option>
            <option value="1">1 quarto</option>
            <option value="2">2 quartos</option>
            <option value="3">3 quartos</option>
            <option value="4+">4+ quartos</option>
          </select>

          <select v-model="filtros.preco" class="filtro-select">
            <option value="">Qualquer preço</option>
            <option value="ate-500">Até R$ 500 mil</option>
            <option value="500-800">R$ 500 mil a R$ 800 mil</option>
            <option value="800-1.2">R$ 800 mil a R$ 1.2 mi</option>
            <option value="acima-1.2">Acima de R$ 1.2 mi</option>
          </select>

          <button class="btn-filtrar" @click="aplicarFiltros">
            <span class="icone">🔍</span> Filtrar
          </button>
        </div>
      </div>
    </section>

    <!-- Resultados -->
    <section class="resultados">
      <div class="container">
        <div class="resultados-header">
          <p><strong>{{ imoveisFiltrados.length }}</strong> imóveis encontrados</p>
          <select v-model="ordenacao" class="ordenar-select">
            <option value="relevancia">Mais relevantes</option>
            <option value="menor-preco">Menor preço</option>
            <option value="maior-preco">Maior preço</option>
            <option value="maior-area">Maior área</option>
          </select>
        </div>

        <!-- Grid de imóveis -->
        <div class="imoveis-grid">
          <div v-for="imovel in imoveisFiltradosOrdenados" :key="imovel.id" class="imovel-card">
            <div class="card-imagem">
              <span class="card-tipo">{{ imovel.tipo }}</span>
              <span v-if="imovel.destaque" class="card-destaque">Destaque</span>
            </div>
            <div class="card-conteudo">
              <h3>{{ imovel.titulo }}</h3>
              <p class="card-local">
                <span class="icone">📍</span> {{ imovel.bairro }}, {{ imovel.cidade }}
              </p>
              <p class="card-preco">{{ formatarPreco(imovel.preco) }}</p>
              
              <div class="card-caracteristicas">
                <span><span class="icone">🛏️</span> {{ imovel.quartos }} quartos</span>
                <span><span class="icone">🚿</span> {{ imovel.banheiros }} banheiros</span>
                <span><span class="icone">🚗</span> {{ imovel.vagas }} vagas</span>
                <span><span class="icone">📏</span> {{ imovel.area }}m²</span>
              </div>

              <div class="card-acoes">
                <router-link :to="`/imovel/${imovel.id}`" class="btn-detalhes">Ver detalhes</router-link>
                <button class="btn-whatsapp" @click="whatsapp(imovel)">
                  <span class="icone">📱</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Mensagem se não encontrar imóveis -->
        <div v-if="imoveisFiltrados.length === 0" class="sem-resultados">
          <p>Nenhum imóvel encontrado com os filtros selecionados.</p>
          <button @click="limparFiltros" class="btn-limpar">Limpar filtros</button>
        </div>

        <!-- Botão carregar mais -->
        <div v-if="imoveisFiltrados.length > 0" class="carregar-mais">
          <button class="btn-carregar">Carregar mais imóveis</button>
        </div>
      </div>
    </section>
  </main>
</template>

<script>
export default {
  name: 'ImoveisView',
  data() {
    return {
      // Dados dos filtros
      filtros: {
        tipo: '',
        cidade: '',
        quartos: '',
        preco: ''
      },
      ordenacao: 'relevancia',
      
      // Lista de imóveis (simulada)
      imoveis: [
        {
          id: 1,
          titulo: 'Apartamento com vista para o mar',
          tipo: 'apartamento',
          bairro: 'Copacabana',
          cidade: 'rio',
          preco: 850000,
          quartos: 3,
          banheiros: 2,
          vagas: 1,
          area: 95,
          destaque: true
        },
        {
          id: 2,
          titulo: 'Cobertura duplex de luxo',
          tipo: 'cobertura',
          bairro: 'Jardins',
          cidade: 'sao-paulo',
          preco: 2450000,
          quartos: 4,
          banheiros: 3,
          vagas: 3,
          area: 210,
          destaque: true
        },
        {
          id: 3,
          titulo: 'Casa com piscina e churrasqueira',
          tipo: 'casa',
          bairro: 'Barra da Tijuca',
          cidade: 'rio',
          preco: 1250000,
          quartos: 4,
          banheiros: 3,
          vagas: 2,
          area: 280,
          destaque: false
        },
        {
          id: 4,
          titulo: 'Apartamento compacto e moderno',
          tipo: 'apartamento',
          bairro: 'Centro',
          cidade: 'curitiba',
          preco: 380000,
          quartos: 2,
          banheiros: 1,
          vagas: 1,
          area: 65,
          destaque: false
        },
        {
          id: 5,
          titulo: 'Sala comercial com ótima localização',
          tipo: 'comercial',
          bairro: 'Centro',
          cidade: 'porto-alegre',
          preco: 520000,
          quartos: 0,
          banheiros: 2,
          vagas: 2,
          area: 120,
          destaque: false
        },
        {
          id: 6,
          titulo: 'Apartamento reformado pronto pra morar',
          tipo: 'apartamento',
          bairro: 'Moinhos de Vento',
          cidade: 'porto-alegre',
          preco: 620000,
          quartos: 2,
          banheiros: 2,
          vagas: 1,
          area: 85,
          destaque: false
        },
        {
          id: 7,
          titulo: 'Casa em condomínio fechado',
          tipo: 'casa',
          bairro: 'Alphaville',
          cidade: 'sao-paulo',
          preco: 1850000,
          quartos: 5,
          banheiros: 4,
          vagas: 3,
          area: 350,
          destaque: true
        },
        {
          id: 8,
          titulo: 'Studio mobiliado',
          tipo: 'apartamento',
          bairro: 'Centro',
          cidade: 'curitiba',
          preco: 220000,
          quartos: 1,
          banheiros: 1,
          vagas: 0,
          area: 42,
          destaque: false
        }
      ]
    }
  },
  computed: {
    // Filtra os imóveis baseado nos filtros selecionados
    imoveisFiltrados() {
      return this.imoveis.filter(imovel => {
        // Filtro por tipo
        if (this.filtros.tipo && imovel.tipo !== this.filtros.tipo) {
          return false
        }
        
        // Filtro por cidade
        if (this.filtros.cidade && imovel.cidade !== this.filtros.cidade) {
          return false
        }
        
        // Filtro por quartos
        if (this.filtros.quartos) {
          if (this.filtros.quartos === '4+') {
            if (imovel.quartos < 4) return false
          } else {
            if (imovel.quartos !== parseInt(this.filtros.quartos)) return false
          }
        }
        
        // Filtro por preço
        if (this.filtros.preco) {
          switch(this.filtros.preco) {
            case 'ate-500':
              if (imovel.preco > 500000) return false
              break
            case '500-800':
              if (imovel.preco < 500000 || imovel.preco > 800000) return false
              break
            case '800-1.2':
              if (imovel.preco < 800000 || imovel.preco > 1200000) return false
              break
            case 'acima-1.2':
              if (imovel.preco < 1200000) return false
              break
          }
        }
        
        return true
      })
    },
    
    // Ordena os imóveis filtrados
    imoveisFiltradosOrdenados() {
      const imoveis = [...this.imoveisFiltrados]
      
      switch(this.ordenacao) {
        case 'menor-preco':
          return imoveis.sort((a, b) => a.preco - b.preco)
        case 'maior-preco':
          return imoveis.sort((a, b) => b.preco - a.preco)
        case 'maior-area':
          return imoveis.sort((a, b) => b.area - a.area)
        default: // relevancia (destaques primeiro)
          return imoveis.sort((a, b) => {
            if (a.destaque && !b.destaque) return -1
            if (!a.destaque && b.destaque) return 1
            return 0
          })
      }
    }
  },
  methods: {
    // Formata o preço para Real
    formatarPreco(valor) {
      return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
      }).format(valor)
    },
    
    // Aplica os filtros (já é reativo, mas pode ter lógica extra)
    aplicarFiltros() {
      // Se quiser adicionar alguma lógica extra ao filtrar
      console.log('Filtros aplicados:', this.filtros)
    },
    
    // Limpa todos os filtros
    limparFiltros() {
      this.filtros = {
        tipo: '',
        cidade: '',
        quartos: '',
        preco: ''
      }
    },
    
    // Função para WhatsApp
    whatsapp(imovel) {
      const mensagem = `Olá! Tenho interesse no imóvel: ${imovel.titulo} (${this.formatarPreco(imovel.preco)})`
      window.open(`https://wa.me/5511999999999?text=${encodeURIComponent(mensagem)}`, '_blank')
    }
  }
}
</script>

<style scoped>
/* Variáveis - mesma cor do header */
:root {
  --laranja: rgb(228, 64, 5);
  --laranja-claro: rgba(228, 64, 5, 0.1);
  --laranja-escuro: #c73700;
  --texto: #333333;
  --cinza: #666666;
  --cinza-claro: #f5f5f5;
  --branco: #ffffff;
}

/* Container */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
}

/* Hero da página */
.hero-imoveis {
  background-color: var(--laranja);
  color: var(--branco);
  padding: 60px 0;
  text-align: center;
}

.hero-imoveis h1 {
  font-size: 3rem;
  margin-bottom: 16px;
  font-weight: 700;
}

.hero-imoveis p {
  font-size: 1.2rem;
  opacity: 0.9;
}

/* Seção de filtros */
.filtros {
  background-color: var(--branco);
  padding: 30px 0;
  border-bottom: 1px solid #eee;
}

.filtros-wrapper {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
  justify-content: center;
}

.filtro-select {
  flex: 1;
  min-width: 180px;
  padding: 12px 16px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 0.95rem;
  background-color: var(--branco);
  cursor: pointer;
  transition: border-color 0.3s;
}

.filtro-select:focus {
  outline: none;
  border-color: var(--laranja);
}

.btn-filtrar {
  background-color: var(--laranja);
  color: var(--branco);
  border: none;
  padding: 12px 30px;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: background-color 0.3s;
  min-width: 120px;
  justify-content: center;
}

.btn-filtrar:hover {
  background-color: var(--laranja-escuro);
}

/* Resultados */
.resultados {
  padding: 40px 0 60px;
}

.resultados-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  flex-wrap: wrap;
  gap: 15px;
}

.resultados-header p {
  color: var(--cinza);
  font-size: 1rem;
}

.resultados-header strong {
  color: var(--laranja);
  font-size: 1.2rem;
}

.ordenar-select {
  padding: 10px 16px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 0.95rem;
  background-color: var(--branco);
  cursor: pointer;
  min-width: 180px;
}

.ordenar-select:focus {
  outline: none;
  border-color: var(--laranja);
}

/* Grid de imóveis */
.imoveis-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 30px;
}

.imovel-card {
  background-color: var(--branco);
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  transition: all 0.3s;
  border: 1px solid #eee;
}

.imovel-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(228, 64, 5, 0.15);
  border-color: var(--laranja);
}

.card-imagem {
  height: 200px;
  background-color: var(--laranja-claro);
  background-image: linear-gradient(45deg, #ddd 25%, transparent 25%);
  position: relative;
}

.card-tipo {
  position: absolute;
  top: 16px;
  left: 16px;
  background-color: var(--laranja);
  color: var(--branco);
  padding: 6px 16px;
  border-radius: 30px;
  font-size: 0.85rem;
  font-weight: 600;
  text-transform: capitalize;
}

.card-destaque {
  position: absolute;
  top: 16px;
  right: 16px;
  background-color: #ffd700;
  color: #333;
  padding: 6px 16px;
  border-radius: 30px;
  font-size: 0.85rem;
  font-weight: 600;
}

.card-conteudo {
  padding: 20px;
}

.card-conteudo h3 {
  font-size: 1.2rem;
  color: var(--texto);
  margin-bottom: 8px;
  line-height: 1.4;
}

.card-local {
  color: var(--cinza);
  font-size: 0.95rem;
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  gap: 4px;
}

.card-preco {
  font-size: 1.6rem;
  font-weight: 700;
  color: var(--laranja);
  margin-bottom: 16px;
}

.card-caracteristicas {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-bottom: 20px;
  padding: 12px 0;
  border-top: 1px solid #eee;
  border-bottom: 1px solid #eee;
}

.card-caracteristicas span {
  color: var(--cinza);
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 6px;
}

.card-acoes {
  display: flex;
  gap: 10px;
}

.btn-detalhes {
  flex: 1;
  background-color: transparent;
  color: var(--laranja);
  border: 2px solid var(--laranja);
  padding: 12px;
  border-radius: 8px;
  font-weight: 600;
  text-decoration: none;
  text-align: center;
  transition: all 0.3s;
  font-size: 0.95rem;
}

.btn-detalhes:hover {
  background-color: var(--laranja);
  color: var(--branco);
}

.btn-whatsapp {
  width: 48px;
  background-color: #25D366;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1.2rem;
  cursor: pointer;
  transition: background-color 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.btn-whatsapp:hover {
  background-color: #128C7E;
}

/* Sem resultados */
.sem-resultados {
  text-align: center;
  padding: 60px 20px;
  background-color: var(--cinza-claro);
  border-radius: 16px;
}

.sem-resultados p {
  color: var(--cinza);
  font-size: 1.1rem;
  margin-bottom: 20px;
}

.btn-limpar {
  background-color: var(--laranja);
  color: var(--branco);
  border: none;
  padding: 12px 30px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s;
}

.btn-limpar:hover {
  background-color: var(--laranja-escuro);
}

/* Carregar mais */
.carregar-mais {
  text-align: center;
  margin-top: 40px;
}

.btn-carregar {
  background-color: transparent;
  color: var(--laranja);
  border: 2px solid var(--laranja);
  padding: 14px 40px;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-carregar:hover {
  background-color: var(--laranja);
  color: var(--branco);
}

/* Ícones */
.icone {
  font-size: 1.1rem;
  line-height: 1;
}

/* ===== RESPONSIVO ===== */
@media (max-width: 768px) {
  .hero-imoveis {
    padding: 40px 0;
  }

  .hero-imoveis h1 {
    font-size: 2.2rem;
  }

  .hero-imoveis p {
    font-size: 1rem;
  }

  .filtros-wrapper {
    flex-direction: column;
  }

  .filtro-select,
  .btn-filtrar {
    width: 100%;
  }

  .resultados-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .ordenar-select {
    width: 100%;
  }

  .imoveis-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .card-caracteristicas {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 480px) {
  .hero-imoveis h1 {
    font-size: 1.8rem;
  }

  .card-caracteristicas {
    grid-template-columns: 1fr;
    gap: 8px;
  }

  .card-acoes {
    flex-direction: column;
  }

  .btn-whatsapp {
    width: 100%;
    padding: 12px;
  }
}
</style>
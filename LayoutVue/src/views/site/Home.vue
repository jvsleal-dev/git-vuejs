<template>
  <main>
    <!-- Hero Section -->
    <section class="hero">
      <div class="container">
        <div class="hero-content">
          <div class="feature-tag">
            <i class="fa-regular fa-star"></i>
            Conectamos você ao seu lar
          </div>
          <h1>Encontre o imóvel <strong>perfeito</strong> com quem entende do mercado</h1>
          <p class="hero-description">
            Há mais de 15 anos realizando sonhos. Casas, apartamentos e coberturas 
            com o selo de qualidade Dasse.
          </p>
          <div class="hero-buttons">
            <button class="btn-primary">
              <i class="fa-solid fa-magnifying-glass"></i>
              Buscar imóveis
            </button>
            <button class="btn-outline">
              <i class="fa-regular fa-building"></i>
              Lançamentos
            </button>
          </div>
        </div>
        <div class="hero-image">
          <!-- Imagem decorativa com overlay -->
        </div>
      </div>
    </section>

    <!-- Imóveis em Destaque -->
    <section class="container">
      <div class="section-header">
        <h2>Imóveis em destaque</h2>
        <a href="#" class="section-link">
          Ver todos <i class="fa-solid fa-arrow-right"></i>
        </a>
      </div>

      <div class="card-grid">
        <!-- Card 1 -->
        <div class="property-card">
          <div class="card-image">
            <span class="card-tag">Destaque</span>
          </div>
          <div class="card-content">
            <div class="card-price">R$ 850.000</div>
            <div class="card-address">
              <i class="fa-solid fa-location-dot"></i>
              Jardins, São Paulo
            </div>
            <div class="card-details">
              <span><i class="fa-regular fa-building"></i> 3 suítes</span>
              <span><i class="fa-regular fa-car"></i> 2 vagas</span>
              <span><i class="fa-regular fa-ruler"></i> 145m²</span>
            </div>
          </div>
        </div>

        <!-- Card 2 -->
        <div class="property-card">
          <div class="card-image">
            <span class="card-tag">Lançamento</span>
          </div>
          <div class="card-content">
            <div class="card-price">R$ 1.250.000</div>
            <div class="card-address">
              <i class="fa-solid fa-location-dot"></i>
              Vila Nova, Porto Alegre
            </div>
            <div class="card-details">
              <span><i class="fa-regular fa-building"></i> 4 suítes</span>
              <span><i class="fa-regular fa-car"></i> 3 vagas</span>
              <span><i class="fa-regular fa-ruler"></i> 210m²</span>
            </div>
          </div>
        </div>

        <!-- Card 3 -->
        <div class="property-card">
          <div class="card-image">
            <span class="card-tag">Oportunidade</span>
          </div>
          <div class="card-content">
            <div class="card-price">R$ 620.000</div>
            <div class="card-address">
              <i class="fa-solid fa-location-dot"></i>
              Centro, Curitiba
            </div>
            <div class="card-details">
              <span><i class="fa-regular fa-building"></i> 2 quartos</span>
              <span><i class="fa-regular fa-car"></i> 1 vaga</span>
              <span><i class="fa-regular fa-ruler"></i> 89m²</span>
            </div>
          </div>
        </div>

        <!-- Card 4 -->
        <div class="property-card">
          <div class="card-image">
            <span class="card-tag">Cobertura</span>
          </div>
          <div class="card-content">
            <div class="card-price">R$ 2.450.000</div>
            <div class="card-address">
              <i class="fa-solid fa-location-dot"></i>
              Barra, Rio de Janeiro
            </div>
            <div class="card-details">
              <span><i class="fa-regular fa-building"></i> 5 suítes</span>
              <span><i class="fa-regular fa-car"></i> 4 vagas</span>
              <span><i class="fa-regular fa-ruler"></i> 350m²</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Serviços -->
    <section class="services">
      <div class="container">
        <h2>Nossos serviços</h2>
        <div class="service-items">
          <div class="service-item">
            <i class="fa-regular fa-handshake"></i>
            <h3>Compra e Venda</h3>
            <p>Assessoria completa para negociação segura</p>
          </div>
          <div class="service-item">
            <i class="fa-regular fa-key"></i>
            <h3>Locação</h3>
            <p>Gestão de contratos e vistorias</p>
          </div>
          <div class="service-item">
            <i class="fa-regular fa-chart-line"></i>
            <h3>Avaliação</h3>
            <p>Laudo técnico com precisão de mercado</p>
          </div>
          <div class="service-item">
            <i class="fa-regular fa-pen-to-square"></i>
            <h3>Consultoria</h3>
            <p>Orientação personalizada para investir</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Sobre -->
    <section class="container">
      <div class="about-mini">
        <div>
          <h3>Por que escolher a Dasse?</h3>
          <p>Mais de 1.500 famílias já encontraram o lar dos sonhos com a nossa ajuda. Profissionais dedicados e os melhores imóveis do mercado.</p>
        </div>
        <button class="btn-outline">
          Conheça nossa história <i class="fa-regular fa-arrow-right"></i>
        </button>
      </div>
    </section>

    <!-- Newsletter -->
    <section class="container">
      <div class="newsletter">
        <h3>Fique por dentro das <span>novidades</span></h3>
        <p>Receba lançamentos e ofertas exclusivas</p>
        <form class="newsletter-form" @submit.prevent="handleNewsletter">
          <input 
            type="email" 
            placeholder="Seu melhor e-mail"
            v-model="email"
            required
          >
          <button type="submit">Inscrever-se</button>
        </form>
      </div>
    </section>
  </main>
</template>

<script>
export default {
  name: 'HomeView',
  data() {
    return {
      email: ''
    }
  },
  methods: {
    handleNewsletter() {
      // Aqui você pode implementar a lógica de newsletter
      alert(`Obrigado por se inscrever, ${this.email}!`);
      this.email = '';
    }
  }
}
</script>

<style scoped>
/* Variáveis de cor */
:root {
  --brand: #e44005;
  --brand-light: #f55c2a;
  --brand-soft: #fff1ea;
  --text-dark: #212121;
}

/* Container reutilizável */
.container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 32px;
}

/* Hero Section */
.hero {
  padding: 40px 0 64px;
}

.hero .container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 48px;
}

.hero-content h1 {
  font-size: 3.2rem;
  font-weight: 800;
  line-height: 1.2;
  margin-bottom: 24px;
  color: #1a1a1a;
}

.hero-content h1 strong {
  color: var(--brand);
  font-weight: 800;
}

.hero-description {
  font-size: 1.2rem;
  color: #4a4a4a;
  margin-bottom: 32px;
  max-width: 500px;
}

.hero-buttons {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.btn-primary {
  background: var(--brand);
  border: none;
  color: white;
  padding: 14px 36px;
  border-radius: 60px;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.2s;
  border: 2px solid var(--brand);
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.btn-primary:hover {
  background: #c73700;
  border-color: #c73700;
}

.btn-outline {
  background: transparent;
  border: 2px solid var(--brand);
  color: var(--brand);
  padding: 14px 36px;
  border-radius: 60px;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: 0.2s;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.btn-outline:hover {
  background: var(--brand-soft);
}

.hero-image {
  background-color: #f0f0f0;
  border-radius: 28px;
  height: 380px;
  background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" fill="%23e0e0e0"><rect width="600" height="400" /><path d="M0 200 L600 200 M200 0 L200 400 M400 0 L400 400" stroke="%23b0b0b0" stroke-width="2" /><circle cx="300" cy="180" r="50" fill="%23d4d4d4"/><circle cx="230" cy="270" r="30" fill="%23c0c0c0"/><circle cx="390" cy="290" r="40" fill="%23c0c0c0"/></svg>');
  background-size: cover;
  background-position: center;
  box-shadow: 0 20px 35px -8px rgba(0,0,0,0.15);
  position: relative;
  overflow: hidden;
}

.hero-image::after {
  content: "🏡 DASSE";
  position: absolute;
  bottom: 24px;
  right: 24px;
  background: rgba(228,64,5,0.85);
  color: white;
  padding: 8px 18px;
  border-radius: 60px;
  font-weight: 600;
  font-size: 1.1rem;
  backdrop-filter: blur(2px);
}

.feature-tag {
  background: var(--brand-soft);
  color: var(--brand);
  font-weight: 600;
  padding: 4px 16px;
  border-radius: 40px;
  display: inline-block;
  margin-bottom: 12px;
}

.feature-tag i {
  margin-right: 6px;
}

/* Seção de imóveis */
.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  margin: 48px 0 24px;
}

.section-header h2 {
  font-size: 2rem;
  font-weight: 700;
}

.section-link {
  color: var(--brand);
  font-weight: 600;
  text-decoration: none;
  border-bottom: 2px solid transparent;
  transition: border-color 0.2s;
  display: flex;
  align-items: center;
  gap: 8px;
}

.section-link:hover {
  border-bottom-color: var(--brand);
}

.section-link:hover i {
  transform: translateX(4px);
}

.section-link i {
  transition: transform 0.2s;
}

/* Cards grid */
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 28px;
}

.property-card {
  background: white;
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 12px 28px rgba(0,0,0,0.05);
  transition: all 0.25s;
  border: 1px solid #f0f0f0;
}

.property-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 24px 40px rgba(228,64,5,0.08);
  border-color: var(--brand-light);
}

.card-image {
  height: 200px;
  background-color: #e8e8e8;
  background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200" fill="%23dbdbdb"><rect width="300" height="200"/><polygon points="0,200 300,100 300,200" fill="%23c9c9c9"/><rect x="40" y="120" width="60" height="50" fill="%23b5b5b5"/><rect x="150" y="80" width="70" height="70" fill="%23b0b0b0"/></svg>');
  background-size: cover;
  position: relative;
}

.card-tag {
  background: var(--brand);
  color: white;
  font-weight: 600;
  font-size: 0.8rem;
  padding: 4px 14px;
  border-radius: 40px;
  position: absolute;
  top: 16px;
  left: 16px;
}

.card-content {
  padding: 20px 18px 22px;
}

.card-price {
  color: var(--brand);
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 6px;
}

.card-address {
  color: #6b6b6b;
  font-size: 0.95rem;
  margin-bottom: 12px;
}

.card-address i {
  color: var(--brand);
  width: 20px;
  margin-right: 4px;
}

.card-details {
  display: flex;
  gap: 18px;
  margin: 16px 0 10px;
  color: #525252;
  font-size: 0.9rem;
}

.card-details span i {
  color: var(--brand);
  margin-right: 5px;
}

/* Seção de serviços */
.services {
  background: var(--brand-soft);
  border-radius: 48px;
  padding: 64px 0;
  margin: 70px 0;
  text-align: center;
}

.services h2 {
  font-size: 2.2rem;
  margin-bottom: 48px;
  font-weight: 700;
}

.service-items {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 40px;
}

.service-item {
  background: white;
  border-radius: 40px;
  padding: 36px 24px;
  flex: 1 1 200px;
  max-width: 260px;
  box-shadow: 0 8px 0 rgba(228,64,5,0.2);
  transition: transform 0.2s;
}

.service-item:hover {
  transform: scale(1.02);
}

.service-item i {
  font-size: 2.8rem;
  color: var(--brand);
  margin-bottom: 20px;
}

.service-item h3 {
  font-size: 1.4rem;
  margin-bottom: 10px;
}

.service-item p {
  color: #5a5a5a;
}

/* Sobre */
.about-mini {
  display: flex;
  gap: 40px;
  background: var(--brand);
  color: white;
  border-radius: 48px;
  padding: 48px 56px;
  margin: 60px 0;
  align-items: center;
  flex-wrap: wrap;
}

.about-mini h3 {
  font-size: 2rem;
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: 16px;
}

.about-mini p {
  max-width: 500px;
  opacity: 0.9;
  font-size: 1.1rem;
}

.about-mini .btn-outline {
  border-color: white;
  color: white;
  background: transparent;
  margin-left: auto;
}

.about-mini .btn-outline:hover {
  background: rgba(255,255,255,0.2);
}

/* Newsletter */
.newsletter {
  background: #f2f2f2;
  border-radius: 40px;
  padding: 56px 48px;
  text-align: center;
  margin: 60px 0 30px;
}

.newsletter h3 {
  font-size: 2rem;
  margin-bottom: 16px;
}

.newsletter span {
  color: var(--brand);
}

.newsletter p {
  color: #5a5a5a;
  margin-bottom: 16px;
}

.newsletter-form {
  display: flex;
  max-width: 500px;
  margin: 32px auto 0;
  gap: 10px;
}

.newsletter-form input {
  flex: 1;
  padding: 16px 24px;
  border: 1px solid #d0d0d0;
  border-radius: 60px;
  font-size: 1rem;
  outline: none;
  transition: border 0.2s;
}

.newsletter-form input:focus {
  border-color: var(--brand);
}

.newsletter-form button {
  background: var(--brand);
  color: white;
  border: none;
  padding: 0 36px;
  border-radius: 60px;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.2s;
  white-space: nowrap;
}

.newsletter-form button:hover {
  background: #c73700;
}

/* Responsividade */
@media (max-width: 900px) {
  .hero .container {
    grid-template-columns: 1fr;
  }
  
  .hero-image {
    order: -1;
    height: 280px;
  }
  
  .about-mini {
    flex-direction: column;
    text-align: center;
  }
  
  .about-mini .btn-outline {
    margin-left: 0;
  }
}

@media (max-width: 600px) {
  .hero-content h1 {
    font-size: 2.5rem;
  }
  
  .newsletter-form {
    flex-direction: column;
  }
  
  .services {
    padding: 40px 24px;
  }
  
  .about-mini {
    padding: 40px 24px;
  }
  
  .newsletter {
    padding: 40px 24px;
  }
}
</style>
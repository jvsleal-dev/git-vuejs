<template>
  <main class="sobre-page">
    <!-- Hero interno -->
    <section class="hero-interno">
      <div class="container">
        <h1>Sobre a Imotech01</h1>
        <p>Há mais de 15 anos transformando sonhos em endereços</p>
      </div>
    </section>

    <!-- Nossa história -->
    <section class="historia">
      <div class="container">
        <div class="grid-2">
          <div class="historia-conteudo">
            <span class="tag">Nossa trajetória</span>
            <h2>Uma história construída com confiança</h2>
            <p>A Imotech01 nasceu do sonho de facilitar o acesso ao imóvel perfeito. Começamos em 2008 com uma pequena equipe e hoje somos referência no mercado imobiliário.</p>
            <p>Nossa missão é conectar pessoas aos lares dos seus sonhos com transparência, segurança e atendimento personalizado.</p>
            
            <div class="numeros">
              <div class="numero-item">
                <strong>+1.500</strong>
                <span>Famílias realizadas</span>
              </div>
              <div class="numero-item">
                <strong>+850</strong>
                <span>Imóveis vendidos</span>
              </div>
              <div class="numero-item">
                <strong>15 anos</strong>
                <span>de mercado</span>
              </div>
            </div>
          </div>
          <div class="historia-imagem">
            <!-- Imagem ilustrativa -->
            <div class="imagem-placeholder">
              <span>🏢</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Valores -->
    <section class="valores">
      <div class="container">
        <h2>Nossos valores</h2>
        <div class="valores-grid">
          <div class="valor-card">
            <div class="icone">🤝</div>
            <h3>Transparência</h3>
            <p>Negociações claras e honestas do início ao fim</p>
          </div>
          <div class="valor-card">
            <div class="icone">⭐</div>
            <h3>Excelência</h3>
            <p>Compromisso com a qualidade em cada detalhe</p>
          </div>
          <div class="valor-card">
            <div class="icone">❤️</div>
            <h3>Confiança</h3>
            <p>Relacionamentos duradouros com clientes</p>
          </div>
          <div class="valor-card">
            <div class="icone">🚀</div>
            <h3>Inovação</h3>
            <p>Sempre atualizados com o mercado</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Equipe -->
    <section class="equipe">
      <div class="container">
        <h2>Nossa equipe</h2>
        <div class="equipe-grid">
          <div class="membro">
            <div class="foto-placeholder">👩‍💼</div>
            <h4>Ana Silva</h4>
            <p>Diretora Comercial</p>
            <span class="crm">CRECI 12345</span>
          </div>
          <div class="membro">
            <div class="foto-placeholder">👨‍💼</div>
            <h4>Carlos Santos</h4>
            <p>Corretor Sênior</p>
            <span class="crm">CRECI 12346</span>
          </div>
          <div class="membro">
            <div class="foto-placeholder">👩‍💼</div>
            <h4>Mariana Costa</h4>
            <p>Consultora de Imóveis</p>
            <span class="crm">CRECI 12347</span>
          </div>
          <div class="membro">
            <div class="foto-placeholder">👨‍💼</div>
            <h4>Roberto Oliveira</h4>
            <p>Especialista em Lançamentos</p>
            <span class="crm">CRECI 12348</span>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta">
      <div class="container">
        <h2>Vamos realizar seu sonho juntos?</h2>
        <p>Conte com a gente para encontrar o imóvel perfeito</p>
        <router-link to="/contato" class="btn">Falar com um consultor</router-link>
      </div>
    </section>
  </main>
</template>

<script>
export default {
  name: 'SobreView'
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

/* Container padrão */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
}

/* Hero interno */
.hero-interno {
  background-color: var(--laranja);
  color: var(--branco);
  padding: 80px 0;
  text-align: center;
}

.hero-interno h1 {
  font-size: 3rem;
  margin-bottom: 16px;
  font-weight: 700;
}

.hero-interno p {
  font-size: 1.2rem;
  opacity: 0.9;
  max-width: 600px;
  margin: 0 auto;
}

/* Seções */
section {
  padding: 80px 0;
}

section:nth-child(even) {
  background-color: var(--cinza-claro);
}

/* Títulos */
h2 {
  font-size: 2.5rem;
  color: var(--texto);
  margin-bottom: 48px;
  text-align: center;
}

/* Grid 2 colunas */
.grid-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
}

/* Tag */
.tag {
  display: inline-block;
  background-color: var(--laranja-claro);
  color: var(--laranja);
  padding: 6px 16px;
  border-radius: 30px;
  font-weight: 600;
  font-size: 0.9rem;
  margin-bottom: 16px;
}

/* História */
.historia-conteudo h2 {
  text-align: left;
  margin-bottom: 24px;
}

.historia-conteudo p {
  color: var(--cinza);
  line-height: 1.8;
  margin-bottom: 24px;
}

/* Números */
.numeros {
  display: flex;
  gap: 40px;
  margin-top: 40px;
}

.numero-item {
  display: flex;
  flex-direction: column;
}

.numero-item strong {
  font-size: 2rem;
  color: var(--laranja);
  font-weight: 700;
}

.numero-item span {
  color: var(--cinza);
  font-size: 0.95rem;
}

/* Imagem placeholder */
.imagem-placeholder {
  background-color: var(--laranja-claro);
  border-radius: 20px;
  height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 5rem;
  color: var(--laranja);
  border: 2px dashed var(--laranja);
}

/* Cards de valores */
.valores-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 30px;
}

.valor-card {
  background-color: var(--branco);
  padding: 40px 24px;
  border-radius: 16px;
  text-align: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s;
  border: 1px solid #eee;
}

.valor-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 24px rgba(228, 64, 5, 0.15);
}

.valor-card .icone {
  font-size: 3rem;
  margin-bottom: 20px;
}

.valor-card h3 {
  font-size: 1.3rem;
  margin-bottom: 12px;
  color: var(--texto);
}

.valor-card p {
  color: var(--cinza);
  line-height: 1.6;
  font-size: 0.95rem;
}

/* Equipe */
.equipe-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 30px;
}

.membro {
  text-align: center;
  background-color: var(--branco);
  padding: 30px 20px;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s;
  border: 1px solid #eee;
}

.membro:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 24px rgba(228, 64, 5, 0.1);
}

.foto-placeholder {
  width: 120px;
  height: 120px;
  background-color: var(--laranja-claro);
  border-radius: 50%;
  margin: 0 auto 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  color: var(--laranja);
  border: 3px solid var(--laranja);
}

.membro h4 {
  font-size: 1.2rem;
  color: var(--texto);
  margin-bottom: 6px;
}

.membro p {
  color: var(--cinza);
  font-size: 0.95rem;
  margin-bottom: 8px;
}

.membro .crm {
  font-size: 0.85rem;
  color: var(--laranja);
  font-weight: 600;
  background-color: var(--laranja-claro);
  padding: 4px 12px;
  border-radius: 20px;
  display: inline-block;
}

/* CTA */
.cta {
  background-color: var(--laranja);
  color: var(--branco);
  text-align: center;
}

.cta h2 {
  color: var(--branco);
  margin-bottom: 16px;
}

.cta p {
  font-size: 1.2rem;
  opacity: 0.9;
  margin-bottom: 32px;
}

.btn {
  display: inline-block;
  background-color: var(--branco);
  color: var(--laranja);
  padding: 16px 40px;
  border-radius: 50px;
  text-decoration: none;
  font-weight: 700;
  font-size: 1.1rem;
  transition: all 0.3s;
  border: 2px solid var(--branco);
}

.btn:hover {
  background-color: transparent;
  color: var(--branco);
}

/* ===== RESPONSIVO ===== */
@media (max-width: 1024px) {
  .valores-grid,
  .equipe-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .hero-interno {
    padding: 60px 0;
  }

  .hero-interno h1 {
    font-size: 2.2rem;
  }

  h2 {
    font-size: 2rem;
  }

  .grid-2 {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .historia-conteudo h2 {
    text-align: center;
  }

  .tag {
    display: table;
    margin: 0 auto 16px;
  }

  .numeros {
    justify-content: center;
  }

  .imagem-placeholder {
    height: 300px;
  }
}

@media (max-width: 640px) {
  section {
    padding: 60px 0;
  }

  .valores-grid,
  .equipe-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .numeros {
    flex-direction: column;
    gap: 20px;
    align-items: center;
    text-align: center;
  }

  .btn {
    padding: 14px 32px;
    font-size: 1rem;
  }
}

@media (max-width: 480px) {
  .hero-interno h1 {
    font-size: 1.8rem;
  }

  .hero-interno p {
    font-size: 1rem;
  }

  h2 {
    font-size: 1.6rem;
  }
}
</style>
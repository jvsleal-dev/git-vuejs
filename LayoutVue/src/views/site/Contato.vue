<template>
  <main class="contato-page">
    <!-- Hero simples -->
    <section class="hero-contato">
      <div class="container">
        <h1>Contato</h1>
        <p>Fale com a gente</p>
      </div>
    </section>

    <!-- Conteúdo -->
    <section class="contato-conteudo">
      <div class="container">
        <div class="contato-grid">
          <!-- Informações de contato -->
          <div class="info-contato">
            <h2>Onde nos encontrar</h2>
            
            <div class="info-item">
              <span class="icone">📍</span>
              <div>
                <strong>Endereço</strong>
                <p>Av. Paulista, 1000 - Bela Vista<br>São Paulo - SP, 01310-100</p>
              </div>
            </div>

            <div class="info-item">
              <span class="icone">📞</span>
              <div>
                <strong>Telefone</strong>
                <p>(11) 3456-7890</p>
              </div>
            </div>

            <div class="info-item">
              <span class="icone">📱</span>
              <div>
                <strong>WhatsApp</strong>
                <p>(11) 98765-4321</p>
              </div>
            </div>

            <div class="info-item">
              <span class="icone">✉️</span>
              <div>
                <strong>E-mail</strong>
                <p>contato@imotech01.com.br</p>
              </div>
            </div>

            <div class="info-item">
              <span class="icone">🕒</span>
              <div>
                <strong>Horário</strong>
                <p>Segunda a Sexta: 9h às 18h<br>Sábado: 9h às 13h</p>
              </div>
            </div>

            <!-- Redes sociais -->
            <div class="redes-sociais">
              <h3>Redes sociais</h3>
              <div class="redes-links">
                <a href="#" class="rede-link">📘 Facebook</a>
                <a href="#" class="rede-link">📷 Instagram</a>
                <a href="#" class="rede-link">💼 LinkedIn</a>
              </div>
            </div>
          </div>

          <!-- Formulário simples -->
          <div class="formulario-contato">
            <h2>Envie uma mensagem</h2>
            
            <form @submit.prevent="enviarFormulario">
              <div class="form-grupo">
                <label for="nome">Nome</label>
                <input 
                  type="text" 
                  id="nome" 
                  v-model="form.nome"
                  placeholder="Seu nome completo"
                  required
                >
              </div>

              <div class="form-grupo">
                <label for="email">E-mail</label>
                <input 
                  type="email" 
                  id="email" 
                  v-model="form.email"
                  placeholder="seu@email.com"
                  required
                >
              </div>

              <div class="form-grupo">
                <label for="telefone">Telefone</label>
                <input 
                  type="tel" 
                  id="telefone" 
                  v-model="form.telefone"
                  placeholder="(11) 99999-9999"
                >
              </div>

              <div class="form-grupo">
                <label for="assunto">Assunto</label>
                <select id="assunto" v-model="form.assunto" required>
                  <option value="">Selecione</option>
                  <option value="comprar">Quero comprar</option>
                  <option value="alugar">Quero alugar</option>
                  <option value="vender">Quero vender</option>
                  <option value="duvida">Dúvidas</option>
                  <option value="outro">Outro</option>
                </select>
              </div>

              <div class="form-grupo">
                <label for="mensagem">Mensagem</label>
                <textarea 
                  id="mensagem" 
                  v-model="form.mensagem"
                  rows="4"
                  placeholder="Digite sua mensagem..."
                  required
                ></textarea>
              </div>

              <button type="submit" class="btn-enviar">
                Enviar mensagem
              </button>
            </form>

            <!-- Mensagem de sucesso -->
            <div v-if="enviado" class="mensagem-sucesso">
              ✓ Mensagem enviada! Em breve entraremos em contato.
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Mapa simples (placeholder) -->
    <section class="mapa">
      <div class="container">
        <div class="mapa-placeholder">
          <span class="icone">🗺️</span>
          <p>Mapa de localização</p>
          <small>Av. Paulista, 1000 - São Paulo</small>
        </div>
      </div>
    </section>
  </main>
</template>

<script>
export default {
  name: 'ContatoView',
  data() {
    return {
      form: {
        nome: '',
        email: '',
        telefone: '',
        assunto: '',
        mensagem: ''
      },
      enviado: false
    }
  },
  methods: {
    enviarFormulario() {
      // Simula envio do formulário
      console.log('Formulário enviado:', this.form)
      
      // Mostra mensagem de sucesso
      this.enviado = true
      
      // Limpa formulário
      this.form = {
        nome: '',
        email: '',
        telefone: '',
        assunto: '',
        mensagem: ''
      }
      
      // Esconde mensagem após 5 segundos
      setTimeout(() => {
        this.enviado = false
      }, 5000)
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

/* Hero */
.hero-contato {
  background-color: var(--laranja);
  color: var(--branco);
  padding: 60px 0;
  text-align: center;
}

.hero-contato h1 {
  font-size: 3rem;
  margin-bottom: 8px;
  font-weight: 700;
}

.hero-contato p {
  font-size: 1.2rem;
  opacity: 0.9;
}

/* Conteúdo principal */
.contato-conteudo {
  padding: 60px 0;
}

.contato-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 50px;
}

/* Info contato */
.info-contato h2,
.formulario-contato h2 {
  font-size: 1.8rem;
  color: var(--texto);
  margin-bottom: 32px;
}

.info-item {
  display: flex;
  gap: 16px;
  margin-bottom: 24px;
}

.info-item .icone {
  font-size: 1.8rem;
  min-width: 40px;
}

.info-item strong {
  display: block;
  color: var(--texto);
  margin-bottom: 4px;
  font-size: 1.1rem;
}

.info-item p {
  color: var(--cinza);
  line-height: 1.6;
}

/* Redes sociais */
.redes-sociais {
  margin-top: 40px;
}

.redes-sociais h3 {
  font-size: 1.2rem;
  color: var(--texto);
  margin-bottom: 16px;
}

.redes-links {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}

.rede-link {
  color: var(--laranja);
  text-decoration: none;
  font-weight: 500;
  padding: 8px 0;
  border-bottom: 2px solid transparent;
  transition: all 0.3s;
}

.rede-link:hover {
  border-bottom-color: var(--laranja);
}

/* Formulário */
.formulario-contato {
  background-color: var(--cinza-claro);
  padding: 40px;
  border-radius: 16px;
}

.form-grupo {
  margin-bottom: 20px;
}

.form-grupo label {
  display: block;
  margin-bottom: 8px;
  color: var(--texto);
  font-weight: 500;
  font-size: 0.95rem;
}

.form-grupo input,
.form-grupo select,
.form-grupo textarea {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.3s;
  background-color: var(--branco);
}

.form-grupo input:focus,
.form-grupo select:focus,
.form-grupo textarea:focus {
  outline: none;
  border-color: var(--laranja);
}

.btn-enviar {
  width: 100%;
  background-color: var(--laranja);
  color: var(--branco);
  border: none;
  padding: 14px;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.3s;
  margin-top: 10px;
}

.btn-enviar:hover {
  background-color: var(--laranja-escuro);
}

/* Mensagem de sucesso */
.mensagem-sucesso {
  margin-top: 20px;
  padding: 16px;
  background-color: #4CAF50;
  color: white;
  border-radius: 8px;
  text-align: center;
  font-weight: 500;
}

/* Mapa */
.mapa {
  padding: 0 0 60px;
}

.mapa-placeholder {
  background-color: var(--cinza-claro);
  height: 300px;
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: var(--cinza);
  border: 2px dashed #ddd;
}

.mapa-placeholder .icone {
  font-size: 4rem;
  margin-bottom: 16px;
}

.mapa-placeholder p {
  font-size: 1.2rem;
  margin-bottom: 8px;
}

.mapa-placeholder small {
  color: #999;
}

/* Responsivo */
@media (max-width: 768px) {
  .hero-contato {
    padding: 40px 0;
  }

  .hero-contato h1 {
    font-size: 2.2rem;
  }

  .hero-contato p {
    font-size: 1rem;
  }

  .contato-grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .formulario-contato {
    padding: 30px;
  }
}

@media (max-width: 480px) {
  .hero-contato h1 {
    font-size: 1.8rem;
  }

  .info-item {
    flex-direction: column;
    gap: 8px;
  }

  .redes-links {
    flex-direction: column;
    gap: 10px;
  }

  .formulario-contato {
    padding: 20px;
  }

  .mapa-placeholder {
    height: 200px;
  }
}
</style>
<template>
  <header class="header">
    <div class="logo">
      <h1>imotech01</h1>
    </div>
    
    <!-- Botão hamburger simples -->
    <div @click="ativado = !ativado" class="btn-hamburger">
      ☰
    </div>
    
    <!-- Menu de navegação -->
    <nav class="nav-menu" :class="{ 'ativo': ativado }">
      <router-link to="/home" @click="ativado = false">home</router-link>
      <router-link to="/sobre" @click="ativado = false">sobre</router-link>
      <router-link to="/imoveis" @click="ativado = false">imoveis</router-link>
      <router-link to="/contato" @click="ativado = false">contato</router-link>
      <router-link to="/admin">dashboard</router-link>
    </nav>
  </header>
</template>

<script>
export default {
  name: 'Navbar',
  data() {
    return {
      ativado: false // Controla menu mobile
    }
  }
}
</script>

<style scoped>
/* Cores */
:root {
  --laranja: rgb(228, 64, 5);
  --branco: #ffffff;
}

/* Header */
.header {
  display: flex;
  height: 10vh;
  min-height: 70px;
  justify-content: space-between;
  align-items: center;
  padding: 0 40px;
  background-color: var(--laranja); /* FUNDO LARANJA MANTIDO */
  position: relative;
  z-index: 1000;
}

/* Logo */
.logo h1 {
  color: var(--branco);
  font-size: 24px;
  font-weight: 700;
  margin: 0;
}

/* Menu desktop */
.nav-menu {
  display: flex;
  gap: 28px;
}

.nav-menu a {
  color: var(--branco);
  text-decoration: none;
  font-weight: 600;
  font-size: 16px;
  transition: opacity 0.2s;
}

.nav-menu a:hover {
  opacity: 0.8;
}

/* Link ativo */
.nav-menu a.router-link-exact-active {
  border-bottom: 2px solid var(--branco);
  padding-bottom: 4px;
}

/* Botão hamburger - só aparece mobile */
.btn-hamburger {
  display: none;
  color: var(--branco);
  font-size: 32px;
  cursor: pointer;
  line-height: 1;
}

/* ===== VERSÃO MOBILE ===== */
@media (max-width: 768px) {
  .header {
    padding: 0 24px;
  }

  /* Mostra botão hamburger */
  .btn-hamburger {
    display: block;
  }

  /* Menu escondido por padrão */
  .nav-menu {
    display: none;
    position: absolute;
    top: 70px;
    left: 0;
    width: 100%;
    flex-direction: column;
    align-items: center;
    background-color: var(--laranja); /* MESMO LARANJA DO HEADER */
    padding: 20px 0;
    gap: 16px;
    border-top: 1px solid rgba(255, 255, 255, 0.2);
  }

  /* Menu visível quando ativo */
  .nav-menu.ativo {
    display: flex;
  }

  /* Links maiores no mobile */
  .nav-menu a {
    font-size: 18px;
    padding: 10px 0;
    width: 100%;
    text-align: center;
  }

  /* Link ativo mobile com fundo */
  .nav-menu a.router-link-exact-active {
    border-bottom: none;
    background-color: rgba(255, 255, 255, 0.2);
    padding: 10px 0;
  }
}

/* Telas muito pequenas */
@media (max-width: 480px) {
  .header {
    padding: 0 16px;
  }
  
  .logo h1 {
    font-size: 20px;
  }
}
</style>
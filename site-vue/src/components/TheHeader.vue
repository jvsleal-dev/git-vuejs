<!-- ===================================================== -->
<!-- HEADER DO SITE - COMPONENTE GLOBAL DE NAVEGAÇÃO -->
<!-- ===================================================== -->
<template>
  <header class="header">
    
    <!-- LOGO -->
    <div class="logo">
      <img src="/logo.png" alt="Logo do site" />
    </div>

    <!-- NAVEGAÇÃO PRINCIPAL -->
    <nav class="nav">
      <router-link to="/">Home</router-link>
      <router-link to="/contato">Contato</router-link>
      <router-link to="/admin">Dashboard</router-link>
    </nav>

  </header>
</template>

<script>
export default {
  name: "Header"
}
</script>

<style scoped>
/* ===============================
   RESET LOCAL DO COMPONENTE
================================ */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* ===============================
   HEADER
================================ */
.header {
  background-color: #1D4046;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 40px;
  height: 80px;
}

/* ===============================
   LOGO
================================ */
.logo img {
  height: 60px;
  object-fit: contain;
}

/* ===============================
   MENU
================================ */
.nav {
  display: flex;
  gap: 20px;
}

/* LINKS */
.nav a {
  color: white;
  text-decoration: none;
  text-transform: capitalize;
  position: relative;
  padding: 4px 0;
}

/* LINHA ANIMADA AO PASSAR MOUSE */
.nav a::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -6px;
  width: 0;
  height: 2px;
  background: white;
  transition: 0.3s;
}

.nav a:hover::after {
  width: 100%;
}
</style>

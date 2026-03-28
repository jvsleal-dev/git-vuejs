<template>
  <aside class="sidebar">
    <h2 class="logo">Admin</h2>

    <nav>
      <!-- ativo somente em /admin -->
      <router-link
        to="/admin"
        exact-active-class="active-link"
      >
        Dashboard
      </router-link>

      <router-link
        to="/admin/clientes"
        active-class="active-link"
      >
        Clientes
      </router-link>

      <router-link
        to="/admin/produtos"
        active-class="active-link"
      >
        Produtos
      </router-link>

      <router-link
        to="/admin/horarios"
        active-class="active-link"
      >
        Horários
      </router-link>
    </nav>
  </aside>
</template>

<script>
export default {
  name: "NavBar"
}
</script>

<style scoped>
.sidebar {
  width: 220px;
  height: 100vh;
  background: #1D4046;
  color: white;
  padding: 20px;
  display: flex;
  flex-direction: column;
}

.logo {
  margin-bottom: 20px;
}

nav {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

nav a {
  color: white;
  text-decoration: none;
  padding: 8px;
  border-radius: 6px;
}

nav a:hover {
  background: #374151;
}

/* LINK ATIVO */
.active-link {
  background: #374151;
  text-decoration: underline;
  text-underline-offset: 6px;
}
</style>

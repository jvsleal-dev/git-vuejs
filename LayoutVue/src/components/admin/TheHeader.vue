<template>
  <header class="admin-header">
    <div class="admin-logo">
      <h2>imotech01</h2>
      <span class="admin-badge">admin</span>
    </div>

    <nav class="admin-nav">
      <router-link to="/admin/dashboard" class="nav-link">
        📊 Dashboard
      </router-link>
      <router-link to="/admin/imoveisadmin" class="nav-link">
        🏠 Imóveis
      </router-link>
      <router-link to="/admin/cliente" class="nav-link">
        👥 Clientes
      </router-link>
      <router-link to="/admin/config" class="nav-link">
        ⚙️ Config
      </router-link>
    </nav>

    <div class="admin-user">
      <span class="user-name">Admin</span>
      <button class="logout-btn" @click="logout">Sair</button>
    </div>
  </header>
</template>

<script>
export default {
  name: 'AdminNavbar',
  methods: {
    logout() {
      // Simples redirecionamento (depois você implementa a lógica real)
      window.location.href = '/'
    }
  }
}
</script>

<style scoped>
.admin-header {
  background-color: #1a1a1a;
  color: white;
  padding: 0 30px;
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
}

.admin-logo {
  display: flex;
  align-items: center;
  gap: 10px;
}

.admin-logo h2 {
  font-size: 1.3rem;
  margin: 0;
  color: white;
}

.admin-badge {
  background-color: #e44005;
  color: white;
  font-size: 0.7rem;
  padding: 2px 8px;
  border-radius: 12px;
  font-weight: 500;
  text-transform: uppercase;
}

.admin-nav {
  display: flex;
  gap: 20px;
}

.nav-link {
  color: #ccc;
  text-decoration: none;
  padding: 8px 16px;
  border-radius: 6px;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  gap: 6px;
}

.nav-link:hover {
  background-color: #333;
  color: white;
}

.nav-link.router-link-exact-active {
  background-color: #e44005;
  color: white;
}

.admin-user {
  display: flex;
  align-items: center;
  gap: 15px;
}

.user-name {
  color: #ccc;
  font-size: 0.9rem;
}

.logout-btn {
  background-color: transparent;
  border: 1px solid #e44005;
  color: #e44005;
  padding: 6px 16px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.2s;
}

.logout-btn:hover {
  background-color: #e44005;
  color: white;
}

/* Responsivo simples */
@media (max-width: 768px) {
  .admin-header {
    padding: 0 15px;
  }

  .admin-nav {
    gap: 5px;
  }

  .nav-link {
    padding: 6px 10px;
    font-size: 0.9rem;
  }

  .user-name {
    display: none;
  }
}

@media (max-width: 600px) {
  .admin-nav {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    background-color: #1a1a1a;
    padding: 10px;
    justify-content: space-around;
    border-top: 1px solid #333;
  }

  .admin-header {
    height: 60px;
  }

  .nav-link {
    flex-direction: column;
    font-size: 0.8rem;
    padding: 5px;
  }

  .admin-user {
    display: none;
  }
}
</style>
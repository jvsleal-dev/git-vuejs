<template>
  <div class="admin-layout">
    <AdminNavbar />
    <main class="admin-content">
      <router-view />
    </main>
  </div>
</template>

<script>
import AdminNavbar from '../components/admin/TheHeader.vue'

export default {
  name: 'AdminLayout',
  components: {
    AdminNavbar
  }
}
</script>

<style scoped>
.admin-content {
  margin-top: 70px;
  padding: 30px;
  min-height: calc(100vh - 70px);
  background-color: #f5f5f5;
}

@media (max-width: 600px) {
  .admin-content {
    margin-top: 60px;
    margin-bottom: 70px;
    padding: 20px;
  }
}
</style>
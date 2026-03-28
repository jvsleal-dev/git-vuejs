<script setup>
import NavBar from '@/components/admin/NavBar.vue'
</script>

<template>
  <div class="layout">
    <!-- Sidebar -->
    <NavBar />

    <!-- Conteúdo -->
    <main class="content">
      <router-view />
    </main>
  </div>
</template>

<style scoped>
.layout {
  display: flex;
}

/* área das páginas */
.content {
  flex: 1;
  padding: 20px;
  background: #f5f5f5;
  min-height: 100vh;
  color: black;
}
</style>


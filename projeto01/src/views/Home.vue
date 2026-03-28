<template>
  <div class="home">
    <h1>Bem-vindo ao meu site 🚀</h1>

    <p>
      Essa é a página <strong>Home</strong>.  
      Ela aparece quando você acessa a rota <code>/</code>.
    </p>

    <div class="botoes">
      <!-- navegação usando rotas -->
      <router-link to="/about" class="btn">Sobre</router-link>
      <router-link to="/login" class="btn">Login</router-link>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Home'
}
</script>

<style scoped>
.home {
  min-height: 80vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  text-align: center;
  padding: 20px;
}

h1 {
  font-size: 2.5rem;
  margin-bottom: 10px;
}

p {
  font-size: 1.1rem;
  max-width: 500px;
  margin-bottom: 30px;
}

.botoes {
  display: flex;
  gap: 15px;
}

.btn {
  padding: 10px 20px;
  background-color: #42b883;
  color: white;
  text-decoration: none;
  border-radius: 6px;
  font-weight: bold;
  transition: 0.3s;
}

.btn:hover {
  background-color: #369870;
}
</style>

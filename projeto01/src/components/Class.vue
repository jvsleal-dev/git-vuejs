<template>
  <header class="header">
    <div>
      <h1>logo</h1>
    </div>
    <div>
      <button @click="aberto = !aberto">|||</button>
    </div>
    <nav class="menu" :class="{ ativo: aberto }">
      <ul>
        <li>home</li>
        <li>sobre</li>
        <li>contato</li>
      </ul>
    </nav>
  </header>
</template>
<script>
export default {
  name: 'app',
  data() {
    return {
      aberto: false,
    }
  },
}
</script>
<style>
.header {
  display: flex;
  flex-direction: row;
  justify-content: space-around;
  align-items: center;
  background-color: antiquewhite;
  height: 15vh;
  position: relative;
}
ul {
  display: flex;
  list-style: none;
  gap: 30px;
}
button {
  display: none;
}
@media (max-width: 780px) {
  button {
    display: flex;
  }
  .menu {
    display: none;
  }
  ul {
    display: flex;
    flex-direction: column;
  }
  .menu.ativo {
    display: block;
    position: fixed;
    top: 0px;
    left: 0px;
    background-color: antiquewhite;
    padding: 20px;
    transition: 2s;
    width: 100%;
  }
}
</style>

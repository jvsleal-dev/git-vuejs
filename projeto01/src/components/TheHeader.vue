<template>
  <header>
    <div>
      <img src="/logo.png" alt="" />
    </div>
    <button @click="aberto = !aberto">☰</button>
    <nav class="menu" :class="{ ativo: aberto }">
      <ul>
        <li>inicio</li>
        <li>produtos</li>
        <li>contato</li>
        <li>sobre</li>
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
header {
  display: flex;
  flex-direction: row;
  justify-content: space-around;
  align-items: center;
  background-color: #ffde59;
  position: relative;
}
img {
  height: 120px;
}
ul {
  display: flex;
  flex-direction: row;
  gap: 25px;
  list-style: none;
  color: aliceblue;
  font-size: 20px;
  font-family: 'Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif;
  transition: 2s;
}
button {
  display: none;
  background-color: #bc1823;
  border: none;
  color: aliceblue;
  padding: 3px;
}
@media (max-width: 780px) {
  .menu {
    display: none;
  }
  button {
    display: block;
  }
  li {
    border-bottom: 2px solid #bc1823;
    margin: 0;
  }
  ul {
    display: flex;
    flex-direction: column;
  }
  .menu.ativo {
    display: block;
    position: absolute;
    top: 110px;
    left: 0;
    background-color: #ffde59;
    width: 100%;
    transition: 2s;
  }
  
}
</style>

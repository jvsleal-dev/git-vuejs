<template>
  <section class="section">
    <div class="texto">
      <h1>bem-vindo ao consultório da DRA.Carla Dias</h1>
      <p>Endocrinologia e Metabologia para uma vida plena e saudável.</p>
      <button>descubra mais</button>
    </div>
  </section>
</template>
<style scoped>
.section {
     position: relative; /* ← FALTAVA ISSO */
  height: 80vh;
  background-image: url('fundo.png');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  display: flex;
  align-items: center; /* centro vertical */
  justify-content: center;
  color: aliceblue;
}
.section::before {
  content: '';
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
}

.texto {
  display: flex;
  flex-direction: column;
  align-items: center;

  text-align: center;
  position: relative;
  z-index: 1;
  color: white;
}
h1{
    margin: 20px;
    font-size: 50px;
}
p{
    margin: 15px;
    font-size: 18px;
}
button{
    border: none;
    background-color:#1ACEB0;
    padding: 15px;
    color: aliceblue;
    font-size: 15px;
    border-radius: 20px;

}
</style>

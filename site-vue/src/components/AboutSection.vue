<template>
  <section class="sobre">
    <h2>Dr. Rômulo Tavares</h2>
    <p>
      Endocrinologia e Metabologia para uma vida plena e saudável. <br />
      Foco em emagrecimento consciente e bem-estar integral.
    </p>
    <button>agende sua consulta</button>

    <div class="card">
<div class="img"> <img src="/nutri.png" alt=""></div>
<div class="textsobre">
    <h2>Conheça o Dr. Rômulo Tavares</h2>
    <p class="TextSobre">Médico especialista em Endocrinologia e Metabologia, com vasta experiência no diagnóstico e tratamento de distúrbios hormonais e metabólicos. Graduado em 2016, com residência médica pelo HUAC/UFCG e especialização em Ultrassonografia Geral, Dr. Rômulo dedica-se a oferecer um atendimento humanizado e baseado nas mais recentes evidências científicas.</p>
</div>
    </div>
  </section>
</template>
<style scoped>
.sobre {
 min-height: 50vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  gap: 20px;
  margin-top: 30px;
}
.textsobre h2 {
  font-size: 26px;
}

.textsobre p {
  font-size: 16px;
  line-height: 1.6;
}

button{
     border: none;
    background-color:#1ACEB0;
    padding: 15px;
    color: aliceblue;
    font-size: 15px;
    border-radius: 20px;
}
.card{
    background-color:var(--secondary);
    width: 90vw;
    border-radius: 10px;
    padding: 25px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    

}
img{
    height: 180px;
    width: 180px;
    border-radius: 50%;
}
.textsobre{
    
    width: 85vw;
    margin: 10px;
}
</style>

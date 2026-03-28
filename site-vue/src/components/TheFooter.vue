<template>
  <footer class="footer">
    <div class="pai">
      <div class="card">
        <h3>Dr. Rômulo Tavares</h3>
        <p>Endocrinologia e Metabologia com foco no seu bem-estar integral.</p>
      </div>
      <div class="card">
        <h3>Links Úteis</h3>
        <a href="">sobre DRA.Carls</a>
        <a href="">serviços</a>
        <a href="">contato</a>
      </div>
      <div class="card">
        <h3>contato</h3>
        <p>R. João Alves de Carvalho Barros, N 625 - Aabb, Serra Talhada - PE, 56903-265</p>
        <p>telefone: <strong>85-0000-0000</strong></p>
      </div>
    </div>
  </footer>
</template>
<style scoped>
.footer {
  background-color: var(--text);

}
.pai {
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: var(--text);
  min-height: 40vh;
  margin: 15px;
   flex-wrap: wrap;
    gap: 20px;
      align-items: stretch; /* importante para cards terem mesma altura */
}
a{
    color: white;
}
.card {
     flex: 1;           
  max-width: 300px;  
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 20px;

  background-color: var(--text); /* opcional para contraste */
  width: 300px;           /* largura padrão */
  max-width: 90%;         /* não ultrapassa 90% da tela */
  min-height: auto;       /* altura automática conforme o conteúdo */
  gap: 10px;              /* espaço entre elementos internos */
  box-shadow: 0 2px 5px rgba(0,0,0,0.1); /* leve sombra para destaque */
  border-radius: 8px;     /* cantos arredondados */
}

</style>
<script></script>

<template>
  <section class="servicos">
    <h1>Nossos Serviços</h1>
    <p class="subtitulo">
      Conheça os serviços que oferecemos para ajudar você
    </p>

    <div class="cards">
      <div class="card" v-for="servico in servicos" :key="servico.id">
        <h2>{{ servico.titulo }}</h2>
        <p>{{ servico.descricao }}</p>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'Servicos',
  data() {
    return {
      servicos: [
        {
          id: 1,
          titulo: 'Desenvolvimento Web',
          descricao: 'Criação de sites e sistemas modernos, rápidos e responsivos.'
        },
        {
          id: 2,
          titulo: 'Landing Pages',
          descricao: 'Páginas focadas em conversão e vendas.'
        },
        {
          id: 3,
          titulo: 'Sistemas Personalizados',
          descricao: 'Soluções sob medida para o seu negócio.'
        }
      ]
    }
  }
}
</script>

<style scoped>
.servicos {
  padding: 40px;
  text-align: center;
}

.subtitulo {
  margin-bottom: 30px;
  color: #666;
}

.cards {
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
}

.card {
  background: #f4f4f4;
  padding: 20px;
  width: 260px;
  border-radius: 8px;
}

.card h2 {
  margin-bottom: 10px;
}
</style>

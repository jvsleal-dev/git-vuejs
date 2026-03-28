<template>
<section class="Card">
    <h2>
        Principais Condições Tratadas
    </h2>
<div class="container">
    <div v-for="Card in Cards" class="cards">
    <h3>{{ Card.titulo }}</h3>
    <p>{{ Card.descricao}}</p>
    
    </div>
</div>
</section>
</template>
<style scoped>
.Card{
    display: flex;
    
    flex-direction: column;
    justify-content: center;
    align-items: center;
    min-height:60vh;
}
h2{
    font-size: 35px;
   margin: 25px;

}
.cards{
    border: 1px solid #42F5BF;
    border-radius: 15px;
    width: 350px;
    height: 180px;
    text-align: center;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: 15px;
    margin: 10px;
    background-color: var(--secondary);

    

}
h3{
    color: #42F5BF;
}

.container{
display: flex;
flex-direction: row;
flex-wrap: wrap;
gap: 25px;
justify-content: center;
align-items: center;
}
</style>
<script>
export default{
    name:'app',
    data(){
        return{
            Cards: [
  {
    id: 1,
    titulo: 'Endocrinologia Clínica',
    descricao: 'Avaliação e tratamento de distúrbios hormonais com abordagem individualizada.',
    imagem: '/card1.png'
  },
  {
    id: 2,
    titulo: 'Emagrecimento Consciente',
    descricao: 'Planos personalizados para perda de peso saudável e sustentável.',
    imagem: '/card2.png'
  },
  {
    id: 3,
    titulo: 'Diabetes e Metabolismo',
    descricao: 'Controle e acompanhamento do diabetes com foco em qualidade de vida.',
    imagem: '/card3.png'
  },
  {
    id: 4,
    titulo: 'Saúde Hormonal',
    descricao: 'Investigação e equilíbrio hormonal para homens e mulheres.',
    imagem: '/card4.png'
  },
  {
    id: 5,
    titulo: 'Avaliação Metabólica',
    descricao: 'Diagnóstico preciso para prevenção e tratamento de doenças metabólicas.',
    imagem: '/card5.png'
  },
  {
    id: 6,
    titulo: 'Acompanhamento Humanizado',
    descricao: 'Atendimento próximo, empático e baseado em evidências científicas.',
    imagem: '/card6.png'
  }
]

        }
    }
}
</script>

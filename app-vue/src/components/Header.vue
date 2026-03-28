<template>
  <h1>header </h1>
  <!--
    div que será repetida para cada item do array "todos"
    v-for percorre o array
    local  → representa o objeto atual do array
    index  → representa a posição do item no array (começa em 0)
    :key   → identifica cada elemento de forma única (boa prática no Vue)
    class  → aplica o estilo CSS da classe "todos"
  -->
    <!--
  <h1 :class="{'title':true,'title-home': ishome}">curso vue js 3</h1>

  <p :class="['text',{'title':true,'title-home': ishome}]">lorem ipsom </p>
 <h3 :style="classestilo">teste</h3>
  <div v-for="(local, index) in todos" :key="local.id" class="todos">
    <!--
      A imagem só será renderizada se existir local.imgSrc
      Isso evita erros quando o objeto não tem imagem
    -->
      <!--
    <img
      v-if="local.imgSrc"
      :src="local.imgSrc"
      :alt="local.imgAlt || 'Imagem do item'"
      class="todo-img"
    />-->

    <!--
      Exibindo o índice e o ID do item
      {{ }} é interpolação de dados no Vue
    -->
      <!--
    <span class="todo-text"> {{ index }} - {{ local.id }} </span>
  </div>
  -->
</template>

<script>
export default {
  beforeUnmount(){
    console.log('before unmounted')
  },
  unmounted(){
    console.log('unmounted');
  },
  // Nome do componente principal
  name: "App",

  // data() retorna os dados reativos do componente
  data() {
    return {
      pclass:true,
      ishome:false,
      classtitle: "title",
      classestilo:{'color':'red'},
      /*
        Array de objetos
        Cada objeto representa uma tarefa (todo)
        Esses dados agora são reativos
      */
      todos: [
        {
          userId: 1,
          id: 1,
          title: "delectus aut autem",
          completed: false,
          imgSrc: "https://via.placeholder.com/150",
        },
        {
          userId: 1,
          id: 2,
          title: "quis ut nam facilis et officia qui",
          completed: false,
          imgAlt: "foto de vitor",
        },
        {
          userId: 1,
          id: 3,
          title: "fugiat veniam minus",
          completed: false,
        },
        {
          userId: 1,
          id: 4,
          title: "et porro tempora",
          completed: true,
        },
        {
          userId: 1,
          id: 5,
          title:
            "laboriosam mollitia et enim quasi adipisci quia provident illum",
          completed: false,
        },
      ],
    };
  },
};
</script>

<style>
.title {
  font-size: 15px;
  color: blue;
  font-family:
    "Lucida Sans", "Lucida Sans Regular", "Lucida Grande",
    "Lucida Sans Unicode", Geneva, Verdana, sans-serif;
}
.text{
  color: rgb(28, 182, 79);
  font-size: 30px;
}
.title-home{
  color: green;
  font-family: 'Trebuchet MS', 'Lucida Sans Unicode', 'Lucida Grande', 'Lucida Sans', Arial, sans-serif;
  font-size: 20px;
}
/*
  Estilo aplicado aos itens da lista
*/
.todos {
  background-color: #111;
  color: #fff;
  margin-bottom: 8px;
  padding: 10px;
  border-radius: 6px;

  /* organiza imagem e texto */
  display: flex;
  align-items: center;
  gap: 10px;
}

/* Estilo da imagem */
.todo-img {
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: 4px;
  border: 1px solid #444;
}

/* Texto do item */
.todo-text {
  font-size: 14px;
  font-weight: 500;
}
</style>

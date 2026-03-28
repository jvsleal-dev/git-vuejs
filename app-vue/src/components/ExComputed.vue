<template>
  <!-- Exibe o nome completo vindo do computed -->
  <div>
    {{ fullName }}
  </div>

  <!-- 
    v-for percorre a lista "Completed"
    Cada item do array é representado pela variável "todo"
    :key é obrigatório para o Vue identificar cada elemento
  -->
    <div class="pai">
    <div class="quadro">
        <h2>do todo completas </h2>
  <div v-for="todo in inCompleted" :key="todo.id">
    <!-- Exibe o userId do todo -->
    {{ todo.userId }}

    <!-- Exibe se o todo está concluído (true/false) -->
    <span>{{ todo.completed }}</span>

    <br />
    <!-- Quebra de linha apenas para visual -->
    <br />
  </div>
</div>
  <div class="quadro">
    <h2>do todo incompletas</h2>
    <div v-for="todo in Completed">
      {{ todo.userId }} <span>{{ todo.completed }}</span>
    </div>
  </div>

  </div>
  <div>
  <div v-for="todo in Completed" :key="todo.id">
  {{ todo.userId }}
  <input type="checkbox" v-model="todo.completed">
</div>

  </div>
</template>

<script>
export default {
  // Nome do componente (boa prática)
  name: "App",

  /*
    data() retorna os dados reativos do componente
    Tudo que estiver aqui pode ser usado no template,
    em computed, methods, watch, etc.
  */
  data() {
    return {
      /*
        Objeto "user"
        Usado para montar o nome completo no computed
      */
      user: {
        first_name: "joão",
        last_name: "vitor",
      },

      /*
        Array de tarefas (todos)
        Cada objeto representa uma tarefa
      */
      todos: [
        {
          userId: 1,
          id: 1,
          title: "delectus aut autem",
          completed: false,
        },
        {
          userId: 1,
          id: 2,
          title: "quis ut nam facilis et officia qui",
          completed: false,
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

  /*
    computed é usado quando:
    - o valor depende de dados reativos
    - o valor será exibido no template
    - você quer performance (cache automático)
  */
  computed: {
    /*
      fullName depende de:
      - user.first_name
      - user.last_name

      Ele só será recalculado se algum desses valores mudar
    */
    fullName() {
      // "this" acessa os dados do componente Vue
      return `${this.user.first_name} ${this.user.last_name}`;
    },

    /*
      Completed filtra o array "todos"
      Retorna apenas os NÃO concluídos (completed === false)

      ⚠️ Atenção:
      O nome "Completed" pode confundir,
      pois ele retorna os NÃO concluídos
    */
    Completed() {
      return this.todos.filter((todo) => !todo.completed);
    },
    inCompleted() {
      return this.todos.filter((todos) => todos.completed);
    },
  },

  /*
    methods são usados para:
    - ações
    - eventos
    - cliques
    - lógica que deve executar sempre
  */
  methods: {
    click() {
      // Exemplo de método (não usado ainda)
      console.log("clicou");
    },
  },
};
</script>
<style>
    .pai{
        display: flex;
        justify-content: center;
    }
    .quadro{
        border: 1px solid rgb(19, 6, 6);
        width: 250px;
        color: rgb(0, 0, 0);
        font-size: 15px;
    }
    
    body{
        background-color: rgb(255, 255, 255);
    }
</style>

<template>
  <section class="sec">
    <div>
      <input type="text" v-model="novaTarefa" @keyup.enter="adicionarTarefa()" />
      <button @click="adicionarTarefa()">adicionar tarefa</button>
    </div>
    <br />
    <div class="estilolista">
      <ul>
        <li v-for="(tarefa, index) in tarefas" :key="index">
          {{ tarefa.nomeTarefa }}
          <span v-if="tarefa.estado"> concluida</span>
          <span v-else>não concluida</span>
          <button @click="remover(index)">remover tarefa</button>
          <button @click="tarefaConcluida(index)">concluir tarefa</button>
          <button @click="tarefainconcluida(index)">tarefa não concluida</button>
        </li>
      </ul>
    </div>
  </section>
</template>
<script>
export default {
  name: 'app',
  data() {
    return {
      novaTarefa: '',
      tarefas: [],
    }
  },
  methods: {
    adicionarTarefa() {
      if (this.novaTarefa != '') {
        this.tarefas.push({
          nomeTarefa: this.novaTarefa,
          estado: false,
        })
        this.novaTarefa = ''
      }
    },
    tarefaConcluida(index) {
      this.tarefas[index].estado = true
    },
    remover(index) {
      this.tarefas.splice(index, 1)
    },
    tarefainconcluida(index){
        this.tarefas[index].estado = false
    }
  },
}
</script>
<style>
/* Estilização da seção principal */
.sec {
  max-width: 500px;
  margin: 50px auto;
  padding: 20px;
  background-color: #f8f8f8;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
  font-family: Arial, sans-serif;
}

/* Input e botão de adicionar */
.sec input[type="text"] {
  padding: 10px;
  width: 70%;
  border: 1px solid #ccc;
  border-radius: 6px;
  outline: none;
  font-size: 16px;
}

.sec button {
  padding: 10px 15px;
  margin-left: 5px;
  border: none;
  border-radius: 6px;
  background-color: #4caf50;
  color: white;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
}

.sec button:hover {
  background-color: #45a049;
}

/* Lista de tarefas */
.estilolista ul {
  list-style-type: none;
  padding: 0;
  margin-top: 20px;
}

.estilolista li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: #fff;
  padding: 10px 15px;
  margin-bottom: 10px;
  border-radius: 8px;
  box-shadow: 0 2px 6px rgba(0,0,0,0.05);
}

/* Tarefa concluída */
.estilolista li span {
  margin-right: 15px;
}

.estilolista li span:first-child {
  font-weight: bold;
}

.estilolista li span.concluida {
  text-decoration: line-through;
  color: gray;
}

/* Botões de cada tarefa */
.estilolista li button {
  background-color: #2196f3;
  margin-left: 5px;
}

.estilolista li button:hover {
  background-color: #1976d2;
}

/* Botão remover */
.estilolista li button.remover {
  background-color: #f44336;
}

.estilolista li button.remover:hover {
  background-color: #d32f2f;
}
</style>
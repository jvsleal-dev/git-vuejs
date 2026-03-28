<template>
  <h1>adicionar tarefas</h1>
  <div>
    <input type="text" v-model="novatarefa" placeholder="digite a sua tarefa" />
    <br />
    <button @click="adicionar">adicionar tarefa</button>
  </div>
  <div v-for="tarefa in taskStore.task" :key="tarefa.id">
    {{ tarefa.nome }}
       <!-- Botão para concluir a tarefa -->
        <button @click="taskStore.concluirTarefa(tarefa.id)">
          ✔
        </button>
        <p v-if="tarefa.status == true">concluido</p>
    <p v-else>inconcluido</p>
        
  </div>
</template>
<script setup>
import { ref } from 'vue'
import { useTaskStore } from '../../stores/TaskStore';
const taskStore = useTaskStore();
const novatarefa = ref('')
function adicionar(){

    if(novatarefa.value){
taskStore.addTask(novatarefa.value)
novatarefa.value = ''
    }

}
</script>

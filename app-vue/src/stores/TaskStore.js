import { defineStore } from "pinia";
export const useTaskStore = defineStore("task", {
  state: () => ({
    task: [],
  }),
  actions: {
    addTask(tarefa) {
      this.task.push({
        id: Date.now(),
        nome: tarefa,
        status: false,
      });
    },
   
    concluirTarefa(id) {
      const tarefa = this.task.find((t) => t.id == id);
      if (tarefa) {
        tarefa.status = true;
      }
    },
  },
});

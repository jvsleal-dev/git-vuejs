<template>
  <div>
    <h1>Lifecycle simples</h1>

    <p>Nome: {{ name }}</p>

    <button @click="changeName">
      Mudar nome
    </button>
  </div>
</template>

<script>
export default {
  name: "App",

  data() {
    return {
      name: "Vitor",
    };
  },

  // 🔹 CRIAÇÃO
  beforeCreate() {
    console.log("beforeCreate → data ainda NÃO existe");
  },

  created() {
    console.log("created → data já existe:", this.name);
  },

  // 🔹 MONTAGEM
  beforeMount() {
    console.log("beforeMount → DOM ainda não renderizado");
  },

  mounted() {
    console.log("mounted → DOM já está na tela");
  },

  // 🔹 ATUALIZAÇÃO
  beforeUpdate() {
    console.log("beforeUpdate → valor antigo:", this.name);
  },

  updated() {
    console.log("updated → DOM atualizado:", this.name);
  },

  methods: {
    changeName() {
      this.name = "João";
    },
  },
};
</script>



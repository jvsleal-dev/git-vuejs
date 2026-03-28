<template>
  <!-- Input de texto com two-way data binding -->
  <!-- Tudo que o usuário digitar será salvo em "name" -->
  <input type="text" v-model="name" />

  <br />

  <!-- Exibe em tempo real o valor da variável "name" -->
  {{ name }}

  <br />
  <br />
  <br />

  <!-- Select com v-model ligado à variável pageCount -->
  <!-- Sempre que mudar a opção, pageCount será atualizado -->
  <select v-model="pageCount">
    <option value="5">5</option>
    <option value="10">10</option>
    <option value="15">15</option>
  </select>

  <br />
  <br />

  <!-- Mostra o valor atual de pageCount -->
  {{ pageCount }}

  <br /><br>

  <!-- Input ligado a um objeto (user.first_nome) -->
  <!-- Qualquer alteração dispara o watch profundo (deep) -->
  <input 
    type="text"
    v-model="user.fist_nome"
    placeholder="Primeiro nome"
  >

  <br><br>

  <!-- Input ligado ao sobrenome -->
  <input 
    type="text" 
    v-model="user.lest_nome"
    placeholder="Último nome"
  >

  <br>

  <!-- Exibe os valores do objeto user -->
  {{ user.fist_nome }} {{ user.lest_nome }}
</template>

<script>
export default {
  // Nome do componente
  name: "app",

  /*
    data():
    Aqui ficam os estados reativos do componente.
    Toda variável declarada aqui será observada pelo Vue.
  */
  data() {
    return {
      // Nome digitado no input
      name: "",

      // Quantidade de páginas selecionadas
      pageCount: 5,

      // Objeto user com dois campos
      user: {
        fist_nome: "",
        lest_nome: ""
      }
    };
  },

  /*
    computed:
    Usado quando você precisa calcular algo
    baseado em dados reativos.
    (Não está sendo usado neste exemplo)
  */
  computed: {},

  /*
    watch:
    Observa mudanças em variáveis específicas
    e executa funções automaticamente
  */
  watch: {

    /*
      Observa a variável "name"
      Sempre que o valor mudar, essa função será chamada
    */
    name(newValue, oldValue) {
      // newValue → valor novo
      // oldValue → valor antigo

      // Só executa se o nome tiver 3 ou mais caracteres
      if (newValue.length >= 3) {
        this.saveUseName();
      }
    },

    /*
      Observa mudanças na variável pageCount
      Sempre que o usuário trocar o select,
      essa função será executada
    */
    pageCount(newValue, oldValue) {
      this.changePage();
    },

    /*
      Observa o objeto user inteiro
      deep: true → necessário para detectar mudanças internas
      (first_nome ou last_nome)
    */
    user: {
      handler() {
        console.log("user alterado");
      },
      deep: true
    }
  },

  /*
    methods:
    Funções que podem ser chamadas
    por eventos, watchers ou diretamente no template
  */
  methods: {

    // Simula uma requisição AJAX ao salvar o nome
    saveUseName() {
      console.log("ajax");
      console.log(this.name);
    },

    // Simula uma requisição ao mudar a página
    changePage() {
      console.log("ajax page");
    }
  }
};
</script>


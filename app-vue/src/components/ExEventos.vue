<template>
  <button @click="mensagem">clique aqui</button>
  <br />
  <input type="text" @keyup.enter="mensagem" v-model="msg" />
  <br>
  <br>
  <form action="https://google.com" @submit.prevent="onSubmit">
    <input type="text " @keyup="onKey">
    <button type="submit" >
        enviar
    </button>
  </form>
</template>
<script>
    //pesquisar modificadores de eventos (vue js.org)
export default {
  name: "app",
  data() {
    return {
      msg: "",
    }
  },
  methods: {
    mensagem($evt) {
      alert(this.msg)
console.log($evt)

    },
    onSubmit(){
console.log(submit)
    },
    onKey($evt){

    }
  },
};
</script>

<template>
  <div>
    <pre>
        {{ $route.params.id }}
    </pre>
    usuarios 
    <br>
    <button @click="login()">login</button>
  </div>
</template>
<script>
export default {
  created() {
    //dados da rota atual
    console.log(this.$route);
    //funcionalidades da rota(do esquema do roteamento)
    console.log(this.$router);
  },
  methods:{
    login(){
        //ajax do login
        this.$router.push('/about')
        console.log('chegou')
    }
  }
};
</script>

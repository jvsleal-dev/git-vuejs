<template>
  <div>
    <div>two-way data binding</div>
  </div>
  <br /><br />
  <label for="">nome</label>
  <br />
  <input v-model="name" type="text" />
  <br />
  {{ name }}
  <br /><br />
  <div>
    <label for="">sports</label>
    <br />
    <select name="" id="" v-model="sports">
      <option value="">escolha</option>
      <option value="futebol">futebol</option>
      <option value="futsal">futsal</option>
      <option value="basquete">basquete</option>
      <option value="corrida">corrida</option>
    </select>
    <br />
    {{ sports }}
  </div>
  <div>
    <br />
    <label for=""> news letter</label>
    <br />

    <input type="radio" value="sim" v-model="newsletter" /> sim
    <input type="radio" value="não" v-model="newsletter" /> não
    <br />
    {{ newsletter }}
  </div>

  <div>
    <br />
    <label for=""> checkbox</label>
    <br />

    <input type="checkbox" v-model="chektext" /> aceita nosso termos...
  
    <br>
    {{ chektext }}
  </div>
<br> <br>

<label for="">marque suas cores preferidas </label>
<br>
<input type="checkbox"
v-model="cores" value="vermelho">vermelho <br>
<input type="checkbox"
v-model="cores" value="azul">azul <br>
<input type="checkbox"
v-model="cores" value="amarelo">amarelo <br>
<input type="checkbox"
v-model="cores" value="verde">verde<br>
{{ cores }}
</template>

<script>
export default {
  name: "app",
  data() {
    return {
      name: "vitor",
      sports: "",
      newsletter: "",
      chektext:false,
      cores:[],
    };
  },
};
</script>

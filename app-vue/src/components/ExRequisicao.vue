<script setup>
    //importações
import { onMounted, ref } from 'vue';

// vetor contendo as postagens
let posts = ref([])
//roda quando o componente ja foi montado 
onMounted(()=>{
fetch('https://jsonplaceholder.typicode.com/users')
//then,deposi de acessar a a api o then retorna uma requisição que deve ser comvartida para json,ao converte eu terei acesso ao conteúdo da postagem
.then(retorno=> retorno.json())
//retorno ja convertido em json
.then(retorno =>posts.value = retorno)
});
</script>
<template>
    <h1>requisições</h1>
<table>
    <tr>
        <th>id</th>
        <th>nome</th>
        <th>nome de usuario</th>
        <th>email</th>
    </tr>
    <tr v-for="v in posts" >
        <td>{{ v.id }}</td>
        <td>{{ v.name }}</td>
        <td>{{ v.username }}</td>
        <td>{{ v.email }}</td>
    </tr>
</table>
</template>
<style>
   /* Reset básico */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* Título */
h1 {
  text-align: center;
  margin: 20px 0;
  font-family: Arial, Helvetica, sans-serif;
  color: #333;
}

/* Tabela */
table {
  width: 90%;
  margin: auto;
  border-collapse: collapse;
  font-family: Arial, Helvetica, sans-serif;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
}

/* Cabeçalho */
th {
  background-color: #2563eb; /* azul moderno */
  color: #fff;
  padding: 12px;
  text-transform: uppercase;
  font-size: 14px;
}

/* Células */
td {
  padding: 10px;
  text-align: center;
  border-bottom: 1px solid #ddd;
}

/* Linhas alternadas */
tr:nth-child(even) {
  background-color: #f3f4f6;
}

/* Hover */
tr:hover {
  background-color: #e5e7eb;
  transition: background-color 0.2s ease-in-out;
}

/* Responsividade simples */
@media (max-width: 768px) {
  table {
    font-size: 12px;
  }

  th,
  td {
    padding: 8px;
  }
}

</style>
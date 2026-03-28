<script setup>
//importa a funçõa que busca os psots da api
import { getPosts } from '../services/post'
//importa funções do vue
import { ref,onMounted,computed } from 'vue';
const loading = ref(false)
const error = ref(null)
//armazena todos os posts da api
const todosposts = ref([])
//vai definir a quantidade de posts que via parecer
const quantidade = ref(5)

async function Posts(){
try{
loading.value = true
error.value = null
const data = await getPosts()
//array.slice(inicio, fim)
todosposts.value = data
}catch(err){
   error.value = "Erro ao buscar posts"
    console.error(err)
}finally{
  loading.value = false
}

}
//execulta quando o componente é carregado na tela
onMounted(async()=>{
Posts()
})
//computed, ao valor de algo mudar ele execulta novamente
const quanposts = computed(()=>{
  return todosposts.value.slice(0,Number(quantidade.value))
})
</script>
<template>
   <main>
     <main>
       <div class="cabe">
         <h1>posts</h1>
           <input type="Number"
           v-model="quantidade"
           placeholder="quantidade"
           >
       </div>
         <article>
     
        <div v-for="(post,index) in quanposts" :key="index" class="post">
        <h4>{{ post.title }}</h4>
          <p>{{ post.body }}</p>
        </div>
         </article>
     </main>
   </main>
</template>
<style>
.cabe{
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
input{
  padding: 10px 25px;
  border-radius: 20px;
}
article{
 display: flex;
 flex-direction: row;
 flex-wrap: wrap;
gap: 20px;
 justify-content: center;


}
.post{
  width: 300px;
  padding: 15px;
  border-radius: 12px;
  max-height: 200px;
  border: 1px solid var(--color-text-title);
  margin: 10px;
   box-shadow: 0 4px 10px rgba(0,0,0,0.05);
    text-align: left;
    transition: 0.3s;
     display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.post:hover {
  transform: translateY(-5px);
}
.post h4 {
  margin-bottom: 10px;
}
</style>
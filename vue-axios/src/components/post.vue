<template>
  <main>

    <h1>Posts</h1>

    <!-- mostra loading -->
    <p v-if="loading">Carregando posts...</p>

    <!-- mostra erro -->
    <p v-if="error">{{ error }}</p>

    <!-- lista os posts -->
    <div v-for="post in posts" :key="post.id">
      <p><strong>User:</strong> {{ post.userId }}</p>
      <p><strong>Body:</strong> {{ post.body }}</p>
    </div>

  </main>
</template>

<script setup>

// importa funções do Vue
import { ref, onMounted } from "vue";

// importa função da API
import { getPosts } from "../services/posts";

// estados reativos
const posts = ref([]);
const loading = ref(false);
const error = ref(null);

// função que busca os posts
const buscarPosts = async () => {

  try {
    loading.value = true;

    // chama função do service
    posts.value = await getPosts();

  } catch (err) {

    error.value = "Erro ao carregar posts";
    console.error(err);

  } finally {

    loading.value = false;
  }

};

// executa quando o componente carrega
onMounted(buscarPosts);

</script>

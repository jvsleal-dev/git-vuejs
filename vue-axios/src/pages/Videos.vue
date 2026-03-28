<script setup>
import api from '../services/api.js'
import { onMounted, ref } from 'vue'
const videos = ref([])
onMounted(async () => {
  try {
    const response = await api.get('/videos.json')
    videos.value = response.data
  } catch (error) {
    console.error('erro ao carregar videos:', error)
  }
})
</script>
<template>
  <main>
    <section class="container">
      <h1>vídeos</h1>
      <section class="videos">
        <div class="video" v-for="(video, index) in videos" :key="index">
          <a :href="video.link">
            <img :src="video.thumb" :alt="video.title" />
            <div class="videotitle">{{ video.title }}</div>
          </a>
        </div>
      </section>
    </section>
  </main>
</template>
<style scoped>
main {
  display: flex;
  justify-content: center;
}
.video img {
  width: 100%;
}
.video {
  width: 80%;
  margin-bottom: 22px;
}
.videos{
   display: flex;
   flex-direction: column;
   align-items: center;
   

}
.video a{
   color: var(--color-text-dark-);
   font-weight: 600;
}
@media(min-width:700px){
   .videos{
      flex-direction: row;
      align-items: flex-start;
      flex-wrap: wrap;
      justify-content: center;
   }
   .video{
      width: 30%;
      margin-right: 30px;
   }
}
</style>

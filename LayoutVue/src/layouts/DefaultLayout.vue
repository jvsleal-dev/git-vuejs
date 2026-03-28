<template>
   <div class="header">
<TheHeader></TheHeader>
   </div>
   <router-view />
</template>
<script setup>
import TheHeader from '@/components/site/TheHeader.vue'; 
</script>
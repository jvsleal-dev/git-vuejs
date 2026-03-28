<template>
  <TheSection />
  <AboutSection />
  <TheCards />
  <TheFooter />
</template>

<script>
import TheSection from '../components/HeroSection.vue'
import AboutSection from '../components/AboutSection.vue'
import TheCards from '../components/TheCards.vue'
import TheFooter from '../components/TheFooter.vue'

export default {
  components: {
    TheSection,
    AboutSection,
    TheCards,
    TheFooter,
  },
}
</script>

<template>
  <div>
    <Theheader />
    <Login />
  </div>
</template>

<script>
import Login from './components/piniaComponents/login.vue'
import Theheader from './components/piniaComponents/Theheader.vue'

export default {
  name: 'App',
  components: {
    Login,
    Theheader
  }
}
</script>





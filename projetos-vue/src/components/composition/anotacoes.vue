<template>
  <appHook v-if="showApp"></appHook>
  <button @click="showApp = !showApp">trocar</button>
<br>
  <AppButton data-vue="vitinho">save

    <template #icon></template>
  </AppButton>
  <!--
  <nav>
    <RouterLink to="/">home |</RouterLink>

    <RouterLink to="/sobre">sobre |</RouterLink>
    <RouterLink to="/contato">contato |</RouterLink>
  </nav>
   -->
  <RouterView></RouterView>
 
  {{ user.first_name }}
  <br />
  {{ full_name }}
  <button @click="user.first_name = 'luan'">atualizar</button>
</template>

<script>
import { ref, reactive, computed, watch } from 'vue'

import appHook from './components/composition/appComponent.vue'
import AppButton from './components/composition/appButton.vue';

//composition api
export default {
  name: 'app',
components:{
  appHook,
  AppButton
},
  setup() {

const showApp = ref(false)

    const user = reactive({
      first_name: 'joão',
      last_name: 'leal',
    })

    const admin = ref({
      first_name: 'admin',
      last_name: 'supremo',
    })

    let nome = 'vitor'

    const novoNome = () => {
      nome = 'pedro'
    }

    const full_name = computed(() => {
      return `${user.first_name} ${user.last_name}`
    })

    watch(
      user,
      () => {
        alert('mudou')
      },
      {
        deep: true,
      },
    )

    return {
      user,
      nome,
      novoNome,
      full_name,
      showApp,
      admin // ✅ apenas completando retorno
    }
  },
}
</script>

// importa a função que cria uma store no Pinia
import { defineStore } from 'pinia'

// define e exporta a store de autenticação
export const useAuthStore = defineStore('auth', {

  // STATE → dados globais e reativos
  state: () => ({
    user: null,       // guarda os dados do usuário
    isLogged: false   // indica se está logado ou não
  }),

  // ACTIONS → funções que alteram o estado
  actions: {

    // função de login (fake)
    login(email, password) {

      // simula validação de backend
      if (email === 'admin@email.com' && password === '123') {

        // salva os dados do usuário
        this.user = {
          name: 'Admin',
          email: email
        }

        // marca como logado
        this.isLogged = true

      } else {
        // erro de login
        alert('Email ou senha inválidos')
      }
    },

    // função de logout
    logout() {
      // limpa os dados do usuário
      this.user = null

      // marca como deslogado
      this.isLogged = false
    }
  },

  // GETTERS → valores derivados do state (tipo computed)
  getters: {

    // retorna o nome do usuário ou vazio
    userName(state) {
      return state.user ? state.user.name : ''
    }
  }
})



 
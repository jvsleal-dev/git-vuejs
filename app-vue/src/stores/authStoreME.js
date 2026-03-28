import { defineStore } from "pinia";

// Exporta a store com nome 'useAuthStoreMe'
export const useAuthStoreMe = defineStore("auth", {
  // ============ STATE ============
  // state deve ser uma função que retorna um objeto
  // Isso garante que cada instância tenha seu próprio estado
  state: () => ({
    user: null,     // Armazena dados do usuário logado
    status: false   // Indica se o usuário está logado (true/false)
  }),
  
  // ============ ACTIONS ============
  // Actions são métodos que modificam o estado
  actions: {
    // Action para realizar login
    login(email, nome) {
      // Verifica se as credenciais são válidas
      if(email === "mail@leal" && nome === 'vitor') {
        // Se válidas, atualiza o estado
        this.user = {
          nome: nome,    // Atribui o nome recebido
          email: email   // Atribui o email recebido
        }
        alert('Login realizado com sucesso!')
        this.status = true  // Marca como logado
        
      } else {
        // Se inválidas, mostra erro
        alert("Email ou nome inválidos")
      }
    },
    
    // Action para fazer logout
    logout() {
      this.user = null     // Remove dados do usuário
      this.status = false  // Marca como deslogado
      // ⚠️ CORREÇÃO: Removi a vírgula extra que causaria erro
    }
  },
  
  // ============ GETTERS ============
  // Getters são como propriedades computadas da store
  getters: {
    // Getter que retorna o nome do usuário ou string vazia
    useName(state) {
      // Se user existe, retorna user.nome, senão retorna ''
      return state.user ? state.user.nome : ''
    }
    
    // Poderia adicionar mais getters:
    // isLogged: (state) => state.status,
    // userEmail: (state) => state.user?.email || ''
  }
})
<template>
  <!-- 
    TEMPLATE - Parte visual do componente
    Tudo aqui vira HTML renderizado no navegador
  -->
  <div>
    <!-- 
      Título estilizado com CSS inline
      style: atributo para estilização direta no elemento
    -->
    <h1 style="color: red; font-size: 30px">LOGIN</h1>
    
    <!-- 
      Input para nome
      v-model="nome": Cria ligação bidirecional com a variável 'nome'
      placeholder="nome": Texto de exemplo dentro do input
    -->
    <input type="text" v-model="nome" placeholder="nome" />
    <br /> <!-- Quebra de linha -->

    <!-- 
      Input para email
      Mesma lógica do input acima, mas ligado à variável 'email'
    -->
    <input type="text" v-model="email" placeholder="email" />
    <br />

    <!-- 
      Botão para acionar o login
      @click="logar": Quando clicado, executa a função 'logar'
    -->
    <button @click="logar">logar</button>
  </div>
</template>

<script>
// ============ IMPORTAÇÕES ============
// Importa a função que gerencia a store de autenticação
import { useAuthStoreMe } from "../../stores/authStoreME";

// Importa 'ref' do Vue para criar variáveis reativas
import { ref } from "vue";

// ============ LOG PARA DEBUG ============
// Executa imediatamente quando o componente é importado
// (antes mesmo do setup() rodar)
console.log("ola - Componente Login importado");

// ============ EXPORTAÇÃO DO COMPONENTE ============
export default {
  // Nome do componente (opcional, mas útil para debugging)
  name: "Login",

  // ============ setup() ============
  // Função especial do Vue 3 Composition API
  // É onde toda a lógica reativa do componente é definida
  setup() {
    // 1. INICIALIZA A STORE DO PINIA
    // Cria/conecta com a store de autenticação
    const AuthStore = useAuthStoreMe();
    
    // 2. CRIA VARIÁVEIS REATIVAS
    // ref("") cria uma variável reativa com valor inicial vazio
    // Quando o valor muda, o Vue atualiza automaticamente o template
    const nome = ref("");   // Para armazenar o nome digitado
    const email = ref("");  // Para armazenar o email digitado

    // 3. DEFINE FUNÇÕES DO COMPONENTE
    // Função chamada quando o botão "logar" é clicado
    function logar() {
      // Chama a action 'login' da store, passando os valores
      AuthStore.login(email.value, nome.value);
      
      // Limpa os inputs após o login
      // .value é necessário para acessar o valor dentro de ref()
      nome.value = "";
      email.value = "";
    }

    // 4. RETORNA TUDO PARA O TEMPLATE
    // Todas as variáveis e funções retornadas ficam
    // disponíveis para uso no <template>
    return {
      nome,      // Disponibiliza a variável 'nome' no template
      email,     // Disponibiliza a variável 'email' no template
      logar,     // Disponibiliza a função 'logar' no template
      // AuthStore // (NÃO retornada - só usada internamente)
    };
  }
  // Fim do setup()
};
</script>

<!-- 
  CSS poderia ser adicionado aqui:
  <style scoped>
    Estilos específicos para este componente
  </style>
-->

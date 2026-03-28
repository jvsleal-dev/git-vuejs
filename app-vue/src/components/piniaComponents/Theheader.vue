<template>
    <!-- 
        TEMPLATE - Parte visual do componente
        Aqui definimos o HTML que será renderizado
    -->
    <div>
        <!-- 
            Interpolação do Vue {{ }}
            Mostra o valor retornado pelo getter "useName" da store
            Se user existir: mostra o nome
            Se user for null: mostra string vazia ''
        -->
        <p>{{ useAuthStore.useName }}</p>
    </div>
</template>

<script>
// IMPORTAÇÕES
// Importa a função que cria/usa a store de autenticação
import { useAuthStoreMe } from '../../stores/authStoreME';

// Exporta o componente
export default {
    // setup() - Função especial do Vue 3 Composition API
    // É executada antes do componente ser criado
    // Aqui definimos a lógica reativa do componente
    setup() {
        // 1. INICIALIZAÇÃO DA STORE
        // useAuthStoreMe() cria uma instância da store
        // ou retorna uma existente se já foi criada
        const useAuthStore = useAuthStoreMe();
        // useAuthStore agora contém:
        // - state (user, status)
        // - actions (login, logout)
        // - getters (useName)
        
        // 2. RETORNO DAS PROPRIEDADES REATIVAS
        // Tudo retornado aqui fica disponível no template
        return {
            useAuthStore, // Disponibiliza a store para o template
            // Poderia retornar outras variáveis ou funções aqui
        }
    }
    // Fim do setup()
}
</script>
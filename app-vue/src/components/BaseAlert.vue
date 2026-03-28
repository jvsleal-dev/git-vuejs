<!--
  TEMPLATE: Estrutura HTML do componente
  Esta seção define a marcação visual do componente
-->
<template>
  <!-- 
    Div principal do componente de alerta
    :class - Binding dinâmico de classes CSS
    Baseclass - Propriedade computada que retorna as classes a serem aplicadas
  -->
  <div :class="Baseclass">
    <!-- 
      Exibição do texto principal do alerta
      {{ text }} - Sintaxe de interpolação do Vue para exibir o valor da prop 'text'
      O conteúdo será substituído dinamicamente pelo valor atual de 'text'
    -->
    {{ text }}
    
    <!-- 
      SLOT: Sistema de conteúdo projetado do Vue
      Permite que conteúdo adicional seja inserido no componente quando usado
      Exemplo de uso no componente pai:
      <MeuAlerta>Conteúdo extra aqui</MeuAlerta>
      O conteúdo entre as tags será renderizado neste local
    -->
    <slot />
    
    <!-- 
      Botão para fechar o alerta
      @click - Diretiva para lidar com eventos de clique
      onfechar() - Método executado quando o botão é clicado
      "x" - Texto do botão (poderia ser um ícone em uma versão mais elaborada)
    -->
    <button @click="onfechar()">x</button>
  </div>
</template>

<!-- 
  SCRIPT: Lógica JavaScript do componente
  Contém a definição das propriedades, dados, métodos e lógica do componente
-->
<script>
// Exporta a definição do componente como um objeto
export default {
  /*
    PROPS: Propriedades do componente (entradas/dados recebidos do componente pai)
    Props são reativas - mudanças no componente pai são refletidas automaticamente
  */
  props: {
    // Propriedade 'variant': define o tipo/estilo do alerta
    variant: {
      type: String,      // Tipo de dado esperado: String
      default: "",       // Valor padrão se não for fornecido: string vazia
      // Exemplos de uso: "success", "danger", "warning", "info"
    },
    
    // Propriedade 'text': texto principal exibido no alerta
    text: {
      type: String,      // Tipo de dado esperado: String
      default: "",       // Valor padrão se não for fornecido: string vazia
      // Este texto será exibido como conteúdo principal do alerta
    },
  },
  
  /*
    COMPUTED: Propriedades computadas (valores derivados/calculados)
    São cacheados baseados em suas dependências reativas
    São recalculados apenas quando as dependências mudam
  */
  computed: {
    // Propriedade computada 'Baseclass': calcula as classes CSS a serem aplicadas
    Baseclass() {
      // Retorna um array com as classes CSS
      return [
        "alert",  // Classe CSS base sempre aplicada
        
        // Classe condicional: só é adicionada se 'variant' tiver valor
        // Operador ternário: condição ? valor-se-verdadeiro : valor-se-falso
        this.variant ? `alert-${this.variant}` : ""
        // Se variant = "success" → "alert-success"
        // Se variant = "danger" → "alert-danger"
        // Se variant = "" → "" (string vazia, não adiciona classe)
      ];
      // O Vue converterá este array para: class="alert alert-success" (por exemplo)
    },
  },
  
  /*
    METHODS: Métodos do componente (funções que podem ser chamadas)
    São funções que executam lógica em resposta a eventos do usuário
  */
  methods: {
    // Método 'onfechar': executado quando o botão de fechar é clicado
    onfechar() {
      // 1. EMISSÃO DE EVENTO: Comunica-se com o componente pai
      // $emit - Método Vue para emitir eventos personalizados
      // 'close' - Nome do evento (o componente pai escutará por este nome)
      // O componente pai pode escutar com: @close="minhaFuncaoHandler"
      this.$emit('close');
      // Esta é a maneira correta de comunicar ações do filho para o pai
      
      // 2. ALERTA DO NAVEGADOR: Feedback imediato (apenas para demonstração)
      // alert() - Função nativa do JavaScript para diálogo modal
      // Em aplicações reais, geralmente se evita alert() por questões de UX
      alert('clicou');
      // Nota: Em produção, considere usar um sistema de notificação mais sofisticado
    }
  },
  
  /*
    OPCIONAL: Outras opções que poderiam ser adicionadas
    
    data() { return { ... } } - Para estado interno do componente
    watch: { ... } - Para observar mudanças em propriedades específicas
    mounted() { ... } - Hook de ciclo de vida (executado quando componente é montado)
    created() { ... } - Hook de ciclo de vida (executado quando componente é criado)
  */
};
</script>

<!-- 
  STYLE: Estilos CSS do componente
  Define a aparência visual do componente
-->
<style scoped>
  /*
    A diretiva 'scoped' torna estes estilos locais ao componente
    Vue adiciona automaticamente um atributo único (ex: data-v-123456) a todos os elementos
    Isso evita que os estilos vazem e afetem outros componentes
    
    Sem 'scoped', os estilos seriam globais (afetariam toda a aplicação)
  */
  
  /* 
    CLASSE BASE: .alert
    Estilos aplicados a todos os alertas, independentemente da variante
  */
  .alert {
    /* Layout Flexbox: cria um container flexível para os itens internos */
    display: flex;
    
    /* Distribui espaço entre os itens: primeiro no início, último no final */
    justify-content: space-between;
    /* Visualização: [texto e slot]_________[botão] */
    
    /* Espaçamento interno: 5px em todas as direções */
    padding: 5px;
    /* Cria um espaço entre o conteúdo e as bordas do alerta */
    
    /* Bordas arredondadas: raio de 6px */
    border-radius: 6px;
    /* Suaviza as quinas do retângulo */
    
    /* Cor do texto: cinza */
    color: gray;
    
    /* Cor de fundo: cinza claro (#ddd) */
    background-color: #ddd;
    /* Esta é a cor padrão para alertas sem variante específica */
  }
  
  /* 
    CLASSE VARIANTE: .alert-success
    Estilos específicos para alertas do tipo "success" (sucesso)
    Aplicada quando: variant="success"
  */
  .alert-success {
    /* Cor de fundo: verde RGB (12, 175, 12) */
    background-color: rgb(12, 175, 12);
    /* Verde geralmente indica sucesso, confirmação ou ação positiva */
    
    /* Cor do texto: aliceblue (tons de azul muito claro) */
    color: aliceblue;
    /* Texto claro contrasta bem com fundo escuro */
  }
  
  /* 
    CLASSE VARIANTE: .alert-danger
    Estilos específicos para alertas do tipo "danger" (perigo/erro)
    Aplicada quando: variant="danger"
  */
  .alert-danger {
    /* Cor de fundo: vermelho */
    background-color: red;
    /* Vermelho geralmente indica erro, perigo ou ação negativa */
    
    /* Nota: A cor do texto não foi sobrescrita, herdará de .alert (gray) */
    /* Isso pode ser um problema de contraste (texto cinza em fundo vermelho) */
    /* Sugestão: adicionar 'color: white;' para melhor legibilidade */
  }
  
  /*
    OPCIONAL: Outras variantes que poderiam ser adicionadas
    
    .alert-warning {
      background-color: orange;
      color: black;
    }
    
    .alert-info {
      background-color: blue;
      color: white;
    }
  */
</style>
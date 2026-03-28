import { defineStore } from 'pinia'
export const useContatoStore = defineStore('contato', {
  state: () => ({
    contato: [],
  }),
  actions: {
    addContato(nome, numero) {
      //retona o
      const verificacao = this.contato.find(c => c.numero === numero)

      if (!verificacao) {
        this.contato.push({
          nome: nome,
          numero: numero,
        })
      }else{
        alert('numero já existente')
      }

    },
    remove(numero){
         this.contato = this.contato.filter(c => c.numero !== numero)
    },
   // Função para editar um contato existente
editarContato(numero, novoNome, novoNumero) {

  // Procura no array o contato com o número informado
  // find percorre o array e retorna o primeiro contato encontrado
  const contato = this.contato.find(c => c.numero === numero)

  // Se encontrar o contato
  if (contato) {

    // Atualiza o nome do contato
    contato.nome = novoNome

    // Atualiza o número do contato
    contato.numero = novoNumero
  }

  // Se não encontrar, nada acontece
}

  },
  getters:{
    listacontato(state){
        return this.contato.map(contato => ({
nome:contato.nome,
numero:contato.numero
        }))
    }
  }
})

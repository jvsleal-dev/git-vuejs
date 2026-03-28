import axios from 'axios'
//cria a instancia da api viaCEp
const api = axios.create({
  baseURL: 'https://viacep.com.br/ws',
})

//função que busca dados da CEP
//recebe o CEP e rotorna os dados da cidade

export async function buscarCEP(CEP) {
  //remove traços e espaços
  const cepLimpo = CEP.replace('-', '').trim()
  //replace substitui uma parte por outra
  //trim remove espaço no começo e no final
  //faz a requisiçãoget passando o cep limpo
  const response = await api.get(`/${cepLimpo}/json`)
  //caso cep não exista
  if (response.data.erro) {
    throw new Error('cep não encontrado')
    //Erro é uma objeto de erro do js
    //new cria um erro com mensagem personalizada
    //throw lança um erro
    //quando executa,o codigo para naquele ponto e vai para o catch
  }
  //retorna os dados
  return response.data
}

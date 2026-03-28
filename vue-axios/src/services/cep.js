import axios from "axios";
export const api = axios.create({
baseURL:'https://viacep.com.br/ws/'
})
export async function buscarCep(cep){
    //limpa o cep 
    const cepLimpo = cep.replace(/\D/g, "");
    //verifica se o cep tem 8 digitos
    if(cepLimpo.length !== 8){
        //cria um erro
        throw new Error("cep invalido")
    }
    //faz um requisição do tipo get passando o cep e bucando a cidade
    const response = await api.get(`${cepLimpo}/json/`)
//verifica se não retornar nada 
    if(response.data.erro){
        throw new Error("cep não encontrados")
    }
    return response.data;
}

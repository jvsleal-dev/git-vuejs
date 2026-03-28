//importa o axios para fazer requisições HTTP
import axios from "axios"
//cria uma instância do axios
//aqui define a URL base da api
export const api = axios.create({
    baseURL:"https://jsonplaceholder.typicode.com/"
})
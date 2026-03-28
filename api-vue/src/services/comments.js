//importa a configuração da API
import { api } from "./api"
//função para buscar todos os comentarios
export async function getComments(){
    //faz a requisição GET para comments
    //GET é usados para fazerbuscas
    const response = await api.get("/comments")
//retorna apenas os dados 
return response.data;


}
//busca um comentário pelo id
export async function getCommentsById(id){
      // Faz uma requisição GET para o endpoint '/comments/{id}'
    // Usa template string para inserir o ID dinamicamente na URL
    const response = await api.get(`/comments/${id}`);
    return response.data;

}
export async function getCommentsByIdPost(postId){
       // Faz uma requisição GET para o endpoint '/comments' com um parâmetro de query
    // O parâmetro 'postId' filtra os comentários por ID do post
    const response = await api.get(`/comments?postId=${postId}`);
    return response.data;
}
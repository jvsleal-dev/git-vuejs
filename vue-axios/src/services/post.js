import axios from "axios";
const api = axios.create({
    baseURL:'https://jsonplaceholder.typicode.com/',
    timeout:5000,
    headers:{
        'Content-Type':'application/json'
    }
});

export async function getPosts(){
    try{
        const response = await api.get('posts')
        return response.data;
    }catch(err){
        console.error('erro ao buscar comentarios',err)
    }
}
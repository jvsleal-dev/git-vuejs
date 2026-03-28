import axios from "axios"
 const base_URL = "https://holidays.abstractapi.com/v1/"
 const chaveAPI = "c127f089883342da96bc320eec9003d8"
 export async function buscarferiados(pais,ano){
  try{
  const response = await axios.get(base_URL,{
    params:{
      api_key:chaveAPI,
      country:pais,
      year:ano,
      month:11,
        day:2
    }
  })
  return response.data
 }catch(erro){
  console.error('erro ao buscar feriados',erro)
  throw erro
 }
}
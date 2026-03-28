import axios from 'axios';
//isso cria a instacia do axios
const api = axios.create({
    //url base,com os jsons
baseURL:'https://raw.githubusercontent.com/william-costa/wdev-mock-site-resources/master/api'
});
//faz com o que a instância da api possa ser exportada para outros lugares
export default api;
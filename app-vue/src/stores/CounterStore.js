import {defineStore} from 'pinia'

export const useCounterStore = defineStore('conter',{
//state propriedades reativas
state(){
    return{
        count:0
    }
},
//action são os metodos
actions:{
    increment(){
        this.count++;
    }
},

//getters são as propriedades computadas
getters:{
    showCount(){
        return 'o valor do count é :'+ this.count;
    }
}
})
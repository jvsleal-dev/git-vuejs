<template>
<section>
   
    
    <div class="modal" :class="{ativar:aberto}">
        <button class="btnoff" @click="aberto = !aberto">x</button>
<h1>aviso</h1>
    <p>ao confirmar essa ação não terá como voltar tras em hipotese alguma</p>
    </div>
    <button @click="aberto = !aberto">enviar</button>
</section>

</template>
<script>
export default{
    name:'app',
    data(){
        return{
            aberto:false
        }
    }
}

</script>
<style>
section{
    display: flex;
    justify-content: center;
    align-items: center;
    height: 50vh;
    flex-direction: column;
    background-color: black;
}
body{
    background-color: black; 
}
.modal{
    width: 350px;
    text-align: center;
    background-color: antiquewhite;
    padding: 30px;
    margin: 10px;
    position: relative;
    display: none;
}
.btnoff{
position: absolute;
top:-11px;
right:-7px;
border: none;
background-color: red;
height: 19px;
width: 17px;
justify-content: center;
align-items: center;
display:flex;
border-radius: 60%;
color:aliceblue;
font-size: 15px;
}
.modal.ativar{
    display: flex;
}
.btnoff:hover{
    transition: 0.5s;
    font-size: 19px;
    height: 20px;
width: 18px;
}
</style>
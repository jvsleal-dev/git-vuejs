<template>
    <p>a mensagem é: {{ texto }}</p>
</template>
<script>
name:'mensagem'
export default{
    props:{
        texto:String
    }
}
</script>
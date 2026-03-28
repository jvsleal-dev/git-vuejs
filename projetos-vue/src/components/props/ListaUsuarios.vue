<template>
<p v-for="lista in usuarios">
    {{ 'id é: ' +  lista.id + ' nome é: ' + lista.nome }}
</p>
</template>
<script>
export default{
    name:'users',
    props:{
        usuarios:Array
    }
}

</script>
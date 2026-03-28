<template>
<h1>nome: {{ usuarios.nome }}</h1>

<h3> idade: {{ usuarios.idade }}</h3>

<h3>id:{{ usuarios.id }}</h3>

<h3>email:{{ usuarios.email }}</h3>
</template>
<script>
export default{
    props:{
        usuarios:Object
    }
}
</script>
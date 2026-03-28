<script setup>

let n1 = [{nome:'vitor',idade:10},{nome:'pedro',idade:12},{nome:'joão',idade:19}]

</script>
<template>
    <ul>
        <li v-for="n in n1">
            {{ 'meu nome é: ' + n.nome + ' minha idade é: ' + n.idade }}
        </li>
    </ul>
</template>
<style>
    li{
        list-style: none;
    }
</style>
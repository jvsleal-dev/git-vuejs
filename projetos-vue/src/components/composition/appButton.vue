<template>
<div><button>
    {{ variante }}
    <slot></slot>
    <slot name="icon"></slot>
</button></div>

</template>
<script>
export default{
    props:{
varinte:{
    type:String,
    default:'salvar'
}
    },
    //emit envia dados para o pai 
    //props envia dados do pai para o filho
    setup(props,{slots}){

console.log(slots)

// ✅ COMPLEMENTO DO EXERCÍCIO
const variante = props.varinte

return { variante }

    }
}
</script>

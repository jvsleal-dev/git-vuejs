<template>
  <button>{{ label }}</button>
</template>
<script>
export default{
    props:{
        label:{
            type:String,
        default:'clique aqui'
        }
    }
}
</script>

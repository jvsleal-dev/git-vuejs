<template>
    <header class="header">
     <slot name="title" v-if="$slots.title"></slot>
     <slot name="descriptions"></slot>
     <slot ></slot>
    </header>
</template>

<script>
    export default{
       name:'app',
       data(){
        return{

        }
       }
    }
</script>
<style>
  
</style>
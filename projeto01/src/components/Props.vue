<template>
<div>
  <h3>olá {{ nome }}</h3>
  <h3>você tem: {{ idade }}</h3>
  <p v-if="idade >= 18">maior de idade</p>
  <p v-else>menor de idade</p>
  
</div>

</template>
<script>
export default{
  props:{
   nome:String,
   idade:Number
  }
}
</script>

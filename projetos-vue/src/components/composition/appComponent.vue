<template>
<div>hook</div>
</template>
<script>
import { onBeforeMount, onMounted} from 'vue'
export default{
    
    setup(){
onBeforeMount(()=>{
  console.log('onbeforemonted')
})
 onMounted(()=>{
  console.log("onmounted")
 })

 
    }
}
</script>
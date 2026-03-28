<template>
    <header>
       
            <router-link to="/layout/teste01">teste posts </router-link>
             <router-link to="/layout/teste02">teste api </router-link>
        
    </header>
</template>
<script setup>

</script>
<style scoped>
header{
    display: flex;
    flex-direction: column;
    background-color: var( --color-background-nav);
    width: 170px;
    padding: 10px;
    gap: 20px;

  
}
a{
    color: aliceblue;
    text-decoration: underline;
}
a:hover{
      transform: translateY(-1px);
      font-size: 17px;
      transition: 0.3s;
}
</style>
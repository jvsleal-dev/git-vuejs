 <script setup>

</script>
 <template>
 <main>
<div class="text-top">
    vídeos novo toda <b>quinta</b> ás 20 horas

</div>
<a href="https://www.youtube.com/watch?v=kmsM_hHrDHE&t=2630s" target="blank"><img src="https://raw.githubusercontent.com/william-costa/wdev-mock-site-resources/master/assets/images/subscribe.svg" alt="inscreva-se" id="subscribe"></a>
<div class="text-botton">
youtube.com
</div>
 </main>
</template>
<style scoped>
main{
    background-color: var(--color-background-home);
    justify-content: center;
    align-items: center;
}
.text-top{
    color: var(--color-text-light);
    font-size: 22px;
    margin-bottom: 20px;
}
.text-botton{
    color: var(--color-text-light);
    font-size: 18px;
    margin-top: 20px;
}
#subscribe{
    width: 330px;
}
@media(min-width:760px){
    #subscribe{
        width: 400px;
    }
}
</style>
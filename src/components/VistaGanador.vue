<script setup>
defineProps(['ganador'])
const emit = defineEmits(['reiniciar'])
</script>
<template>
  <div class="container text-center">
    <h1>¡Ganó {{ ganador?.nombre }}!</h1>
   
  </div>
</template>
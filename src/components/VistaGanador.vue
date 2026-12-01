<script setup>
defineProps(['ganador'])
const emit = defineEmits(['reiniciar'])
</script>

<template>
  <div class="max-w-3xl mx-auto text-center p-5">
    <h1 class="text-3xl font-bold mb-4">¡Ganó {{ ganador?.nombre }}!</h1>

    <img :src="ganador?.pokemon?.imagen" class="w-48 mx-auto" />

    <button
      @click="emit('reiniciar')"
      class="mt-4 bg-red-600 text-white px-6 py-2 rounded">Reiniciar</button>
  </div>
</template>
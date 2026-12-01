<script setup>
const emit = defineEmits(['empezar'])
</script>

<template>
  <div class="max-w-3xl mx-auto text-center p-5">
    <h1 class="text-3xl font-bold mb-4">ARENA POKÉMON</h1>
    <p class="mb-6">Combate por turnos para dos jugadores</p>

    <button
      @click="emit('empezar')"
      class="bg-red-600 text-white px-6 py-2 rounded"
    >
      Empezar
    </button>
  </div>
</template>
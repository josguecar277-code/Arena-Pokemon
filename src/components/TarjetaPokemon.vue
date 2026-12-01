<script setup>
defineProps(['pokemon'])
</script>

<template>
  <div class="p-2 cursor-pointer">
    <img :src="pokemon.imagen" class="w-32 mx-auto" />
    <p class="capitalize">{{ pokemon.nombre }}</p>
  </div>
</template>
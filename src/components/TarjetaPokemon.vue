 <script setup>
defineProps(['pokemon', 'seleccion'])
</script>

<template>
  <div
    class="card text-center h-100"
    :class="{ 'border-primary border-3': seleccion === 1, 'border-danger border-3': seleccion === 2 }"
    style="cursor: pointer"
  >
    <img :src="pokemon.artwork" class="card-img-top p-2" :alt="pokemon.nombre" />
    <div class="card-body p-2">
      <h6 class="text-capitalize">{{ pokemon.nombre }}</h6>
      <span v-for="t in pokemon.tipos" :key="t" class="badge bg-secondary me-1">{{ t }}</span>
    </div>
  </div>
</template> 
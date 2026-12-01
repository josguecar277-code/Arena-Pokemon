<script setup>
import { ref, onMounted } from 'vue'
import { obtenerPokemon } from '../api/pokeapi'
import PokemonCard from '../components/PokemonCard.vue'

const pokemones = ref([])
const elegido1 = ref(null)
const elegido2 = ref(null)

const emit = defineEmits(['iniciar'])

onMounted(async () => {
  const ids = [25, 6, 9, 3, 150, 94]
  pokemones.value = await Promise.all(ids.map(id => obtenerPokemon(id)))
})

function elegir(p) {
  if (elegido1.value === null) {
    elegido1.value = p
  } else {
    elegido2.value = p
  }
}

function comenzar() {
  emit('iniciar', elegido1.value, elegido2.value)
}
</script>

<template>
  <div class="max-w-3xl mx-auto text-center p-5">
    <h1 class="text-3xl font-bold mb-4">ELIGE TUS POKÉMON</h1>

    <div class="grid grid-cols-3 gap-4">
      <PokemonCard
        v-for="p in pokemones"
        :key="p.id"
        :pokemon="p"
        @click="elegir(p)"
      />
    </div>

    <p class="mt-4">Jugador 1: {{ elegido1?.nombre }}</p>
    <p>Jugador 2: {{ elegido2?.nombre }}</p>

    <button
      :disabled="!elegido1 || !elegido2"
      @click="comenzar"
      class="mt-4 bg-red-600 text-white px-6 py-2 rounded disabled:opacity-50"
    >
      Comenzar Batalla
    </button>
  </div>
</template>
<script setup>
import { ref, onMounted } from 'vue'
import { obtenerPokemon } from '../api/pokeapi'

const pokemones = ref([])

onMounted(async () => {
  const ids = [25, 6, 9, 3, 150, 94]
  pokemones.value = await Promise.all(ids.map(id => obtenerPokemon(id)))
})

const elegido1 = ref(null)
const elegido2 = ref(null)

function elegir(p){

    if (elegido1.value === null) {
        elegido1.value = p

    } else {
    elegido2.value = p
}
}


const emit = defineEmits (['iniciar'])

function comenzar (){
    emit('iniciar', elegido1.value,elegido2.value)
}
</script>

<template>
  <div class="container text-center">
    <h1>ARENA POKÉMON</h1>

    <div class="row">
      <div v-for="p in pokemones" :key="p.id" class="col-4">
        <img :src="p.imagen" width="120" @click="elegir(p)">
        <p class="text-capitalize">{{ p.nombre }}</p>
         
      </div>
    </div>
    <p>Jugador 1: {{ elegido1?.nombre }}</p>
     <p>Jugador 2: {{ elegido2?.nombre }}</p>
     <button class="boton btn-danger" disabled ="!elegido1 ||!elegido2" @click="comenzar">Comenzar Batalla</button>
  </div>
</template>
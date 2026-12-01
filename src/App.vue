<script setup>
import { ref } from 'vue'
import WelcomeView from './views/WelcomeView.vue'
import ArenaView from './views/ArenaView.vue'
import VictoryView from './views/VictoryView.vue'

const vista = ref('inicio') // 'inicio' | 'batalla' | 'ganador'
const ganador = ref(null)
const jugador1 = ref(null)
const jugador2 = ref(null)

function iniciarBatalla(j1, j2) {
  jugador1.value = j1
  jugador2.value = j2
  vista.value = 'batalla'
}

function terminarBatalla(g) {
  ganador.value = g
  vista.value = 'ganador'
}

function reiniciar() {
  jugador1.value = null
  jugador2.value = null
  ganador.value = null
  vista.value = 'inicio'
}
</script>

<template>
  <WelcomeView v-if="vista === 'inicio'" @iniciar="iniciarBatalla" />

  <ArenaView v-else-if="vista === 'batalla'" :jugador1="jugador1" :jugador2="jugador2" @terminar="terminarBatalla"/>

  <VictoryView v-else :ganador="ganador" @reiniciar="reiniciar" />
</template>


  
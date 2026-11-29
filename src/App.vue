<script setup>
import { ref } from 'vue'
import VistaInicio from './components/VistaInicio.vue'
import VistaBatalla from './components/VistaBatalla.vue'
import VistaGanador from './components/VistaGanador.vue'

const vista = ref('inicio') // 'inicio' | 'batalla' | 'ganador'
const ganador = ref(null  )
const jugador1 = ref(null)
const jugador2 = ref(null)





function iniciarBatalla(j1, j2) {
  jugador1.value = j1
  jugador2.value= j2  
  vista.value = 'batalla'
}

function terminarBatalla(g) {
  ganador.value = g
  vista.value = 'ganador'
}

function reiniciar() {
  jugador1.value= null
  jugador2.value= null
  ganador.value= null
  vista.value = 'inicio'
}
</script>

<template>

  <VistaInicio v-if="vista === 'inicio'" @iniciar="iniciarBatalla" />

  <VistaBatalla v-else-if="vista === 'batalla'" :jugador1="jugador1" :jugador2="jugador2"
   @terminar="terminarBatalla" />

 <VistaGanador v-else :ganador="ganador"
  @reiniciar="reiniciar"/>
</template>   
export async function obtenerPokemon(id) {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
  const data = await res.json()
  return {
    id: data.id,
    nombre: data.name,
    imagen: data.sprites.other['official-artwork'].front_default
  }
}
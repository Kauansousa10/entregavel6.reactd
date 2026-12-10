const BASE_URL = 'https://pokeapi.co/api/v2'

export class NaoEncontradoError extends Error {
  constructor(nome) {
    super(`Pokémon "${nome}" não encontrado.`)
    this.name = 'NaoEncontradoError'
  }
}

export async function buscarPokemon(nome) {
  const termo = nome.trim().toLowerCase()
  const resposta = await fetch(`${BASE_URL}/pokemon/${encodeURIComponent(termo)}`)

  // fetch NÃO lança erro em 404/500, por isso checamos response.ok
  if (resposta.status === 404) throw new NaoEncontradoError(nome)
  if (!resposta.ok) throw new Error(`Erro HTTP ${resposta.status}`)

  return resposta.json()
}

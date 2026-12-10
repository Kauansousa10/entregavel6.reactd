import { useState, useEffect } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Input from './components/Input'
import Button from './components/Button'
import Alert from './components/Alert'
import Spinner from './components/Spinner'
import PokemonCard from './components/PokemonCard'
import { buscarPokemon, NaoEncontradoError } from './services/pokeapi'

function App() {
  const [termo, setTermo] = useState('')
  const [pokemon, setPokemon] = useState(null)
  // status: 'loading' | 'success' | 'error' | 'notfound' | 'idle'
  const [status, setStatus] = useState('idle')
  const [mensagemErro, setMensagemErro] = useState('')

  async function carregar(nome) {
    setStatus('loading')
    setMensagemErro('')
    try {
      const dados = await buscarPokemon(nome)
      setPokemon(dados)
      setStatus('success')
    } catch (erro) {
      setPokemon(null)
      if (erro instanceof NaoEncontradoError) {
        setStatus('notfound')
      } else {
        setMensagemErro('Falha na conexão ou erro no servidor. Tente novamente.')
        setStatus('error')
      }
    }
  }

  // Parte 1: função assíncrona chamada dentro de useEffect (carga inicial)
  useEffect(() => {
    carregar('pikachu')
  }, [])

  // Busca acionada por botão: chamada feita no submit, não no useEffect
  function handleSubmit(e) {
    e.preventDefault()
    if (!termo.trim()) return
    carregar(termo)
  }

  function limpar() {
    setTermo('')
    setPokemon(null)
    setStatus('idle')
    setMensagemErro('')
  }

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Header />

      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col items-center gap-6 px-4 py-8">
        <form onSubmit={handleSubmit} className="flex w-full items-end gap-2">
          <Input
            label="Nome ou número do Pokémon"
            value={termo}
            onChange={(e) => setTermo(e.target.value)}
            placeholder="ex: charizard ou 6"
          />
          <Button type="submit" disabled={status === 'loading'}>Buscar</Button>
        </form>

        {status === 'loading' && <Spinner />}

        {status === 'error' && (
          <div className="w-full space-y-3">
            <Alert variant="error">{mensagemErro}</Alert>
            <Button variant="secondary" onClick={limpar}>Limpar</Button>
          </div>
        )}

        {status === 'notfound' && (
          <div className="w-full space-y-3 text-center">
            <Alert variant="warning">
              😕 Não encontramos nenhum Pokémon com esse nome. Confira a grafia e tente de novo!
            </Alert>
            <Button variant="danger" onClick={limpar}>Limpar</Button>
          </div>
        )}

        {status === 'success' && pokemon && <PokemonCard pokemon={pokemon} />}

        {status === 'idle' && (
          <Alert variant="success">Digite o nome de um Pokémon para começar.</Alert>
        )}
      </main>

      <Footer />
    </div>
  )
}

export default App

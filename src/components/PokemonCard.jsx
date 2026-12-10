import Card from './Card'
import Badge from './Badge'

function PokemonCard({ pokemon }) {
  const imagem =
    pokemon.sprites.other?.['official-artwork']?.front_default || pokemon.sprites.front_default

  return (
    <Card title={`#${pokemon.id} ${pokemon.name}`}>
      <img src={imagem} alt={pokemon.name} className="mx-auto h-48 w-48 object-contain" />
      <div className="my-3 flex justify-center gap-2">
        {pokemon.types.map((t) => (
          <Badge key={t.type.name} variant="primary">
            {t.type.name}
          </Badge>
        ))}
      </div>
      <div className="flex justify-around text-gray-700">
        <p>Altura: <strong>{pokemon.height / 10} m</strong></p>
        <p>Peso: <strong>{pokemon.weight / 10} kg</strong></p>
      </div>
    </Card>
  )
}

export default PokemonCard

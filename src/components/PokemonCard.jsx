import {useState, useEffect} from 'react'

export default function PokemonCard({url, name, filtroTipo}){
  const [detalhes, setDetalhes] = useState(null)
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    fetch(url)
    .then(res => res.json())
    .then(data => setDetalhes(data))
  }, [url])


  const CORES_TIPOS = {
    fire: '#F08030',
    water: '#6890F0',
    grass: '#78C850',
    electric: '#F8D030',
    ice: '#98D8D8',
    fighting: '#C03028',
    poison: '#A040A0',
    ground: '#E0C068',
    flying: '#A890F0',
    psychic: '#F85888',
    bug: '#A8B820',
    rock: '#B8A038',
    ghost: '#705898',
    dragon: '#7038F8',
    dark: '#705848',
    steel: '#B8B8D0',
    fairy: '#EE99AC',
    normal: '#A8A878'
  };

  if(!detalhes) return <div className="pokemon-card">Carregando...</div>

  const fotoPadrao = detalhes.sprites.other['official-artwork'].front_default
  const fotoShiny = detalhes.sprites.other['official-artwork'].front_shiny

  const nomePadrao = name
  const nomeShiny = name + ' shiny✨'

  const tiposDoPokemon = detalhes.types.map(t => t.type.name)
  const deveExibir = filtroTipo === "all" || tiposDoPokemon.includes(filtroTipo)
  if(!deveExibir)return null

  return(
    <div 
      className="pokemon-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      >
      
      <img 
      src={isHovered ? fotoShiny : fotoPadrao} 
      alt={name}
      style={{transition: '0.3s'}} 
      />
      <h3>{isHovered ? nomeShiny : nomePadrao}</h3>
    <div className="types-container">
      {detalhes.types.map( t => (
        <span
        key={t.type.name}
        className='type-pill'
        style={{backgroundColor: CORES_TIPOS[t.type.name]}}
        >
          {t.type.name}
        </span>
        
      ))}
    </div>
    </div>


    
  )

}
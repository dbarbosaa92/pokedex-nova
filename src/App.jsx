import { useState, useEffect } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import PokemonCard from './components/PokemonCard'
import PullToRefresh from 'react-simple-pull-to-refresh'

function App() {
  const [pokemons, setPokemons] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [busca, setBusca] = useState('')
  const [tipoSelecionado, setTipoSelecionado] = useState('all')
  const listaTipos = ['all', 'grass', 'fire', 'water', 'bug', 'normal', 'poison', 'electric', 'ground', 'fairy', 'fighting', 'psychic', 'rock', 'ghost', 'ice', 'dragon', 'steel', 'dark'];

  const buscarDados = () => {
    return fetch('https://pokeapi.co/api/v2/pokemon?limit=151')
    .then(response => response.json())
    .then(data => {
      setPokemons(data.results)
      setCarregando(false)
    })
    .catch(err => console.error(err))
  }

  useEffect(() => {
    buscarDados()
  }, [])

  const pokemonsFiltrados = pokemons.filter(poke => 
    poke.name.toLowerCase().includes(busca.toLowerCase())
  )

  if (carregando) return <h1>Buscando pokemons...</h1>

  return (
    <>
    <Navbar />
   <div className="app-container">
    <h1>Seja bem vindo a Pokédex!</h1>

      {/* Barra de pesquisa */}
      <div className="search-container">
        <input type="text" placeholder='Pesquisar Pokémon...' value={busca} 
        onChange={(e) => setBusca(e.target.value)}/>
      </div>

    {/* Filtro de tipos */}
    <div className="filter-wrapper">
      <label htmlFor="tipo-select">Filtrar por tipo: </label>
      <select 
      id="tipo-select"
      value={tipoSelecionado}
      onChange={(e) => setTipoSelecionado(e.target.value)}
      className='tipo-dropdown'
      >
        {listaTipos.map(tipo => (
          <option key={tipo}  value={tipo}>
            {tipo.charAt(0).toUpperCase() + tipo.slice(1)}
          </option>
        ))}
      </select>
    </div>

      {/* Grid de Pokemons  */}
      <PullToRefresh onRefresh={buscarDados} pullingContent="Puxe para atualizar!">
    <div className="pokemon-grid">
      {pokemonsFiltrados.map((poke) => (
        <PokemonCard key={poke.name} name={poke.name} url={poke.url} filtroTipo={tipoSelecionado}/>
      ))}
    </div>
    </PullToRefresh>
    {pokemonsFiltrados.length === 0 && (
      <p>Nenhum Pokémon foi encontrado com o nome "{busca}"</p>
    ) }
   </div>
   </>
   
  )

  
}

export default App

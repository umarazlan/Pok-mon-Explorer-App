import React, { useEffect, useState } from 'react'
import { PokemonCard } from './PokemonCard';
import { getPokemonList } from './Api';
import axios from 'axios';


export const Pokemon = () => {
    const [pokemon, setPokemon] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [search, setSearch] = useState("");

  // const API = "https://pokeapi.co/api/v2/pokemon?limit=24";

  const fetchPokemon = async () => {
   try {
     const response = await  getPokemonList();
     const data = await response.data;
    //console.log(data.results);

    const detailedPokemonData = data.results.map(async(curPokemon)=>{
    
     const res = await axios.get(curPokemon.url)
     return res.data 
    })
   // console.log(detailedPokemonData);

    const detailedResponses = await Promise.all(detailedPokemonData);
    console.log(detailedResponses);

    setPokemon(detailedResponses);
    setLoading(false);
    
   } catch (error) {
    console.log(error);
    setLoading(false);
    setError(error)
   }
  }

  useEffect(()=>{
    fetchPokemon();
  },[])
  
  // search functionality
  const searchPokemon = pokemon.filter((curPokemon)=>curPokemon.name.toLowerCase().includes(search.toLowerCase()));

  if (loading) {
    return (
        <div>
            <h1>Loading...</h1>
        </div>
    )
  }
  if (error) {
    return (
        <div>
            <h1>{error.message}</h1>
        </div>
    )
  }
  return (
    <>
    <section className=' flex flex-col '>
        <header className=''>
            <h1 className='font-bold items-center text-2xl md:text-4xl mt-6 md:mb-6 mb-2 p-2 flex justify-center text-[#799F0C]'>The Pokémon of 2025 !!</h1>
        </header>

        <div className='flex justify-center items-center m-2 md:mb-4'>
          <input className='bg-amber-50 md:p-2 p-1 border-b-2  border-gray-400 focus:border-emerald-500 outline-none ' type="text" placeholder='Search Pokemon' value={search} onChange={(e)=>setSearch(e.target.value)} />
        </div>

        <div>
            <ul className='grid grid-cols m-5 sm:grid-cols-2 md:grid-cols-3 gap-2 md:gap-6'>
                {
                searchPokemon.map((curPokemon)=>{
                return (
                        <PokemonCard key={curPokemon.id} pokemonData={curPokemon}/>

                    );
                })}

            
            </ul>
        </div>
    </section>
    </>
  )
}

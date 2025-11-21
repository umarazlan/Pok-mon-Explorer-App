import React from 'react'

export const PokemonCard = ({pokemonData}) => {
  return (
    <li className=' border-black m-1 flex flex-wrap flex-col items-center  justify-center text-slate-400 bg-slate-700 hover:shadow-[0_0_25px_#FFCB05] hover:border-[#FFCB05] transition-all duration-300'>
        <figure>
            <img className='md:h-40 md:w-40 h-20 w-20 ' src={pokemonData.sprites.other.dream_world.front_default} alt={pokemonData.name} />
        </figure>
        <h1 className='font-bold flex mt-3 text-xl md:text-3xl'>{pokemonData.name}</h1>
        <div className='mt-3'>
            <p className='rounded-2xl border-none text-sm text-white p-2 pl-3 pr-3 bg-emerald-500 hover:bg-emerald-500/80 transition-all duration-300'>
                {
                    pokemonData.types.map((curType)=> curType.type.name).join(",")
                }
            </p>
        </div>

        <div className='flex  m-3 p-2 md:text-xl text-sm flex-row text-gray-400'>
          <p className='p-2'>
            <span className='font-bold'>Height: </span> {pokemonData.height}     
          </p>

          <p className='p-2'>
            <span className='font-bold'>Weight: </span> {pokemonData.weight}
          </p>

          <p className='p-2'>
            <span className='font-bold'>Speed: </span>{pokemonData.stats[5].base_stat}
          </p> 

        </div>
    </li>
  )
}

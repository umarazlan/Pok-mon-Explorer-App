import axios from 'axios';
import React from 'react'

const api = axios.create({
    baseURL: "https://pokeapi.co/api/v2",
})

// get method ftn
export const getPokemonList = () =>{
   return api.get("/pokemon?limit=24"); 
}
import { Pokemon } from './pokemon.js';

// la clase Pokedex se encarga de obtener datos de la API y devolver objetos Pokemon
export class Pokedex {
    constructor(apiUrl = 'https://pokeapi.co/api/v2/pokemon/') {
        this.apiUrl = apiUrl;
    }

    // fetch de la API con manejo de errores
    async fetchPokemon(query) {
        // query puede ser nombre o id
        const response = await fetch(this.apiUrl + query.toString().toLowerCase());
        if (!response.ok) {
            throw new Error('No se encontró el Pokémon');
        }
        const data = await response.json();
        return new Pokemon(data);
    }
}

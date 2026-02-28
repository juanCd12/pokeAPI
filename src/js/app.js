import { Pokedex } from './pokedex.js';

// obtenemos elementos del DOM
const queryInput = document.getElementById('query');
const searchBtn = document.getElementById('searchBtn');
const resultDiv = document.getElementById('result');

// instanciamos la pokedex
const pokedex = new Pokedex();

// función que actualiza la interfaz con el pokemon
function showPokemon(pokemon) {
    resultDiv.innerHTML = pokemon.toCard();
}

// función que muestra mensaje de error
function showError(error) {
    resultDiv.innerHTML = `<p class="error">${error.message}</p>`;
}

// manejador de búsqueda
searchBtn.addEventListener('click', async () => {
    const q = queryInput.value.trim();
    if (!q) {
        showError(new Error('Ingresar nombre o id')); 
        return;
    }

    resultDiv.innerHTML = '<p>Cargando...</p>';
    try {
        // llamada asincrónica a la API
        const pokemon = await pokedex.fetchPokemon(q);
        showPokemon(pokemon);
    } catch (err) {
        showError(err);
    }
});

// opcional: buscar al presionar Enter
queryInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') {
        searchBtn.click();
    }
});

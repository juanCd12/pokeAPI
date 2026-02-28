# PokeDesk

Pequeño proyecto que simula un "Poke Desk" como el de la serie animada, usando HTML, CSS y JavaScript.

## Estructura de clases (Programación orientada a objetos)

- **Pokemon**: representa un Pokémon individual. Su constructor recibe los datos devueltos por la API y expone propiedades como `id`, `name`, `types` y un método `toCard()` que genera HTML listo para mostrar.
- **Pokedex**: maneja la comunicación con la API de [pokeapi.co](https://pokeapi.co/). Tiene un método `fetchPokemon(query)` que retorna una promesa que se resuelve con una instancia de `Pokemon`.

## Programación asíncrona y promesas

JavaScript no detiene el hilo principal mientras espera una respuesta de red. En cambio, usa **promesas** y **async/await**:

1. **fetch()** devuelve una promesa. Cuando se llama a `fetch(url)`, no tenemos inmediatamente los datos; obtenemos un objeto `Promise` que se cumplirá cuando la respuesta llegue.
2. El método `fetchPokemon` está declarado como `async`, lo que significa que dentro del método podemos usar la palabra clave `await` para "pausar" la ejecución del método hasta que la promesa se resuelva o rechace.
3. Al invocar `await pokedex.fetchPokemon(q)` en el manejador de evento, el flujo de ejecución permanece no bloqueado para el resto de la página; solo el código dentro de esa función `async` espera. Si la promesa se rechaza (por ejemplo porque no existe el Pokémon), el `try/catch` captura el error.
4. Este patrón (`async/await` + `try/catch`) es una forma legible de trabajar con promesas. Alternativamente se podría usar `.then()` y `.catch()` sobre la promesa retornada por `fetch()`.

### Ejemplo con promesas sin async/await
```js
pokedex.fetchPokemon('pikachu')
  .then(pokemon => console.log('Encontrado', pokemon))
  .catch(err => console.error('Error', err));
```

En resumen, el proyecto utiliza programación orientada a objetos para modelar los datos y asíncrona (promesas/await) para manejar operaciones de red sin bloquear la interfaz.

## Cómo probarlo

1. Abrir `src/index.html` en un navegador moderno.
2. Escribir un nombre (ej. `bulbasaur`) o un número (`1`).
3. Hacer clic en "Buscar" o presionar Enter.

El resultado se muestra en la tarjeta central. Si hay un error (número inválido), aparecerá un mensaje.

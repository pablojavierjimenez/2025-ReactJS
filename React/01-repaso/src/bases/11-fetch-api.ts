import type { GifRandomResponse } from "../data/giphy-response";

const API_KEY = "tAOBUgLd6NtsqlvHAJvvKebsx6fyc721";

const myRequest = fetch(
  `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=&rating=g`
);

// formato completo ( esto es lo mismo que abajo)
// myRequest
//   .then((resp) => {
//     resp.json().then((data) => {
//       console.log(data);
//     });
//   })
//   .catch((error) => console.log(error));

/**
 * Porque la respuesta inicial de <code>fetch</code> no contiene el cuerpo de los datos,
 * sino metadatos de la respuesta. El método <code>.json()</code> 
 * es una operación asíncrona que extrae y parsea el cuerpo como JSON.
 * 
 * Correcto. La primera promesa de fetch se resuelve con un objeto Response
 * que contiene información de la cabecera y el estado. 
 * Se necesita llamar al método .json() para procesar el cuerpo de la respuesta, 
 * el cual a su vez devuelve otra promesa.
 * 
 * ? este formato el el llamado promesas encadenadas
 */
myRequest
  .then((resp) => resp.json())
  .then(({ data }: GifRandomResponse) => {
    const gifContainer: any = document.getElementById("gif-container");
    gifContainer.innerHTML = `<img width="350" height="350" src="${data.images.original.url}" />`;
  })
  .catch((error) => console.log(error));

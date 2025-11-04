import type { GifRandomResponse } from "../data/giphy-response";

const API_KEY = "tAOBUgLd6NtsqlvHAJvvKebsx6fyc721";

const getRandomCatGifUrl = async (): Promise<string> => {
  const response = await fetch(
    `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=cat&rating=g`
  );
  const { data }: GifRandomResponse = await response.json();
  return data.images.original.url;
};

const setImageOnDOM = async (imgUrl: string) => {
  const gifContainer: any = document.getElementById("gif-cat-container");
  gifContainer.innerHTML = `<img width="350" height="350" src="${imgUrl}" />`;
};

/**
 * cuando tengo una argumento que solo va a ser pasado a una función directamente
 * puedo pasar solo la funcion, y el argumento sera pasado automáticamente como referencia
 * entonces pasamos de esto:
 * * getRandomCatGifUrl().then((gifUrl) => setImageOnDOM(gifUrl));
 * a esto:
 * * getRandomCatGifUrl().then(setImageOnDOM);
 * entonces la ventaja que le veo al menos en este caso es que:
 * 1- por un lado podemos tener una función asyncrona que 
 *    recibe, procesa, filtra y devuelve una data.
 * 2- por otro lado tenemos otra función que hace algo con esa data procesada
 */
getRandomCatGifUrl().then(setImageOnDOM);

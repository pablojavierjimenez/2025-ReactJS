import type { Hero } from "../data/heroes.data";

export const myPromise = new Promise<number>((resolve, reject) => {
  const second = new Date().getSeconds();
  // console.log("seconds: ", second);
  setTimeout(() => {
    //! Quiero mi dinero gato!
    second / 2 > 15 ? resolve(100) : reject("desapareció con la guita");
  }, 2000);
});

myPromise
  .then((myMoney) => {
    console.log("Me Devolvio: ", myMoney);
  })
  .catch((error) => console.warn(error))
  .finally(() => console.log("con o sin plata a seguir con la vida"));

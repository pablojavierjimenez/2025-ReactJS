/**
 * Para react es lo mismo crear un componente
 * en arrow function o en una function declaration
 * ? export const MyNewComponent = () => {}
 * ? export function MyNewComponent () {}
 * @returns
 */

import type { CSSProperties } from "react";

export const MyAwesomeApp = () => {
  /**
   * como hago para saber que "type" es el que debería aplicar
   * a la variable de estilos, coloco el mouse sobre la propiedad "style=" de tsx
   * para ver de que type/interface hereda
   * ? <p style={}>texto</p>
   */
  const myStyles: CSSProperties = {
    backgroundColor: "#fd96dd",
    padding: "8px",
    borderRadius: "16px",
  };

  const firstName = "Cornelio !!";
  const lastName = "Del Rancho";
  const favoritesGames = ["The Ring", "Smash", "1942"];
  const isActive = false;
  const address = {
    zipCode: "123ACG",
    city: "Campana",
    address: "Guido 546",
  };
  return (
    <>
      <h1>{firstName}</h1>
      <h3>{lastName}</h3>
      <p>{favoritesGames.join(`,`)}</p>
      <p style={myStyles}>{JSON.stringify(address)}</p>
      {isActive ? <span>Esta activo</span> : ""}
    </>
  );
};

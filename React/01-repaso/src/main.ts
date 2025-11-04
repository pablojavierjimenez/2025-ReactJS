import "./style.css";
import typescriptLogo from "./typescript.svg";
import viteLogo from "/vite.svg";
import { setupCounter } from "./counter.ts";
import "./bases/01-cont-let.ts";
import "./bases/02-template-string.ts";
import "./bases/03-object-literals.ts";
import "./bases/05-arrays.ts";
import "./bases/06-functions.ts";
import "./bases/07-obj-destructuring.ts";
import "./bases/09-import-export.ts";
import { getHeroByOwner } from "./bases/09-import-export.ts";
import { Owner } from "./data/heroes.data.ts";
import './bases/10-promises.ts'
import './bases/11-fetch-api.ts'
import './bases/12-async-await.ts'

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
  <div id="gif-cat-container">
    <h2>12 async await</h2>
    </div>
    <div id="gif-container">
    <h2>11 fetch api</h2>
    
  </div>
  <div>
    <a href="https://vite.dev" target="_blank">
      <img src="${viteLogo}" class="logo" alt="Vite logo" />
    </a>
    <a href="https://www.typescriptlang.org/" target="_blank">
      <img src="${typescriptLogo}" class="logo vanilla" alt="TypeScript logo" />
    </a>
    <h1>Vite + TypeScript</h1>
    <div class="card">
      <button id="counter" type="button"></button>
    </div>
    <p class="read-the-docs">
      Click on the Vite and TypeScript logos to learn more
    </p>
  </div>
`;

setupCounter(document.querySelector<HTMLButtonElement>("#counter")!);

console.log(getHeroByOwner(Owner.Marvel));

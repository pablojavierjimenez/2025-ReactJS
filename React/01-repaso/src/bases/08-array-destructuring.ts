const characterNames = ["goku", "vegeta", "trunks"];

const [, , trunks] = characterNames;

console.log({
  trunks,
});

const returnArrayFn = () => {
  /**
   * el agregar 'as const' hace que la funcion siempre devuelva
   * los items del array en el mismo orden,
   * en este caso primero el texto y luego los numeros
   */
  return ["abc", 123] as const;
};

const [letters, numbers] = returnArrayFn();

console.log(letters, numbers);

const useState = (textName: string) => {
  const name = textName;
  return {
    name,
    function(text: string) {
      console.log(text);
    },
  } as const;
};

const { name, function: setName } = useState("goku");
setName("jorge");
console.log(name);

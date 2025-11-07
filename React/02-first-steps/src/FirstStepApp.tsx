import { ItemCounter } from './shopping-cart/ItemCounter/ItemCounter';

interface ItemInCart {
  productName: string;
  quantity: number;
  maxPermittedQuantity?: number;
}

const itemInCart: ItemInCart[] = [
  {
    productName: 'Nintendo',
    quantity: 1,
    maxPermittedQuantity: 8,
  },
  {
    productName: 'Steam Deck',
    quantity: 1,
  },
  {
    productName: 'XBox',
    quantity: 1,
    maxPermittedQuantity: 6,
  },
];

export function FirstStepApp() {
  return (
    <>
      <h1>Carrito de compras</h1>
      {itemInCart.map(({ productName, quantity, maxPermittedQuantity }) => (
        <ItemCounter
          key={productName}
          productName={productName}
          quantity={quantity}
          maxPermittedQuantity={maxPermittedQuantity}
        />
      ))}
      <hr />
    </>
  );
}

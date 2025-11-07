// Imports de React
import { useState } from 'react';
// Imports de terceros
// Imports Propios
import { ItemCounterButton } from '../ItemCounterButton/ItemCounterButton';

// Imports de CSS
import './ItemCounter.css';
/**
 * en los css modules se requiere que si o si se le agregue el
 * [.module] al archivo el:
 * ItemCounter.module.css
 * lo que se gana con esto es que las clases de css dentro del archivo
 * sean expuestas como propiedades de un objeto
 */
import css from './ItemCounter.module.css';

interface Props {
  productName: string;
  quantity?: number;
  maxPermittedQuantity?: number;
}

export function ItemCounter({ productName, quantity = 1, maxPermittedQuantity = 5 }: Props) {
  const productId = `${ItemCounter.name}_${productName.split(' ').join('-')}`;
  const [count, setCount] = useState(quantity);
  const [color, setColor] = useState('none');

  const handleAdd = () => setCount(count + 1);
  const handleSubtract = () => setCount(count - 1);

  const handleClick = (increment: boolean) => {
    if (increment) {
      handleAdd();
    } else {
      handleSubtract();
    }
  };

  const hightLightProduct = () => {
    console.log(color);
    const newColor = color === 'yellow' ? '' : 'yellow';
    setColor(newColor);
  };

  return (
    <section id={productId} className={css.itemRow} style={{ backgroundColor: color }}>
      <h3 onClick={hightLightProduct} style={{ margin: '6px' }}>
        {productName}
      </h3>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          minWidth: '150px',
          maxHeight: '20px',
        }}
      >
        <ItemCounterButton
          count={count}
          handleClick={handleClick}
          isAddType={true}
          maxPermittedQuantity={maxPermittedQuantity}
        />
        <span style={{ margin: '0 16px' }}>{count}</span>
        <ItemCounterButton
          count={count}
          handleClick={handleClick}
          maxPermittedQuantity={maxPermittedQuantity}
        />
      </div>
    </section>
  );
}

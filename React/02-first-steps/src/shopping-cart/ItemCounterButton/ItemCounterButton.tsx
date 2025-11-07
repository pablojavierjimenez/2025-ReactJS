interface Props {
  count: number;
  handleClick: (isAdd: boolean) => void;
  isAddType?: boolean;
  maxPermittedQuantity?: number;
}

export function ItemCounterButton({
  count,
  handleClick,
  isAddType,
  maxPermittedQuantity = 5,
}: Props) {
  const styleColor = count >= maxPermittedQuantity ? 'black' : 'white';
  const styleBackgroundColor =
    count >= maxPermittedQuantity || count <= -1 ? 'grey' : isAddType ? 'green' : 'red';
  const changeCount = (add = false) => {
    handleClick(add);
  };

  return (
    <button
      className="itemCounter-button"
      style={{
        backgroundColor: styleBackgroundColor,
        color: styleColor,
      }}
      onClick={() => changeCount(isAddType)}
    >
      {isAddType ? '+1' : '-1'}
    </button>
  );
}

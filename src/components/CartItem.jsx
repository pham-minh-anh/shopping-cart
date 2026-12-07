import { useState } from "react";

function CustomImput({ quantity }) {
  const [value, setValue] = useState(quantity);
  return (
    <input
      type="number"
      value={value}
      onChange={(event) => setValue(event.target.value)}
    />
  );
}

export default function CartItem({
  title,
  price,
  quantity,
  removeHandler,
  id,
  image,
}) {
  return (
    <div>
      <img src={image} />
      <h3>{title}</h3>
      <p>{price}</p>
      <CustomImput quantity={quantity} />
      <button onClick={removeHandler} data-id={id}>
        Remove
      </button>
    </div>
  );
}

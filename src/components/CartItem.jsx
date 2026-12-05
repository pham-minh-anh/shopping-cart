export default function CartItem({
  title,
  price,
  quantity,
  removeHandler,
  id,
}) {
  return (
    <div>
      <h3>{title}</h3>
      <p>{price}</p>
      <p>{quantity}</p>
      <button onClick={removeHandler} data-id={id}>
        Remove
      </button>
    </div>
  );
}

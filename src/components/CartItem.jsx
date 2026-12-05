export default function CartItem({ title, price, quantity }) {
  return (
    <div>
      <h3>{title}</h3>
      <p>{price}</p>
      <p>{quantity}</p>
    </div>
  );
}

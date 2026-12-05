export default function ShoppingCard({
  title,
  price,
  description,
  category,
  image,
}) {
  function handleAddToCart() {}
  return (
    <div>
      <img src={image} />
      <h2>{title}</h2>
      <p>{price}</p>
      <p>{description}</p>
      <p>{category}</p>
      <form>
        <input type="number" />
        <button onClick={handleAddToCart}>Add to cart</button>
      </form>
    </div>
  );
}

import ShoppingCard from "../components/ShoppingCard";
import hero from "../assets/hero.png";
import { Link } from "react-router";

export default function Shop() {
  return (
    <>
      <h1>Shop your favorite chrismas items</h1>
      <Link to="/cart">Click here to go to cart</Link>
      <Link to="/">Click here to return to Home page</Link>
      <ShoppingCard
        title="Example title"
        price="1"
        description="a very good product"
        category="Food"
        image={hero}
      />
    </>
  );
}

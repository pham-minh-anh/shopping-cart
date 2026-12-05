import { Link, useOutletContext } from "react-router";
import CartItem from "../components/CartItem";

export default function Cart() {
  const { cart, setCart } = useOutletContext();
  return (
    <>
      <h1>This is the shopping cart</h1>
      <Link to="/shop">Click here to continue shopping</Link>
      <Link to="/">Click here to return to Home page</Link>
      <CartItem title="haha" price="10" quantity="10" />
    </>
  );
}

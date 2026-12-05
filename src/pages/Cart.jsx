import { Link } from "react-router";

export default function Cart() {
  return (
    <>
      <h1>This is the shopping cart</h1>
      <Link to="/shop">Click here to continue shopping</Link>
      <Link to="/">Click here to return to Home page</Link>
    </>
  );
}

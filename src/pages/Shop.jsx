import ShoppingCard from "../components/ShoppingCard";
import hero from "../assets/hero.png";
import { Link, useOutletContext } from "react-router";
import { useState } from "react";

export default function Shop() {
  const { cart, setCart } = useOutletContext();
  const [items, setItems] = useState([
    {
      id: 0,
      title: "string",
      price: 0.1,
      description: "string",
      category: "string",
      image: "http://example.com",
    },
    {
      id: 2,
      title: "Item 1",
      price: 10,
      description: "string",
      category: "string",
      image: "http://example.com",
    },
  ]);
  return (
    <>
      <h1>Shop your favorite chrismas items</h1>
      <Link to="/cart">Click here to go to cart</Link>
      <Link to="/">Click here to return to Home page</Link>
      {items.map((item) => {
        return (
          <ShoppingCard
            title={item.title}
            price={item.price}
            description={item.description}
            category={item.category}
            image={item.image}
          />
        );
      })}
    </>
  );
}

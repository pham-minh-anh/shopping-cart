import { useState } from "react";
import { Outlet, createContext } from "react-router";

export default function App() {
  const [cart, setCart] = useState([
    {
      id: -1,
      title: "Example cart item",
      price: 0.5,
      description: "string",
      category: "string",
      image: "http://example.com",
      quantity: 1,
    },
  ]);
  return (
    <>
      <Outlet context={{ cart, setCart }} />
    </>
  );
}

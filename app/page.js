"use client";
import Image from "next/image";
import styles from "./page.module.css";
import { useEffect, useState } from "react";
import ServerComponent from "./ServeComp";
import ThemeButton from "@/components/ui/button";
import Cart from "@/components/Order/Cart";
import Payment from "@/components/Order/Payment";
import { FoodProvider } from "@/context/foods";

// React Routing - react-router-dom -> 3rd party library
// Next Routing -> App Routing / Folder based Routing  -> inbuild tool

export default function Home() {
  const [first, setfirst] = useState("hello");
  const [title, settitle] = useState("Error Boundary");

  useEffect(() => {}, []);

  return (

      <div id="Home">
        Hello, {title}
        <div className="">
          <Cart></Cart>
          <Payment></Payment>
        </div>
        <ThemeButton>Click Me!</ThemeButton>
      </div>
  );
}

// component
// Its a reuseable pieces of code / UI

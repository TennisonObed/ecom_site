"use client";

import React, { useState } from "react";
import Crab from "./crab/page";
import { FoodProvider } from "@/context/foods";
import Prawn from "./prawn/page";

export default function SeaFoods() {
  // const [state, setState] = useState([...seaFoods]);
  // API  call - Logic for requesting data from Database

  return (
    <FoodProvider>
      <div>
        <h2>Sea Foods Main Page</h2>
        <div>
          {/* <Crab></Crab> */}
          <Prawn></Prawn>
        </div>
      </div>
    </FoodProvider>
  );
}

// const seaFoods = [
//     {
//         title:"fish",
//         price:"200",
//         currency:"inr",
//         weight:"500g"
//     },
//       {
//         title:"crab",
//         price:"200",
//         currency:"inr",
//         weight:"500g"
//     },
//       {
//         title:"prawn",
//         price:"200",
//         currency:"inr",
//         weight:"500g"
//     }
// ]

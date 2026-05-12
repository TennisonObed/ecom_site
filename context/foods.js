"use client";

import React, { useState, createContext, useContext } from "react";

const seaFoods = [
  {
    title: "fish",
    price: "200",
    currency: "inr",
    weight: "500g",
  },
  {
    title: "crab",
    price: "200",
    currency: "inr",
    weight: "500g",
  },
  {
    title: "prawn",
    price: "200",
    currency: "inr",
    weight: "500g",
  },
];

export const FoodsContext = createContext(null);
export const useFoods = () => useContext(FoodsContext);

export const FoodProvider = ({ children }) => {
  return <FoodsContext.Provider value={seaFoods}>{children}</FoodsContext.Provider>;
};

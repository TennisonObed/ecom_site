"use client"

import React from 'react'
import  {useFoods} from "@/context/foods"

export default function Prawn() {
    const foods = useFoods();


    console.log("Foods---", foods);
    
  return (
    <div>{foods[2].title}</div>
  )
}

import React from 'react'
import { useFoods } from '@/context/foods'

export default function Crab() {

     const foods = useFoods();
     console.log("foods",foods);
     
  return (
    <div>
        {foods[1].title}
    </div>
  )
}

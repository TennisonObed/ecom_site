"use client"
import React from 'react'
import { useFoods } from '@/context/foods'
import {} from "@/hooks/useAuthUser"

export default function Crab() {

     const foods = useFoods();
     console.log("foods",foods);

    // validate/ authenticate user 
  // logic for authenticating user
     
  return (
    <div>
        {foods[1].title}
    </div>
  )
}

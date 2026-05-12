"use client"
import { increment } from "@/store/counterSlice";
import { useDispatch, useSelector } from "react-redux";

export default function Counter() {
  const counter = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();


  const handleIncrement = ()=>{
    dispatch(increment());
  }


  return (
    <div>
      <h3>Counter</h3>
      <div>{counter}</div>
      <button onClick={handleIncrement}> + </button>
    </div>
  );
}

"use client"

import { useTransition } from "react";
import { createUser } from "./ServerAction";

export default function ServerComponent() {
  const [isPending, startTransition] = useTransition();

  function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(() => createUser(formData));
  }

  

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Enter name" />
      <button type="submit" disabled={isPending}>
        {isPending ? "Saving..." : "Create User"}
      </button>
    </form>
  );
}

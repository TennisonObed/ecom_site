"use client"

import React, { useEffect, useState, useCallback } from "react";

export default function useUsers() {
  const [user, setUser] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
   getUsers();
  }, []);

  const getUsers = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/user");
      const users = await res.json();
      setUser(users);
    } catch (err) {
      setError("Something Went Wrong");
    } finally {
      setLoading(false);
    }
  };



  return { user, loading, error };
}

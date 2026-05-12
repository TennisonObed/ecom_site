"use client"
import useUsers from '@/hooks/useUsers';
import React from 'react'

export default function Fish() {
  const {error, user, loading } = useUsers();
  // validate/ authenticate user 
  // logic for authenticating user
  

  return (
    <div>Fish</div>
  )
}

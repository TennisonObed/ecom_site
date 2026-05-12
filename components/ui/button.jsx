import React from 'react'



export default function ThemeButton({children}) {

  return (
    <button className='bg-blue-800 p-3 rounded-xl text-white m-2'>{children}</button>
  )
}

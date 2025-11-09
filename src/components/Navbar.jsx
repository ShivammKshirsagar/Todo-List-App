import React from 'react'

function Navbar() {
  return (
    <nav className='bg-pink-500 p-2 md:mb-3 w-screen'>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold mx-2">TodoList</h1>
      <ul className='flex text-xl font-normal gap-3 mx-2.5 '>
        <li className="cursor-pointer hover:font-bold">Home</li>
        <li  className="cursor-pointer hover:font-bold">Todo Tasks</li>
      </ul>
      </div>
    </nav>
  )
}

export default Navbar

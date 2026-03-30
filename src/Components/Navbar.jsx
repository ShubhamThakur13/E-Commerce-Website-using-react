import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='p-3 flex justify-between items-center bg-black text-white'>
      <div className="logo">
        <h1>HelloApp</h1>
      </div>
      
      <div className="middle flex gap-2 cursor-pointer">
        <NavLink to={'/'} className={({isActive}) => isActive ? 'text-red-600' : ''}>home</NavLink>
        <NavLink to={'/About'} className={({isActive}) => isActive ? 'text-red-600' : ''}>About</NavLink>
        <NavLink to={'/Contact'} className={({isActive}) => isActive ? 'text-red-600' : ''}>Contact</NavLink>
        <NavLink to={'/card'} className={({isActive})=> isActive? 'text-red-600' : ''}>Cards</NavLink>
      </div>

      <div>
        <button>Add Path</button>
      </div>
    </div>
  )
}

export default Navbar

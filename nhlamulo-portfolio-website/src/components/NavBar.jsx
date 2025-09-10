import React, { useState } from 'react'
import {NavLink} from 'react-router-dom'

const NavBar = () => {

  const [toggleState,setToggleState] = useState(false);

  const updateToggleState = () => {
    setToggleState(!toggleState)
  }

  const ActiveLink = ({isActive}) => isActive ? 'bg-blue-500 text-white p-2 rounded-lg shadow' :
                  "hover:text-gray-500 font-medium"

  return (
    <>
    <div className='bg-black p-5 text-gray-300'>
      {/* desktop navigation */}
      <div>
        <div className='flex justify-between items-center text-center'>
          <h1 className='pl-5'>
            <button className='text-blue-500 font-semibold text-[20px]' onClick={updateToggleState}>
              Nhlamulo Mokwena
            </button>
          </h1>
          <div className='hidden md:block'>
            <div className='jtext-gray-300 flex justify-between items-center space-x-10'>
              <NavLink to={'/'} className={ActiveLink}>
                Home
              </NavLink>
              <NavLink to={'/About'} className={ActiveLink}>About</NavLink>
              <NavLink to={'/Projects'} className={ActiveLink}>Projects</NavLink>
              <NavLink to={'/Contacts'} className={ActiveLink}>Contact</NavLink>
            </div>
          </div>
        </div>
      </div>
    </div>
          {/* mobile navigation */}
      <div>
        {
          toggleState ? 
          <div className='block md:hidden'>
            <div className='bg-gray-900 flex justify-center p-5'>
              <div className='block md:hidden'>
                <ul className='text-gray-300 flex flex-col space-y-8 w-full'>
                  <li>Home</li>
                  <li>About</li>
                  <li>Projects</li>
                  <li>Contact</li>
                </ul>
              </div>
            </div> 
          </div>
          : ''
        }
      </div>
    </>
  )
}

export default NavBar
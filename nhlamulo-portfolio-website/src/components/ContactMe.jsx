import React from 'react'
import { FaLinkedin,FaGithub } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { BiLogoGmail } from 'react-icons/bi'


const ContactMe = () => {
  return (
    <div id='contacts' className='bg-black p-5'>
      <div className='border h-90 p-5 flex flex-col justify-center items-center
      text-center'>
          <h1 className='text-blue-500 font-semibold text-3xl'>
            Let's Connect
          </h1>
          <p className='mt-10 text-white'>
            I'm always intrested in new opputurnities and collaboration. Lets 
            build something amazing together.
          </p>
          <div className='mt-7 text-white grid grid-cols-3 gap-5'>
            <Link to={'https://www.linkedin.com/in/nhlamulo-mokwena-947a0b321/'} className='hover:text-blue-500'>
              <FaLinkedin size={40}/>
            </Link>
            <Link to={'https://github.com/Nhlamulo-Mokwena'} className='hover:text-blue-500'>
              <FaGithub size={40}/>
            </Link>
            <a href="mailto:mokwenaphillimon9@gmail.com?subject=Inquiry&body=Hello," className='hover:text-blue-500'>
              <BiLogoGmail size={40}/>
            </a> 
          </div>
      </div>
    </div>
  )
}

export default ContactMe
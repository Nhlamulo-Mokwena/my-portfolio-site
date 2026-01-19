import React from 'react'
import { Link } from 'react-router-dom'

const Hero = () => {
  return (
    <div id='home' className='bg-black text-white'>
      <div className='p-10 h-110 flex flex-col items-start sm:h-90'>
        <h1 className='text-blue-500 font-bold text-5xl block mt-5 mb-9 line'>
          Full Stack Developer
        </h1>
        <p className='text-gray-400 text-[19px] font-medium sm:text-[22px]'>
          I craft beautiful, responsive web experience with modern
          technologies. Passionate about clean code, innovative solutions, and
          bringing ideas to life.
        </p>
        <Link
          to={'https://github.com/Nhlamulo-Mokwena'}
          className='bg-blue-500 p-4 text-white mt-9 rounded-lg hover:bg-blue-600'
        >
          View my work
        </Link>
      </div>
    </div>
  )
}

export default Hero
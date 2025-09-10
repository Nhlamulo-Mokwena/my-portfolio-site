import React from 'react'

const AboutMe = () => {
  return (
    <div className='bg-gray-900 text-white p-5'>
      <h1 className='text-center font-medium text-[18px] mb-7 mt-7'>
          About Me
        </h1>
      <div className='grid grid-cols-1 gap-7 md:grid-cols-2'>
        <div className='flex flex-col space-y-5 text-center'>
          <p>
            I'm a passionate full-stack developer with 4+ years of
            experience creating digital solutions that matter. I specialize in React,
            for UI and Spring Boot for the backend
          </p>
          <p>
            When i'm not coding, you will find me exploring new 
            technologies, so that i can be up to date we the current 
            top technolgies in the tech community and since technology is one
            of the rapidly growing feilds in terms of careers
          </p>
          <p>
            I believe in writing clean, maintainable code and creating 
            user experience that are both beautiful and functional.
          </p>
        </div>
        <div>
          <div className='border-4 border-blue-500 h-60'>

          </div>
        </div>
      </div>
    </div>
  )
}

export default AboutMe
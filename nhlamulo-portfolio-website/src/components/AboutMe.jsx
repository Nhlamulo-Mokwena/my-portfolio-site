import React from 'react'

const AboutMe = () => {
  return (
    <div className='bg-gray-900 text-white p-5'>
      <h1 className='text-center font-medium text-3xl text-blue-500 mb-7 mt-7'>
          About Me
        </h1>
      <div className='grid grid-cols-1 gap-7 md:grid-cols-1'>
        <div className='flex flex-col space-y-5 text-center'>
          <p>
            I'm a passionate full-stack developer with 4+ years of
            experience creating digital solutions that matter. I specialize in React,
            for UI and Spring Boot for the backend
          </p>
          <p>
            
            Recently completed Diploma in Computer Science at Tshwane University Of Technology,
            Through my academic journey i have gained a strong foundation in programming
            concepts like OOP,Polymorphism,Inheritance and i have worked with Java enterprise
            edition(JEE) and build web application and deployed them on an embedded application server
            which is glassfish, i have foundation knowledge in database management, i have worked with SQl and
            PL/SQL to write structered queries with logic to manipulate the data in DBMS.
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
          <div className='h-20 flex justify-center items-center mt-10'>
            <button className='border-2 border-blue-400 opacity-65 p-5 shadow rounded-2xl mb-2
            hover:bg-blue-500 hover:text-white hover:cursor-pointer'>
              Download Resume
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AboutMe
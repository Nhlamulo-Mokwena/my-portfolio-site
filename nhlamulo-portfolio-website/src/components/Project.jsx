import React from 'react'
import ProjectCard from './ProjectCard'

const Project = () => {
  return (
    <div className='bg-black p-5'>
      <h1 className='text-blue-500 text-center text-3xl font-semibold mt-7 mb-7'>
        Featured Projects
      </h1>
      <div className='grid gap-5 grid-cols-1 md:grid-cols-3'>
        <ProjectCard 
          name={'E-commerce Platform'}
          desc={'a full featured e-commerce with solution payment integration, inventory management' +
            ', and analytics dashboard'}
            techStack={['React','Node.js','MongoDB','Stripe']}
        />
      </div>
    </div>
  )
}

export default Project
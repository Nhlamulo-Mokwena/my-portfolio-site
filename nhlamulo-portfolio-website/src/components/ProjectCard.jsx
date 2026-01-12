import React from 'react'
import { Link } from 'react-router-dom'

const ProjectCard = ({name,desc,techStack}) => {
  return (
    <div className='bg-gray-800 p-5 text-white shadow rounded-2xl'>
      <h1 className='text-blue-500 font-medium text-2xl mb-4'>{name}</h1>
      <p className='text-gray-300'>{desc}</p>
      <div className='flex space-x-3 mt-6'>
      {techStack.map((t) => (
        <div className='border border-blue-400 opacity-65 p-1 rounded-2xl mb-5'>
          <span className='text-blue-500 font-semibold'>{t}</span>
        </div>
      ))}
      </div>
      <Link
        to={'/project/1'}
        className='text-blue-500 font-medium text-[17px] hover:text-blue-600'
      >
        View project
      </Link>
    </div>
  )
}

export default ProjectCard
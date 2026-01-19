import React from 'react'
import ProjectCard from './ProjectCard'
import { Link } from 'react-router-dom'

const Project = () => {
  return (
    <div id='projects' className='bg-black p-5'>
      <h1 className='text-blue-500 text-center text-3xl font-semibold mt-7 mb-7'>
        Featured Projects
      </h1>
      <div className='grid gap-5 grid-cols-1 md:grid-cols-3'>
        <ProjectCard 
          name={'MEB-HUB-PROJECT'}
          desc={'A comprehensive web application designed to help first-year students navigate campus life with features like bus schedules, campus event calendars, and interactive campus maps.'}
            techStack={['Python','Django','HTML','CSS','Javascript']}
            link={'https://github.com/Nhlamulo-Mokwena/MEB-HUB-PROJECT'}
        />
        <ProjectCard 
          name={'Bank System Application'}
          desc={'Desktop banking application built with Java Swing GUI, featuring account creation, login authentication, and persistent file-based data storage.'}
            techStack={['Java','Swing GUI','File I/O']}
            link={'https://github.com/Nhlamulo-Mokwena/Bank-System-Application'}
        />
        <ProjectCard 
          name={'Library Management System'}
          desc={'System enabling students to request books and administrators to process requests efficiently.'}
            techStack={['Java','JEE','GLASSFISH','HTML','CSS']}
            link={'https://github.com/Nhlamulo-Mokwena/Library-Management-System'}
        />
        <ProjectCard 
          name={'Fast Food Shop'}
          desc={'My first web development project - a responsive fast-food ordering website demonstrating HTML, CSS, and JavaScript fundamentals.'}
            techStack={['HTML','CSS','Javascript']}
            link={'https://github.com/Nhlamulo-Mokwena/Fast-Food-Shop'}
        />
        <ProjectCard 
          name={'Software-Dev-Course-Web-Application'}
          desc={'React web application that can uses json-server to support crud functionalities'}
            techStack={['React','JSX','TailwindCSS','JSON-SERVER']}
            link={'https://github.com/Nhlamulo-Mokwena/Software-Dev-Course-Web-Application'}
        />
        <ProjectCard 
          name={'Technology-Kids-Campus'}
          desc={'React and Spring-boot web application that can support all crud operations '}
            techStack={['React','JAVA','SPRING-BOOT','TailwindCSS']}
            link={'https://github.com/Nhlamulo-Mokwena/technology-kids-camp '}
        />
      </div>
      <div className='text-center text-white mt-15'>
        <Link
          to={'https://github.com/Nhlamulo-Mokwena'}
          className='bg-blue-500 rounded-lg shadow p-4 hover:cursor-pointer 
          hover:bg-blue-600'
        >
          View More Projects
        </Link>
      </div>
    </div>
  )
}

export default Project
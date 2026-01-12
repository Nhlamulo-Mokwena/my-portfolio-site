import React from 'react'
import Hero from '../components/Hero'
import AboutMe from '../components/AboutMe'
import Project from '../components/Project'
import ContactMe from '../components/ContactMe'

const HomePage = () => {
  return (
    <div>
      <Hero/>
      <AboutMe/>
      <Project/>
      <ContactMe/>
    </div>
  )
}

export default HomePage
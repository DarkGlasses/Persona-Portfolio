import React from 'react'
import Home from './pages/Home'
import AboutMe from './pages/AboutMe'
import Contact from './pages/Contact'
import Education from './pages/Education'
import Project from './pages/Project'
import Skills from './pages/Skills'
import WorkExp from './pages/WorkExp'
import Footer from './Components/Footer';
import Navbar from './Components/Navbar'


const App = () => {
  return (
    <>
      <div className=''>
        <Navbar/>
        <Home/>
        <AboutMe/>
        <Contact/>
        <Education/>
        <Project/>
        <Skills/>
        <WorkExp/>
        <Footer/>
      </div>
    </>
  )
}

export default App

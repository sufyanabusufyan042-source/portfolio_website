import React from 'react'
import {Routes, Route} from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './components/Home'
import About from './components/About'
import Education from './components/Education'
import Project from './components/Project'
import Sign from './components/Sign'
import Footer from './components/Footer'

const App = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-700">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/project" element={<Project />} />
          <Route path="/education" element={<Education />} />
          <Route path="/Sign" element={<Sign />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
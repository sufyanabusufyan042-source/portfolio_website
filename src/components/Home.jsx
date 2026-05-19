import React from 'react'
import About from './About'
import Project from './Project'
import Education from './Education'
import Sign from './Sign'

const Home = () => {
  return (
    <div className="min-h-screen w-full max-w-[1200px] mx-auto my-20 px-4 bg-slate-400">
      <h1 className="text-4xl font-bold text-center text-shadow-lg/40 hover:opacity-50">Welcome to My Portfolio</h1>
      <div className="flex flex-col md:flex-row h-full gap-4 mt-8">
        <div className="w-full md:w-1/2 shadow-lg/50 bg-white/10 rounded-lg p-6 text-gray-600 min-h-[320px] hover:opacity-75">
        <div className="text-2xl font-bold text-shadow-lg/50 mb-8">Name:</div>
        <div className="text-2xl text-center font-bold text-shadow-lg/50 mb-8 ">Abu Sufyan</div>
           <div className="text-2xl font-bold text-shadow-lg/50 mb-8">Departement:</div>
        <div className="text-2xl text-center font-bold text-shadow-lg/50 mb-16">Computer Science</div>
                 <div className="text-2xl font-bold text-shadow-lg/50 mb-8">Skill:</div>
        <div className="text-2xl text-center font-bold text-shadow-lg/50 mb-16">Frontend Web Developer</div>
                 <div className="text-2xl font-bold text-shadow-lg/50 mb-8">Batch:</div>
        <div className="text-2xl text-center font-bold text-shadow-lg/50 mb-16">2023-2027</div>
        <div className="text-5xl text-center font-bold text-shadow-lg/50">University of Mianwali</div>
        </div>
        <div className="w-full md:w-1/2 shadow-lg/50 bg-white/10 rounded-lg p-6 min-h-[320px]">
        <img src="src/assets/Abu Sufyan.jpeg" alt="Description" className=" object-cover rounded-lg hover:transform duration-300 ease-in-out hover:scale-105" />
        </div>
      </div>
      <About/>
      <Project/>
      <Education/>
      <Sign/>
    </div>
  )
}

export default Home
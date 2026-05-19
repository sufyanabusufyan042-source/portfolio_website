import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {

  const [first, setfirst] = useState(false);

  return (
    <div>

      {/* Desktop Navbar */}
      <div className="hidden md:flex fixed w-full items-center justify-between p-4 z-50 bg-gray-800 text-white">
        <p className="hover:text-stone-500 hover:font-bold">Student</p>

        <ul className="flex space-x-16">
          <li><Link to="/" className="hover:text-stone-500">Home</Link></li>
          <li><Link to="/about" className="hover:text-stone-500">About</Link></li>
          <li><Link to="/project" className="hover:text-stone-500">Project</Link></li>
          <li><Link to="/education" className="hover:text-stone-500">Education</Link></li>
        </ul>

        <Link to="/sign" className="hover:text-stone-500">
          Sign up
        </Link>
      </div>

      {/* Mobile Navbar */}
      <div className="h-16 md:hidden fixed w-full p-4 z-50 bg-gray-800 text-white">

        <span className="mt-8 ml-8 hover:text-stone-500 hover:font-bold">
          Student
        </span>

        <img
          onClick={() => setfirst(true)}
          src="src/assets/logo.jpeg"
          className="size-8 float-end"
          alt="Logo"
        />
      </div>

      {/* Mobile Menu */}
      {first && (
        <div className="fixed top-0 left-0 bg-white w-full h-full z-50">

          <img
            src="src/assets/cross.jpeg"
            onClick={() => setfirst(false)}
            alt="Close"
            className="size-8 m-4"
          />

          <ul className="grid grid-cols-1 gap-4 mt-10">

            <li
              onClick={() => setfirst(false)}
              className="text-center text-2xl"
            >
              <Link to="/">Home</Link>
            </li>

            <li
              onClick={() => setfirst(false)}
              className="text-center text-2xl"
            >
              <Link to="/about">About</Link>
            </li>

            <li
              onClick={() => setfirst(false)}
              className="text-center text-2xl"
            >
              <Link to="/project">Project</Link>
            </li>

            <li
              onClick={() => setfirst(false)}
              className="text-center text-2xl"
            >
              <Link to="/education">Education</Link>
            </li>

          </ul>
        </div>
      )}

    </div>
  )
}

export default Navbar;
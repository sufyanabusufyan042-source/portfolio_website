import React from 'react'

const Footer = () => (
  <footer className="w-full bg-gray-800 py-4 mt-auto m-4 hover:opacity-75">
    <div className="grid grid-cols-1 text-center md:flex md:grid-cols-4 gap-x-80 px-8 text-white ">
        <a href="#" className="underline my-3 hover:text-gray-500">Youtube</a>
        <a href="#" className="underline my-3 hover:text-gray-500">Tiktok</a>
        <a href="#" className="underline my-3 hover:text-gray-500">Github</a>
        <a href="#" className="underline my-3 hover:text-gray-500">LinkeIn</a>
    </div>
    <div className="max-w-6xl mx-auto px-4">
      <p className="text-center text-xl italic text-gray-600">
        Copyright <span className="text-2xl font-bold px-2">Abu Sufyan</span> @ 2026
      </p>
    </div>
  </footer>
)

export default Footer
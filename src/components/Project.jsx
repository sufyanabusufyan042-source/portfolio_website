import React from 'react'

const Project = () => {
  return (
    <div className="mt-16  bg-gray-400">
      <div className="text-4xl font-bold text-center text-shadow-lg/40 hover:opacity-50 text-gray-600">My Latest Project in Web Development</div>
      <div className="my-8 grid grid-cols-1 mx-8 md:grid-cols-3 gap-4   ">
        <div className="size-96 shadow-lg/90 gap-4 ">
        <div className="size-40 rounded-full bg-contain flex items-center justify-center mx-24">
        <img src="src/assets/p1.png" className="size-40  hover:transform duration-300 ease-in-out hover:scale-110 "></img>
        </div>
        <p className="text-center text-2xl font-bold m-4 hover:underline ">Project 1</p>
        <p className="text-2xl text-center">This is my first project in web development.</p>
        </div>
        <div className="size-96 shadow-lg/90 gap-4  ">
        <div className="size-40 rounded-full bg-contain flex items-center justify-center mx-auto">
        <img src="src/assets/p2.png" className="size-40  hover:transform duration-300 ease-in-out hover:scale-110 "></img>
        </div>
        <p className="text-center text-2xl font-bold m-4 hover:underline ">Project 2</p>
        <p className="text-2xl text-center">This is my second project in web development.</p>
        </div>
        <div className="size-96 shadow-lg/90 gap-4  ">
        <div className="size-40 rounded-full bg-contain flex items-center justify-center mx-auto">
        <img src="src/assets/p3.png" className="size-40  hover:transform duration-300 ease-in-out hover:scale-110 "></img>
        </div>
        <p className="text-center text-2xl font-bold m-4 hover:underline ">Project 3</p>
        <p className="text-2xl text-center">This is my third project in web development.</p>
        </div>
        <div className="size-96 shadow-lg/90 gap-4  ">
        <div className="size-40 rounded-full bg-contain flex items-center justify-center mx-auto">
        <img src="src/assets/p4.png" className="size-40  hover:transform duration-300 ease-in-out hover:scale-110 "></img>
        </div>
        <p className="text-center text-2xl font-bold m-4 hover:underline ">Project 4</p>
        <p className="text-2xl text-center">This is my fourth project in web development.</p>
        </div>
        <div className="size-96 shadow-lg/90 gap-4  ">
        <div className="size-40 rounded-full bg-contain flex items-center justify-center mx-auto">
        <img src="src/assets/p5.png" className="size-40  hover:transform duration-300 ease-in-out hover:scale-110 "></img>
        </div>
        <p className="text-center text-2xl font-bold m-4 hover:underline ">Project 5</p>
        <p className="text-2xl text-center">This is my fifth project in web development.</p>
        </div>
        <div className="size-96 shadow-lg/90 gap-4  ">
        <div className="size-40 rounded-full bg-contain flex items-center justify-center mx-auto">
        <img src="src/assets/p6.png" className="size-40  hover:transform duration-300 ease-in-out hover:scale-110 "></img>
        </div>
        <p className="text-center text-2xl font-bold m-4 hover:underline ">Project 6</p>
        <p className="text-2xl text-center">This is my sixth project in web development.</p>
        </div>
      
      </div>

    </div>
  )
}

export default Project
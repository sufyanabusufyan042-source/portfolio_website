import React from 'react'

const About = () => {
  return (
    <div>
      <div className="mt-16">
      <h1 className="text-4xl font-bold text-center text-shadow-lg/40 hover:opacity-50 text-gray-600">About</h1>
    </div>
      <div className="mt-8 text-xl text-shadow-lg/40 px-8 mx-24 py-4 my-4 rounded-lg shadow-lg/90">
        <p className="hover:italic hover:medium">Hi! I'm Abu Sufyan,Passionate about modern web technologies, I enjoy building responsive and visually clean websites. I have hands-on knowledge of HTML, CSS, JavaScript, Bootstrap, Tailwind CSS, and currently expanding into React.js. I love exploring and learning new technologies — for me, every new tool or framework is an exciting opportunity to grow and create better web experiences..</p>
      </div>
      <div className="mb-8">
        <div className="text-2xl text-center font-bold text-shadow-lg/50 mx-24 my-8 hover:opacity-50 hover:underline text-gray-600">Skills:</div>
        <ul className="list-disc list-inside grid grid-cols-2 gap-4">
          <li className="mx-6 hover:underline hover:font-bold">HTML
            <input type='Range' max="100" value="90" className="w-full mx-3"></input>
          </li>
          <li className="mx-6 hover:underline hover:font-bold">CSS
             <input type='Range' max="100" value="80" className="w-full mx-3"></input>
          </li>
          <li className="mx-6 hover:underline hover:font-bold">JavaScript
            <input type='Range' max="100" value="70" className="w-full mx-3"></input>
          </li>
          <li className="mx-6 hover:underline hover:font-bold">React
            <input type='Range' max="100" value="70" className="w-full mx-3"></input>
          </li>
          <li className="mx-6 hover:underline hover:font-bold">Tailwind CSS
            <input type='Range' max="100" value="80" className="w-full mx-3"></input>
          </li>
          <li className="mx-6 hover:underline hover:font-bold">Bootstrap
            <input type='Range' max="100" value="60" className="w-full mx-3"></input>
          </li>
        </ul>
      </div>
      <div> 
        <div>
        <div className="mx-20 font-bold text-2xl hover:opacity-50">Contact: </div>
        <ul className="list-disc list-inside grid grid-cols-1  md:grid-cols-2 gap-4 mb-8 mt-6">
          <li className="mx-6 hover:underline hover:font-bold me-8 text-xl">Email: abusufyan@example.com</li>
          <li className="mx-6 hover:underline hover:font-bold text-xl">Phone: +92 300 1234567</li>
        </ul>
        </div>
      </div>
    </div>
  )
}

export default About
import React from 'react'

const Sign = () => {
  return (
    <div>
    <div>
      <h1 className="text-4xl font-bold mt-16 text-center text-shadow-lg/40 hover:opacity-50 text-gray-600">Sign In Page</h1>
    </div>
    <div>
      <form className="max-w-md mx-auto mt-8 p-6 min-h-84 min-w-96 bg-white/10 rounded-lg shadow-lg/50">
      <label className="px-6 hover:font-bold">User first name:</label>
      <input type="text" placeholder="Enter your firstname" className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4" />
      <label className="px-6 hover:font-bold">User last name:</label>
      <input type="text" placeholder="Enter your lastname" className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4" />
      <label className="px-6 hover:font-bold">Email:</label>
      <input type="email" placeholder="Enter your email" className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" />
      <label className="px-6 hover:font-bold">Password:</label>
      <input type="password" placeholder="Enter your password" className="border border-gray-300 rounded-md py-2 my-4 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4" />
      <button type="submit" className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition duration-300">Sign In</button>
      </form>
    </div>
    </div>
  )
}

export default Sign
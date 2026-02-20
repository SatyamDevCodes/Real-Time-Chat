import React from 'react'
import Sidebar from './Sidebar';
import MessageContainer from './MessageContainer';

const HomePage = () => {
  return (
    <div className='flex sm:h-112.5 md:h-137.5 sm:w-160 md:w-3xl lg:w-5xl h-screen p-3 rounded-lg overflow-hidden bg-gray/40 bg-clip-padding backdrop-filter backdrop-blur-lg shadow-xl'>
      <Sidebar />
      <MessageContainer />
    </div>
  )
}

export default HomePage;

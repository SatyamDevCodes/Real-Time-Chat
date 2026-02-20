import React, { useEffect } from 'react'
import SendInput from './SendInput';
import Messages from './Messages';
import { useDispatch, useSelector } from 'react-redux';
import { setSelectedUser } from '../redux/userSlice.js';
import { IoCall } from "react-icons/io5";
import { IoVideocam } from "react-icons/io5";
import { HiDotsVertical } from "react-icons/hi";
import { Link } from 'react-router-dom';



const MessageContainer = () => {
  const { authUser, selectedUser, onlineUsers } = useSelector(store => store.user);
  const dispatch = useDispatch();
  const isOnline = onlineUsers?.includes(selectedUser?._id);

  useEffect(() => {
    return () => dispatch(setSelectedUser(null));
  }, []);

  //Video Call
  const handleVideoCall = () => {

    const roomId = [authUser?._id, selectedUser?._id].sort().join("-");
    window.open(`/video/${roomId}`, "_blank");

    // send notification to other user via socket
    socket.emit("incoming-call", {
        from: authUser?.fullName,
        roomId: roomId,
        to: selectedUser?._id
    });
};


  return (
    <>
      {
        selectedUser !== null ? (
          <div className='md:min-w-137.5 sm:w-160 lg:w-5xl flex flex-col'>
            <div className='flex gap-2 items-center rounded-sm p-2 cursor-pointer bg-zinc-800 text-white px-4 py-2 mb-2 justify-between'>
              {/* left side user info  */}
              <div className='flex gap-3 items-center'>
                <div className={`avatar ${isOnline ? 'avatar-online' : ''}`}>
                <div className='w-12 rounded-full'>
                  <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${selectedUser?.username}`} alt="User Profile" />
                </div>
              </div>
              <div className='flex flex-col flex-1'>
                <div className='flex justify-between gap-2 '>
                  <p className='font-bold'>{selectedUser?.fullName}</p>
                </div>
              </div>
              </div>
           
            
            {/* right side action icons  */}
            <div className='flex items-center gap-4 text-gray-300'>
              <button onClick={handleVideoCall} className='hover:text-blue-500 transition-colors'><IoVideocam size={24} title='Video Call'/></button>
              <button className='hover:text-green-500 transition-colors'><IoCall size={22} title='Audio Call'/></button>
              <div className='dropdown dropdown-end'>
                <button tabIndex={0} className='hover:text-white transition-colors'><HiDotsVertical size={20}/></button>
                {/* 3-dot menu option  */}
                <ul tabIndex={0} className='dropdown-content z-1 menu p-2 shadow bg-zinc-900 rounded-box w-40 mt-2 text-sm'>
                  <li className='hover:bg-zinc-700 rounded-md'><Link>View Profile</Link></li>
                  <li className='hover:bg-zinc-700 rounded-md'><Link>Mute Chat</Link></li>
                  <li className='hover:bg-red-900/20 text-red-500 rounded-md'><Link>Block User</Link></li>
                </ul>
              </div>
            </div>
             </div>
            <Messages />
            <SendInput />
          </div>
        ) : (
          <div className='md:min-w-137.5 flex flex-col justify-center items-center '>
            <h1 className='text-2xl text-white font-bold'>Hi, {authUser?.fullName}</h1>
            <h1 className='text-2xl text-white'>Let's Start Chat</h1>
          </div>
        )
      }
    </>

  )
}

export default MessageContainer;

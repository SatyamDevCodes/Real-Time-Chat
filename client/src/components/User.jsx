import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { setSelectedUser } from '../redux/userSlice';


const User = ({ user }) => {
  const dispatch = useDispatch();
  const { selectedUser, onlineUsers } = useSelector(store => store.user);
  const isOnline = onlineUsers?.includes(user?._id);

  const selectedUserHandler = (user) => {
    dispatch(setSelectedUser(user));
  }

  return (
    <>
      <div onClick={() => selectedUserHandler(user)} className={`${selectedUser?._id === user?._id ? 'bg-gray-500' : ''} flex gap-2 items-center text-white hover:bg-gray-500 transition-all duration-300 ease-in-out rounded-sm p-2 cursor-pointer`}>
        <div className={`avatar ${isOnline ? 'avatar-online' : ''}`}>
          <div className='w-12 rounded-full'>
            <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${user?.username}`} alt="User Profile" />
          </div>
        </div>
        <div className='flex flex-col flex-1'>
          <div className='flex justify-between gap-2'>
            <p>{user?.fullName}</p>
          </div>
        </div>
      </div >

      <div className='divider my-0 py-0'></div>
    </>
  )
}

export default User

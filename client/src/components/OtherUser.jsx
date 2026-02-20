import React from 'react'
import User from './User';
import useGetOthersUsers from '../hook/useGetOthersUsers';
import { useSelector } from 'react-redux';


const OtherUser = () => {

  // my custom hook
      useGetOthersUsers();
      const {otherUsers} = useSelector(store=>store.user);
      if(!otherUsers) return; //early return in react

  return (
    <div className='overflow-auto flex-1'>
      {
        otherUsers?.map((user)=>{
          return(
            <User key={user._id} user={user}/>
          )
        })
      }
          </div>
  )
}

export default OtherUser;

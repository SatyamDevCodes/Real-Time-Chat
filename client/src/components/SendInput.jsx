import React, { useState } from 'react'
import { IoSend } from "react-icons/io5";
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { setMessages } from '../redux/messageSlice';
import { FaPencil } from "react-icons/fa6";
import { Link } from 'react-router-dom';
import { FaFileImage } from "react-icons/fa";




const SendInput = () => {
  const [message, setMessage] = useState("");
  const [image, setImage] = useState("");
  const dispatch = useDispatch();
  const { selectedUser } = useSelector(store => store.user);
  const {messages}=useSelector(store=>store.message);

  const handleImageChange = (e)=>{
    e.preventDefault();
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend=()=>{
        setImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  }

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`http://localhost:5000/api/message/send/${selectedUser?._id}`, {message:message, imageUrl:image}, {
        headers:{
          'Content-Type':'application/json'
        },
        withCredentials:true
      });
      // dispatch(setMessages([...messages, res?.data?.newMessage]));
      const currentMessage = Array.isArray(messages)? messages:[];
      dispatch(setMessages([...currentMessage, res?.data?.newMessage]));
    } catch (error) {
      console.log(error);
    }
    setMessage("");
    setImage("");
  };


  return (
    <form onSubmit={onSubmitHandler} className='px-4 my-3'>
      {image && (
        <div className='relative w-20 h-20 mb-2'>
          <img src={image} alt="preview" className='w-full h-full object-cover rounded-md border border-blue-500' />
          <button 
          type='button'
          onClick={()=>setImage("")}
          className='absolute top-2 right-2 bg-red-500 rounded-full text-xs px-1'> X </button>
        </div>
      )}
      <div className='w-full relative items-center flex gap-2'>
        <input
         type="file" 
         id='file-input'
         onChange={handleImageChange}
         className='hidden'
         accept='image/*'
         />
         <label htmlFor="file-input" className='cursor-pointer text-gray-400 hover:text-white text-2xl'><FaFileImage/></label>

        <Link to={'/whiteboard'}><span><FaPencil/></span></Link>
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          type="text"
          placeholder='Send message...'
          className='border text-sm rounded-lg block w-full text-white bg-gray-500 input input-sm border-zinc-700'
        />
        <button type='submit' className='absolute flex items-center inset-y-0 end-2 '><IoSend /></button>
      </div>
    </form>
  )
}

export default SendInput

import React from 'react'
import Message from './Message.jsx'
import useGetMessages from '../hook/useGetMessages'
import { useSelector, useDispatch } from 'react-redux';
import { setMessages } from '../redux/messageSlice.js';
import useGetRealTimeMessage from '../hook/useGetRealTimeMessage.jsx';
import { useEffect } from 'react';

const Messages = () => {
  useGetMessages();
  useGetRealTimeMessage();
  const dispatch = useDispatch();

  const { messages } = useSelector(store => store.message);
  const { selectedUser } = useSelector(store => store.user);
  useEffect(() => {
    return () => {
      dispatch(setMessages([]));
    }
  }, [selectedUser?._id]);

  if (!messages) return <div className='flex-1'>Loading...</div>;

  return (
    <div className='px-4 flex-1 overflow-auto'>

      {
        messages && messages?.map((message) => {
          return (
            <Message key={message._id || Math.random()} message={message} />
          )
        })
      }

    </div>
  )
}

export default Messages

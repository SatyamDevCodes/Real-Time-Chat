import React, { useEffect, useRef } from 'react'
import { useSelector } from 'react-redux';

const Message = ({ message }) => {
    const scrollNow = useRef();
    const { authUser, selectedUser } = useSelector(store => store.user);


    useEffect(() => {
        scrollNow.current?.scrollIntoView({ behavior: "smooth" });
    }, [message]);

    return (
        <div ref={scrollNow} className={`chat ${authUser?._id === message?.senderId ? 'chat-end' : 'chat-start'}`}>
            <div className="chat-image avatar">
                <div className="w-10 rounded-full">
                    <img
                        alt="Tailwind CSS chat bubble component"
                        src={message?.senderId === authUser?._id ? `https://api.dicebear.com/7.x/initials/svg?seed=${authUser?.username}` : `https://api.dicebear.com/7.x/initials/svg?seed=${selectedUser?.username}`}
                    />
                </div>
            </div>
            <div className="chat-header">
                {message.senderId === authUser?._id ? "You" : selectedUser?.fullName}
                <time className="text-xs opacity-50">12:45</time>
            </div>
            <div className={`chat-bubble ${authUser?._id === message?.senderId ? 'bg-blue-600 text-white' : 'bg-gray-200 text-black'}`}>
                {message.image ? (
                    <img src={message.imageUrl} alt="attachment" className='max-w-50 rounded' />
                ) : (
                    <p>{message?.message}</p>
                )}
            </div>

        </div>
    )
}

export default Message

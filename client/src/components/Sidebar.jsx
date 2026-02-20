import React from 'react'
import { FaSearch } from "react-icons/fa";
import OtherUser from './OtherUser';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom'
import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setAuthUser, setOtherUsers } from '../redux/userSlice';


const Sidebar = () => {
    const [search, setSearch] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { otherUsers } = useSelector(store => store.user);

    const logoutHandler = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/user/logout');
            navigate('/login');
            toast.success(res.data.message);
            dispatch(setAuthUser(null));
        } catch (error) {
            console.log(error);

        }
    };

    //search function
    const searchSubmitHandler = (e) => {
        e.preventDefault();
        const conversationUser = otherUsers?.find((user) => user.fullName.toLowerCase().includes(search.toLowerCase()));
        if (conversationUser) {
            dispatch(setOtherUsers([conversationUser]));
        } else {
            toast.error("User not found!")
        }
    }


    return (
        <div className='border-r border-slate-500 flex flex-col pe-2'>
            <form onSubmit={searchSubmitHandler} action="" className='flex items-center gap-1'>
                <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className='input input-bordered rounded-md'
                    type="text"
                    placeholder='Search...'
                />
                <button type='submit' className='btn btn-circle bg-zinc-500 text-white me-2'>
                    <FaSearch />
                </button>
            </form>

            <div className="divider pe-2"></div>
            <OtherUser />

            <div className='mt-2'>
                <button onClick={logoutHandler} className='btn btn-sm'>LogOut</button>
            </div>
        </div>
    )
}

export default Sidebar;

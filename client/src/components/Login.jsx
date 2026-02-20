import React from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import toast from 'react-hot-toast';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { setAuthUser } from '../redux/userSlice';


const Login = () => {


  const [user, setUser] = useState({
    username: "",
    password: "",
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/user/login', user, {
        headers: {
          'Content-Type': 'application/json'
        },
        withCredentials: true
      });
      navigate('/');
      dispatch(setAuthUser(res.data));

    } catch (error) {
      toast.error(error.response.data.message);
      console.log(error);
    }

    setUser({
      username: "",
      password: "",
    })
  };


  return (
    <div className='min-w-96 mx-auto'>
      <div className='w-full p-6 rounded-lg bg-gray/30 bg-clip-padding backdrop-filter backdrop-blur-sm border'>
        <h1 className='text-3xl font-bold text-center text-gray-300'>Login</h1>
        <form onSubmit={onSubmitHandler}>

          <div>
            <label className='label p-2'>
              <span className='text-base label-text'>Username</span>
            </label>
            <input
              value={user.username}
              onChange={(e) => setUser({ ...user, username: e.target.value })}
              className='w-full input input-bordered h-10 bg-gray-300 text-black placeholder-current'
              type="text"
              placeholder='Username' />
          </div>

          <div>
            <label className='label p-2'>
              <span className='text-base label-text'>Password</span>
            </label>
            <input
              value={user.password}
              onChange={(e) => setUser({ ...user, password: e.target.value })}
              className='w-full input input-bordered h-10 bg-gray-300 text-black placeholder-current'
              type="password"
              placeholder='Password' />
          </div>


          <div className='text-sm mt-3'>
            <input type="checkbox" defaultChecked className="checkbox h-5 w-5 me-2" />Remember me
            <Link to={"/register"} className='text-sm float-right'>Don't have an account?</Link>
          </div>

          <div>
            <button type='submit' className='btn btn-block btn-sm h-10 bg-gray-300 text-black mt-3 border-current'>Login</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Login

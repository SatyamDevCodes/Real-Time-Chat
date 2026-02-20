import React from 'react'
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

const SignUp = () => {


  const [user, setUser] = useState({
    fullName: "",
    username: "",
    password: "",
    confirmPassword: "",
    gender: "",
  });

  const navigate = useNavigate();

  const handleCheckBox = (gender) => {
    setUser({ ...user, gender })
  }

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/user/register', user, {
        headers: {
          'Content-Type': 'application/json'
        },
        withCredentials: true
      });

      if (res.data.success) {
        navigate('/login')
        toast.success(res.data.message);
      }

    } catch (error) {
      toast.error(error.response.data.message);
      console.log(error);
    };

    setUser({
      fullName: "",
      username: "",
      password: "",
      confirmPassword: "",
      gender: "",
    })
  };


  return (
    <div className='min-w-96 mx-auto'>
      <div className='w-full p-6 rounded-lg bg-gray/30 bg-clip-padding backdrop-filter backdrop-blur-sm border'>
        <h1 className='text-3xl font-bold text-center text-gray-300'>Sign Up</h1>
        <form onSubmit={onSubmitHandler}>
          <div>
            <label className='label p-2'>
              <span className='text-base label-text'>Full Name</span>
            </label>
            <input
              value={user.fullName}
              onChange={(e) => setUser({ ...user, fullName: e.target.value })}
              className='w-full input input-bordered h-10 bg-gray-300 text-black placeholder-current'
              type="text"
              placeholder='Enter your full name' />
          </div>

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

          <div>
            <label className='label p-2'>
              <span className='text-base label-text'>Confirm Password</span>
            </label>
            <input
              value={user.confirmPassword}
              onChange={(e) => setUser({ ...user, confirmPassword: e.target.value })}
              className='w-full input input-bordered h-10 bg-gray-300 text-black placeholder-current'
              type="password"
              placeholder='Confirm Password' />
          </div>

          <div className='flex items-center my-4'>
            <div className='flex items-center'>
              <p>Male</p>
              <input
                checked={user.gender === "male"}
                onChange={() => handleCheckBox("male")}
                type="checkbox"
                className="checkbox mx-2" />
            </div>
            <div className='flex items-center ms-5'>
              <p>Female</p>
              <input
                checked={user.gender === "female"}
                onChange={() => handleCheckBox("female")}
                type="checkbox"
                className="checkbox mx-2" />
            </div>
            <div className='flex items-center ms-5'>
              <p>Other</p>
              <input
                checked={user.gender === "other"}
                onChange={() => handleCheckBox("other")}
                type="checkbox"
                className="checkbox mx-2" />
            </div>
          </div>

          <div className='text-sm'>
            <input type="checkbox" defaultChecked className="checkbox h-5 w-5 me-2" />Remember me
            <Link to={"/login"} className='text-sm float-right'>
              Already have an account?
            </Link>
          </div>

          <div>
            <button type='submit' className='btn btn-block btn-sm bg-gray-300 text-black mt-2 border-current'>Singup</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default SignUp;

import React, { useEffect } from 'react';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { setOtherUsers } from '../redux/userSlice';

const useGetOthersUsers = () => {

    const dispatch = useDispatch();

    useEffect(() => {
        const fetchOtherUsers = async () => {
            try {
                axios.defaults.withCredentials = true;
                const res = await axios.get('http://localhost:5000/api/user/');
                console.log(res);

                //store
                dispatch(setOtherUsers(res.data));

            } catch (error) {
                console.log(error);
            }
        }
        fetchOtherUsers();
    }, []);
}

export default useGetOthersUsers

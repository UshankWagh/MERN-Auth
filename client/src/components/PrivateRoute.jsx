import axios from 'axios';
import React from 'react'
import { useState } from 'react';
import { useEffect } from 'react';
import { Link, Outlet, useLocation, useNavigate, useParams } from 'react-router-dom' // Outlet --> Renders the matching child route of a parent route or nothing if no child route matches.
import { setAuth } from '../slices/auth/authSlice';
import { useDispatch } from 'react-redux';

const PrivateRoute = ({ role }) => {

    const [isAuth, setIsAuth] = useState(false);
    const [timer, setTimer] = useState(5);
    const [message, setMessage] = useState("Default Auth message");

    const navigate = useNavigate();
    const location = useLocation();

    const dispatch = useDispatch();


    useEffect(() => {

        let timerInterval;

        const func = async () => {

            let res;

            if (!role) {
                res = await axios.get(
                    `${import.meta.env.VITE_SERVER_URL}/auth/${role}/is-authentic`,
                    { withCredentials: true }
                );
                if (!res.data.success) {
                    dispatch(setAuth({
                        userId: null,
                        username: null,
                        role: 0,
                    }));
                }
            } else {
                res = await axios.get(
                    `${import.meta.env.VITE_SERVER_URL}/auth/${role}/is-authorized`,
                    { withCredentials: true }
                );
                // State management 

                // not authentic   role 2 (state stored)
                // gives false 
                // clear the state

                // or not authorized   for role 1 (sent)  --  that means authentic   for role 2 (state stored)
                // shop owmer page
                // gives false
                // keep the state

                // if Not Authentic then and then only --> clear the state
                if (!res.data.success && res.data.authStatus == import.meta.env.VITE_STATUS_NOT_AUTHENTIC) {
                    dispatch(setAuth({
                        userId: null,
                        username: null,
                        role: 0,
                    }));
                }
            }

            setIsAuth(res.data.success);
            setMessage(res.data.message);

            // RESET timer when route changes
            setTimer(5); // initial value

            if (!res.data.success) {
                timerInterval = setInterval(() => {
                    setTimer(p => p - 1);
                }, 1000);
            }
        }

        func()

        // ✅ cleanup on route change / unmount
        return () => {
            if (timerInterval) clearInterval(timerInterval);
        };

    }, [role, location.pathname]);

    useEffect(() => {
        if (timer == 0) navigate("/signin");
    }, [timer])

    console.log("Private Route");

    return (
        <div>
            {
                isAuth ? <Outlet />
                    : <div className='text-center'>
                        <p className='text-2xl font-bold'>{message}</p>
                        <p className='text-xl mb-4'>Take me to <Link to={"/signin"} className='text-blue-600'>Sign In?</Link></p>
                        <p className='text-xl'>Redirecting in <span className='font-bold'>{timer}</span></p>
                    </div>
            }
        </div>
    )
}

export default PrivateRoute

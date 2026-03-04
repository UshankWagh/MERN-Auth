import React from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../slices/auth/authSlice';
import axios from 'axios';

const Navbar = ({ children }) => {

    const auth = useSelector(state => state.auth);
    const dispatch = useDispatch();

    const id = "userid";

    const logoutHandler = async () => {

        const res = await axios.post(`${import.meta.env.VITE_SERVER_URL}/auth/logout`, {}, { withCredentials: true });

        if (!res.data.success) return alert(res.data.message);

        alert(res.data.message);

        dispatch(logout());
    }

    return (
        <div className="drawer lg:drawer-open">


            <input id="my-drawer-3" type="checkbox" className="drawer-toggle" />
            <div className="drawer-content flex flex-col items-center justify-center">
                {/* Page content here */}
                {children}
                <label htmlFor="my-drawer-3" className="btn drawer-button lg:hidden">
                    Open drawer
                </label>
            </div>
            <div className="drawer-side">
                <label htmlFor="my-drawer-3" aria-label="close sidebar" className="drawer-overlay"></label>
                <ul className="menu bg-base-200 min-h-full w-60 p-4">
                    {/* Sidebar content here */}
                    <li className='text-2xl font-bold mb-4 text-center'><Link to={"/"}>Auth App</Link></li>
                    <div className="stats shadow">
                        <div className="stat">
                            <div className="text-xl">{auth.role == 1 ? "Shop Owner" : auth.role == 2 ? "Customer" : "No User"}</div>
                            <div className="stat-value">{auth.username}</div>
                            {/* <div className="stat-desc">21% more than last month</div> */}
                        </div>
                    </div>

                    <li><Link to={"/signin"}>Sign In</Link></li>
                    <li><Link to={"/signup"}>Sign Up</Link></li>

                    <li className='font-bold mt-4 text-center'><Link to={"/"}>Authorized Pages</Link></li>
                    <li><Link to={`/shop-owner/profile/${id}`}>Shop-owner Profile</Link></li>
                    <li><Link to={`/customer/profile/${id}`}>Customer Profile</Link></li>

                    <li className='font-bold mt-4 text-center'><Link to={"/"}>Authentic Pages</Link></li>
                    <li><Link to={"/is-authentic"}>For Authentication</Link></li>

                    <li className='font-bold mt-4 text-center'><Link to={"/"}>Public</Link></li>
                    <li><Link to={"/all-users"}>All Users</Link></li>

                    <li className='font-bold mt-4'><button onClick={logoutHandler}>Logout &nbsp;{"[->"}</button></li>
                    {/* 
                    remove cookies
                    clear state
                     */}
                </ul>
            </div>
        </div>
    )
}

export default Navbar

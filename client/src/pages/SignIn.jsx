import React, { useState } from 'react'
import axios from "axios";
import { sessionTimeInSeconds } from "../utils/data.js";
import { setAuth } from '../slices/auth/authSlice.js';
import { useDispatch } from 'react-redux'

const SignUp = () => {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState(0);

    const dispatch = useDispatch();



    const handleSignin = async () => {

        if (role == 0) return alert("Please select valid Role");

        const res = await axios.post(`${import.meta.env.VITE_SERVER_URL}/auth/signin`, { username, password, role }, { withCredentials: true });

        if (!res.data.success) return alert(res.data.message);

        alert(`Token stored in cookie you are authentic for ${sessionTimeInSeconds / 60} mins`);
        console.log(res.data.user);

        const user = res.data.user;

        dispatch(setAuth({
            userId: user._id,
            username: user.username,
            role: user.role,
        }));

    }

    return (
        <fieldset className="m-auto mt-16 fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4 shadow-2xl">
            <p className="mb-2 text-xl font-bold">Sign In</p>

            <select className="select" onChange={(e) => setRole(parseInt(e.target.value))} value={role}>
                <option disabled={true} value={0}>Select Role</option>
                <option value={1}>Shop Owner</option>
                <option value={2}>Customer</option>
            </select>

            <label className="label">username</label>
            <input type="text" className="input" placeholder="username" onChange={(e) => setUsername(e.target.value)} value={username} required />

            <label className="label">Password</label>
            <input type="password" className="input" placeholder="Password" onChange={(e) => setPassword(e.target.value)} value={password} required />

            <button className="btn btn-accent mt-4" onClick={handleSignin}>Sign in</button>
        </fieldset>
    )
}

export default SignUp

import React, { useState } from 'react'
import axios from "axios";
import { sessionTimeInSeconds } from '../utils/data';

const SignUp = () => {

    const [userDets, setUserDets] = useState({
        name: "",
        shopName: "",
        address: "",
        username: "",
        password: "",
        role: 0
    });



    const updateDets = (fieldName, value) => {
        setUserDets((p) => ({ ...p, [fieldName]: value }));
    }

    const handleSignup = async () => {

        const confirmPassword = document.getElementById("c-password").value;

        if (userDets.password !== confirmPassword) return alert("Password and Confirm Password must match");


        const res = await axios.post(`${import.meta.env.VITE_SERVER_URL}/auth/signup`, userDets, { withCredentials: true });

        if (!res.data.success) return alert(res.data.message);

        alert(`Token stored in cookie you are authentic for ${sessionTimeInSeconds / 60} mins`)
        console.log(res.data.user);
    }

    console.log(userDets);


    return (
        <fieldset className="m-auto mt-16 fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4 shadow-2xl">
            <p className="mb-2 text-xl font-bold">Sign Up</p>

            <select className="select" onChange={(e) => updateDets("role", parseInt(e.target.value))} value={userDets.role}>
                <option disabled={true} value={0}>Select Role</option>
                <option value={1}>Shop Owner</option>
                <option value={2}>Customer</option>
            </select>

            <label className="label">Name</label>
            <input type="text" className="input" placeholder="Name" onChange={(e) => updateDets("name", e.target.value)} value={userDets.name} required />

            {
                userDets.role === 1 && <div>
                    <label className="label">ShopName</label>
                    <input type="text" className="input" placeholder="ShopName" onChange={(e) => updateDets("shopName", e.target.value)} value={userDets.shopName} required />
                </div>
            }

            <label className="label">address</label>
            <input type="textarea" className="input" placeholder="address" onChange={(e) => updateDets("address", e.target.value)} value={userDets.address} required />

            <label className="label">username</label>
            <input type="text" className="input" placeholder="username" onChange={(e) => updateDets("username", e.target.value)} value={userDets.username} required />

            <label className="label">Password</label>
            <input type="password" className="input" placeholder="Password" onChange={(e) => updateDets("password", e.target.value)} value={userDets.password} required />

            <label className="label">Confirm Password</label>
            <input type="password" id='c-password' className="input" placeholder="Re-enter Password" required />

            <button className="btn btn-accent mt-4" onClick={handleSignup}>Sign up</button>
        </fieldset>
    )
}

export default SignUp

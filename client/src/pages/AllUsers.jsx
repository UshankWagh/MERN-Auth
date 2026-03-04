import axios from 'axios';
import React from 'react'
import { useState } from 'react';
import { useEffect } from 'react';

const AllUsers = () => {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        fetchUsers();
    }, []);



    const fetchUsers = async () => {
        let res;

        res = await axios.get(`${import.meta.env.VITE_SERVER_URL}/auth/`, { withCredentials: true });

        if (!res.data.success) return alert(res.data.message);

        setUsers(res.data.users);
        console.log(res.data);
    }

    console.log(users);


    return <div>
        <p>
            {
                JSON.stringify(users)
            }
        </p>
    </div>
}

export default AllUsers;

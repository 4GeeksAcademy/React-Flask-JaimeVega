import React from "react";
import { useState, useEffect } from "react";
const backendUrl = import.meta.env.VITE_BACKEND_URL;

const Users = () => {
    const [userList, setUserList] = useState([])

    const getUserList = () => {
        fetch(`${backendUrl}/api/users`) 
            .then(response => response.json())
            .then(data => setUserList(data.users)) 
            .catch(error => console.log(error));
    };

    useEffect(() => {
        getUserList();
    } ,[])

    const deleteUserById = (userId) => {
        fetch(`${backendUrl}/api/user/${userId}`, {
            method: "DELETE"
        })
        .then(response => response.json())
        
        .catch(error => console.log(error));
    };

    const updateActiveUserById = (userId, isActive) => {
        fetch(`${backendUrl}/api/user/${userId}`, {
            method: "PUT",
            headers: { 'Content-Type': "application/json" },
            body: JSON.stringify({ is_active: !isActive })
        })
        .then(response => {
            if (response.ok) getUserList();
        })
        .catch(error => console.log(error));
    };

    useEffect(() => {
        getUserList();
    }, []);

        return (
            <div className="d-flex flex-column flex-md-row p-4 gap-4 py-md-5 align-items-center justify-content-center">
                <div className="list-group">
                    {userList.map((user) => ( 
                    <a key={user.id} href="#" className="list-group-item list-group-item-action d-flex gap-3 py-3">
                        <img src="https://github.com/twbs.png" width="32" height="32" className="rounded-circle flex-shrink-0" />
                        <div className="d-flex gap-2 w-100 justify-content-between">
                            <div>
                                <h6 className="mb-0">{user.email}</h6> 
                                <p className="mb-0 opacity-75">Ejemplo</p>
                            </div>
                            <small className="opacity-50 text-nowrap">id: {user.id}</small>
                            <small className="text-danger cursor-pointer" onClick={() => deleteUserById(user.id)}>
                                <i className="fa-solid fa-circle-minus"></i> Eliminar
                            </small> 
                            <small className="opacity-50 text-nowrap" onClick={() => updateActiveUserById(user.id, user.is_active)}>
                                    {user.is_active ? <i className="fa-solid fa-toggle-on text-success"></i> : <i className="fa-solid fa-toggle-off"></i>}
                                </small> 
                        </div>
                    </a>
                ))}
                </div>
            </div>
        );
    };

    export default Users;
import React from 'react';
import { useState } from 'react';
import { useNavigate } from "react-router-dom";
const backendUrl = import.meta.env.VITE_BACKEND_URL;

const Login = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState({
        email: "",
        password: "",
        rememberMe: false
    })
    const handleChange = (event) => {
        console.log(event);
        
        setUser({
            ...user,
            [event.target.name]: event.target.type == 'checkbox' ? event.target.checked : event.target.value
        })
        console.log(user, "USER");

    }
    const handleSubmit = (event) => {
        event.preventDefault();
        fetch(`${backendUrl}/api/user`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(user) 
        })
        .then(response => {
            if (response.statusCode = 200) navigate('/users')
                return response.json();
            
        })
        .then(data => console.log("Usuario creado:", data))
        .catch(error => console.error("Error:", error));
    };
    return (
        <main className="form-signin w-100 m-auto">
            <form onSubmit={handleSubmit}>
                <img
                    className="mb-4"
                    src="/docs/5.3/assets/brand/bootstrap-logo.svg"
                    alt=""
                    width="72"
                    height="57"
                />
                <h1 className="h3 mb-3 fw-normal">Please sign in</h1>

                <div className="form-floating">
                    <input
                        name="email"
                        type="email"
                        className="form-control"
                        id="floatingInput"
                        placeholder="name@example.com"
                        onChange={handleChange}
                        value={user.email}
                    />
                    <label htmlFor="floatingInput">Email address</label>
                </div>

                <div className="form-floating">
                    <input
                        name="password"
                        type="password"
                        className="form-control"
                        id="floatingPassword"
                        placeholder="Password"
                         onChange={handleChange}
                         value={user.password}
                    />
                    <label htmlFor="floatingPassword">Password</label>
                </div>

                <div className="form-check text-start my-3">
                    <input
                        name="rememberMe"
                        className="form-check-input"
                        type="checkbox"
                        /* value="remember-me" */
                        id="checkDefault"
                         onChange={handleChange}
                         checked={user.rememberMe}
                    />
                    <label className="form-check-label" htmlFor="checkDefault">
                        Remember me
                    </label>
                </div>

                <button className="btn btn-primary w-100 py-2" type="submit" >
                    Sign in
                </button>

                <p className="mt-5 mb-3 text-body-secondary">© 2017–2025</p>
            </form>
        </main>
    );
};

export default Login;
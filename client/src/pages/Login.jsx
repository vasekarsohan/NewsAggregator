import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import API from "../services/api";

function Login() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const response = await API.post(
                "/auth/login",
                formData
            );

            localStorage.setItem(
                "token",
                response.data.token
            );

            localStorage.setItem(
                "user",
                JSON.stringify(response.data.user)
            );

            alert("Login Successful");

            navigate("/home");

            window.location.reload();

        } catch (error) {

            console.log(error);

            alert("Invalid Credentials");

        }

    };

    return (

        <div className="container mt-5">

            <div className="row justify-content-center">

                <div className="col-md-5">

                    <div className="card shadow p-4">

                        <h2 className="text-center mb-4">
                            Login
                        </h2>

                        <form onSubmit={handleSubmit}>

                            <input
                                type="email"
                                name="email"
                                placeholder="Enter Email"
                                className="form-control mb-3"
                                onChange={handleChange}
                            />

                            <input
                                type="password"
                                name="password"
                                placeholder="Enter Password"
                                className="form-control mb-3"
                                onChange={handleChange}
                            />

                            <button className="btn btn-dark w-100">
                                Login
                            </button>

                        </form>

                        <p className="mt-3 text-center">

                            Don't have an account?

                            <Link
                                to="/register"
                                className="ms-2"
                            >
                                Register
                            </Link>

                        </p>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Login;
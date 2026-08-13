import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import API from "../services/api";

function Register() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        preferences: []
    });

    const categories = [
        "Technology",
        "Sports",
        "Business",
        "Health",
        "Entertainment"
    ];

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    const handleCheckbox = (category) => {

        let updatedPreferences = [...formData.preferences];

        if(updatedPreferences.includes(category)) {

            updatedPreferences =
                updatedPreferences.filter(
                    (item) => item !== category
                );

        } else {

            updatedPreferences.push(category);

        }

        setFormData({
            ...formData,
            preferences: updatedPreferences
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const payload = {
                ...formData,
                preferences:
                    formData.preferences.join(",")
            };

            await API.post(
                "/auth/register",
                payload
            );

            alert("Registration Successful");

            navigate("/login");

        } catch (error) {

            console.log(error);

            alert("Registration Failed");

        }

    };

    return (

        <div className="container mt-5">

            <div className="row justify-content-center">

                <div className="col-md-6">

                    <div className="card shadow p-4">

                        <h2 className="text-center mb-4">
                            Register
                        </h2>

                        <form onSubmit={handleSubmit}>

                            <input
                                type="text"
                                name="name"
                                placeholder="Enter Name"
                                className="form-control mb-3"
                                onChange={handleChange}
                            />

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

                            <h5 className="mb-3">
                                Select Preferences
                            </h5>

                            {
                                categories.map((category, index) => (

                                    <div
                                        className="form-check"
                                        key={index}
                                    >

                                        <input
                                            className="form-check-input"
                                            type="checkbox"
                                            onChange={() =>
                                                handleCheckbox(category)
                                            }
                                        />

                                        <label className="form-check-label">
                                            {category}
                                        </label>

                                    </div>

                                ))
                            }

                            <button className="btn btn-dark w-100 mt-4">
                                Register
                            </button>

                        </form>

                        <p className="mt-3 text-center">

                            Already have an account?

                            <Link
                                to="/login"
                                className="ms-2"
                            >
                                Login
                            </Link>

                        </p>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Register;
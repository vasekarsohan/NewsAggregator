import { Link } from "react-router-dom";

function Landing() {

    return (

        <div
            className="container-fluid bg-dark text-white min-vh-100"
        >

            <div className="container py-5">

                {/* HERO SECTION */}

                <div className="text-center py-5">

                    <h1
                        className="display-3 fw-bold mb-4"
                    >
                        AI News Aggregator
                    </h1>

                    <p
                        className="lead mb-5"
                        style={{
                            maxWidth: "800px",
                            margin: "auto"
                        }}
                    >

                        Stay updated with breaking news,
                        personalized recommendations,
                        category-based exploration,
                        bookmarks, and intelligent
                        watchlists powered by
                        user interests.

                    </p>

                    <div className="d-flex justify-content-center gap-3">

                        <Link
                            to="/login"
                            className="btn btn-warning btn-lg"
                        >
                            Login
                        </Link>

                        <Link
                            to="/register"
                            className="btn btn-outline-light btn-lg"
                        >
                            Sign Up
                        </Link>

                    </div>

                </div>

                {/* FEATURES */}

                <div className="row mt-5">

                    <div className="col-md-4 mb-4">

                        <div className="card bg-secondary text-white h-100 shadow">

                            <div className="card-body">

                                <h3>
                                    Personalized News
                                </h3>

                                <p>

                                    News recommendations
                                    based on your selected
                                    interests and preferences.

                                </p>

                            </div>

                        </div>

                    </div>

                    <div className="col-md-4 mb-4">

                        <div className="card bg-secondary text-white h-100 shadow">

                            <div className="card-body">

                                <h3>
                                    Explore Categories
                                </h3>

                                <p>

                                    Search and discover
                                    news across technology,
                                    sports, business,
                                    health and more.

                                </p>

                            </div>

                        </div>

                    </div>

                    <div className="col-md-4 mb-4">

                        <div className="card bg-secondary text-white h-100 shadow">

                            <div className="card-body">

                                <h3>
                                    Smart Watchlists
                                </h3>

                                <p>

                                    Track favorite topics,
                                    companies, sports,
                                    AI trends and more
                                    using custom watchlists.

                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Landing;
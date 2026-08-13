import {
    useEffect,
    useState,
    useRef
} from "react";

import {
    FiChevronLeft,
    FiChevronRight
} from "react-icons/fi";

import API from "../services/api";

import NewsCard from "../components/NewsCard";

import MainLayout from "../components/MainLayout";

function Home() {

    const [topNews, setTopNews] =
        useState([]);

    const [personalizedNews, setPersonalizedNews] =
        useState([]);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");

    const scrollRef = useRef();

    const user =
        JSON.parse(localStorage.getItem("user"));

    // FETCH BREAKING NEWS

    const fetchTopNews = async () => {

        try {

            setLoading(true);

            setError("");

            const response =
                await API.get("/news");

            // HANDLE API ERROR

            if (response.data.status === "error") {

                setError(
                    response.data.message ||
                    "Failed to fetch news"
                );

                return;

            }

            // SAFE FALLBACK

            setTopNews(
                response.data.articles || []
            );

        } catch (error) {

            console.log(
                "Top News Error:",
                error.response?.data || error.message
            );

            // RATE LIMIT MESSAGE

            if (error.response?.status === 429) {

                setError(
                    "News API rate limit exceeded. Please wait and try again."
                );

            } else {

                setError(
                    "Unable to load breaking news."
                );

            }

        } finally {

            setLoading(false);

        }

    };

    // FETCH PERSONALIZED NEWS

    const fetchPersonalizedNews = async () => {

        try {

            if (!user || !user.preferences)
                return;

            const firstPreference =
                user.preferences
                    .split(",")[0]
                    .trim()
                    .toLowerCase();

            const response =
                await API.get(
                    `/news/category/${firstPreference}`
                );

            // HANDLE API ERROR

            if (response.data.status === "error") {

                console.log(
                    "Personalized API Error:",
                    response.data.message
                );

                return;

            }

            setPersonalizedNews(
                response.data.articles || []
            );

        } catch (error) {

            console.log(
                "Personalized News Error:",
                error.response?.data || error.message
            );

        }

    };

    // SLIDER FUNCTIONS

    const scrollLeft = () => {

        scrollRef.current.scrollBy({

            left: -500,

            behavior: "smooth"

        });

    };

    const scrollRight = () => {

        scrollRef.current.scrollBy({

            left: 500,

            behavior: "smooth"

        });

    };

    // PAGE LOAD

    useEffect(() => {

        fetchTopNews();

        fetchPersonalizedNews();

    }, []);

    return (

        <MainLayout>

            {/* HERO SECTION */}

            <div className="hero-section">

                <div className="hero-overlay">

                    <h1 className="hero-title">
                        AI Powered News
                    </h1>

                    <p className="hero-subtitle">

                        Stay updated with the latest
                        breaking news from around
                        the world.

                    </p>

                </div>

            </div>

            {/* BREAKING NEWS */}

            <div className="section-header">

                <h2>
                    Breaking News
                </h2>

            </div>

            {
                loading ? (

                    <div className="text-center py-5">

                        <div
                            className="
                                spinner-border
                                text-light
                            "
                            role="status"
                        >
                            <span className="visually-hidden">
                                Loading...
                            </span>
                        </div>

                        <p className="mt-3 text-light">

                            Loading latest news...

                        </p>

                    </div>

                ) : error ? (

                    <div
                        className="
                            alert
                            alert-danger
                            text-center
                        "
                    >
                        {error}
                    </div>

                ) : (

                    <div className="news-slider-wrapper">

                        {/* LEFT BUTTON */}

                        <button
                            className="slider-btn left"
                            onClick={scrollLeft}
                        >

                            <FiChevronLeft size={26} />

                        </button>

                        {/* NEWS SLIDER */}

                        <div
                            className="news-slider"
                            ref={scrollRef}
                        >

                            {
                                topNews.length > 0 ? (

                                    topNews.map(
                                        (
                                            article,
                                            index
                                        ) => (

                                            <div
                                                key={index}
                                                className="
                                                    news-slider-item
                                                "
                                            >

                                                <NewsCard
                                                    article={article}
                                                    horizontal={true}
                                                    feed={topNews}
                                                />

                                            </div>

                                        )
                                    )

                                ) : (

                                    <p className="text-light">

                                        No news available.

                                    </p>

                                )
                            }

                        </div>

                        {/* RIGHT BUTTON */}

                        <button
                            className="slider-btn right"
                            onClick={scrollRight}
                        >

                            <FiChevronRight size={26} />

                        </button>

                    </div>

                )
            }

            {/* PERSONALIZED NEWS */}

            {
                user &&
                personalizedNews.length > 0 && (

                    <>

                        <div className="section-header mt-5">

                            <h2>
                                Personalized For You
                            </h2>

                        </div>

                        <div className="row g-4">

                            {
                                personalizedNews.map(
                                    (
                                        article,
                                        index
                                    ) => (

                                        <NewsCard
                                            key={index}
                                            article={article}
                                            feed={personalizedNews}
                                        />

                                    )
                                )
                            }

                        </div>

                    </>

                )
            }

        </MainLayout>

    );

}

export default Home;
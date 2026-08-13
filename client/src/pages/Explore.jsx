import {
    useEffect,
    useState,
    useRef
} from "react";

import API from "../services/api";

import MainLayout from "../components/MainLayout";

import NewsCard from "../components/NewsCard";

import {
    FiSearch,
    FiClock,
    FiX
} from "react-icons/fi";

function Explore() {

    const [query, setQuery] =
        useState("");

    const [appliedSearchQuery, setAppliedSearchQuery] =
        useState(null);

    const [articles, setArticles] =
        useState([]);

    const [category, setCategory] =
        useState("general");

    const [loading, setLoading] =
        useState(false);

    const [showRecent, setShowRecent] =
        useState(false);

    const [recentSearches, setRecentSearches] =
        useState([]);

    const searchRef = useRef();

    const user =
        JSON.parse(
            localStorage.getItem("user")
        );

    // CATEGORIES

    const categories = [

        "general",
        "technology",
        "sports",
        "business",
        "health",
        "entertainment"

    ];

    // =========================
    // CLOSE RECENT DROPDOWN
    // =========================

    useEffect(() => {

        const handleClickOutside = (e) => {

            if (

                searchRef.current &&

                !searchRef.current.contains(
                    e.target
                )

            ) {

                setShowRecent(false);

            }

        };

        document.addEventListener(
            "mousedown",
            handleClickOutside
        );

        return () => {

            document.removeEventListener(
                "mousedown",
                handleClickOutside
            );

        };

    }, []);

    // =========================
    // FETCH CATEGORY NEWS
    // =========================

    const fetchCategoryNews = async (
        selectedCategory
    ) => {

        try {

            setLoading(true);

            const endpoint =

                selectedCategory === "general"

                    ? "/news"

                    : `/news/category/${selectedCategory}`;

            const response =
                await API.get(endpoint);

            setArticles(
                response.data.articles || []
            );

        } catch (error) {

            console.log(
                error.response?.data ||
                error.message
            );

        } finally {

            setLoading(false);

        }

    };

    // =========================
    // FETCH RECENT SEARCHES
    // =========================

    const fetchRecentSearches =
        async () => {

        try {

            const response =
                await API.get(
                    `/search/${user.id}`
                );

            setRecentSearches(
                response.data || []
            );

        } catch (error) {

            console.log(
                error.response?.data ||
                error.message
            );

        }

    };

    // =========================
    // SEARCH NEWS
    // =========================

    const searchNews = async (
        customQuery = query
    ) => {

        if (!customQuery.trim())
            return;

        try {

            setLoading(true);

            // FETCH NEWS

            const response =
                await API.get(

                    `/news/search?q=${customQuery}`

                );

            setArticles(
                response.data.articles || []
            );

            setAppliedSearchQuery(customQuery);

            // SAVE HISTORY

            await API.post(

                "/search/add",

                {
                    user_id: user.id,
                    keyword: customQuery
                }

            );

            // REFRESH RECENTS

            fetchRecentSearches();

            // CLOSE DROPDOWN

            setShowRecent(false);

        } catch (error) {

            console.log(
                error.response?.data ||
                error.message
            );

        } finally {

            setLoading(false);

        }

    };

    // =========================
    // CLEAR SEARCH
    // =========================

    const handleClearSearch = () => {
        setQuery("");
        setAppliedSearchQuery(null);
        fetchCategoryNews(category);
    };

    // =========================
    // CLEAR RECENTS
    // =========================

    const clearRecentSearches =
        async () => {

        try {

            await API.delete(

                `/search/clear/${user.id}`

            );

            setRecentSearches([]);

            setShowRecent(false);

        } catch (error) {

            console.log(
                error.response?.data ||
                error.message
            );

        }

    };

    // =========================
    // LOAD DEFAULT NEWS
    // =========================

    useEffect(() => {

        fetchCategoryNews(category);

    }, [category]);

    // =========================
    // LOAD RECENTS
    // =========================

    useEffect(() => {

        if (user) {

            fetchRecentSearches();

        }

    }, []);

    return (

        <MainLayout>

            {/* TOPBAR */}

            <div className="explore-topbar">

                {/* LEFT */}

                <div>

                    <h1 className="page-title">

                        Explore

                    </h1>

                    <p className="page-subtitle">

                        Discover trending news
                        worldwide.

                    </p>

                </div>

                {/* SEARCH */}

                <div
                    className="top-search-wrapper"
                    ref={searchRef}
                >

                    <div className="top-search-box">

                        <FiSearch className="search-icon-left" />

                        <input
                            type="text"
                            placeholder="Search news..."
                            value={query}
                            onFocus={() =>
                                setShowRecent(true)
                            }
                            onChange={(e) =>
                                setQuery(
                                    e.target.value
                                )
                            }
                            onKeyDown={(e) => {

                                if (
                                    e.key === "Enter"
                                ) {

                                    searchNews();

                                }

                            }}
                        />

                        {query && (
                            <button
                                type="button"
                                className="search-clear-btn"
                                onClick={handleClearSearch}
                                title="Clear search"
                            >
                                <FiX />
                            </button>
                        )}

                        <button
                            type="button"
                            className="search-submit-btn"
                            onClick={() => searchNews()}
                            title="Search"
                        >
                            <FiSearch />
                        </button>

                    </div>

                    {/* RECENT SEARCHES */}

                    {
                        showRecent &&
                        recentSearches.length > 0 && (

                            <div
                                className="
                                    recent-dropdown
                                "
                            >

                                {/* HEADER */}

                                <div
                                    className="
                                        recent-header
                                    "
                                >

                                    <div
                                        className="
                                            recent-title
                                        "
                                    >

                                        <FiClock />

                                        Recent Searches

                                    </div>

                                    <button
                                        className="
                                            clear-btn
                                        "
                                        onClick={
                                            clearRecentSearches
                                        }
                                    >

                                        <FiX />

                                        Clear

                                    </button>

                                </div>

                                {/* ITEMS */}

                                <div
                                    className="
                                        recent-grid
                                    "
                                >

                                    {
                                        recentSearches.map(
                                            (
                                                item
                                            ) => (

                                                <button
                                                    key={item.id}
                                                    className="
                                                        recent-chip
                                                    "
                                                    onClick={() => {

                                                        setQuery(
                                                            item.keyword
                                                        );

                                                        searchNews(
                                                            item.keyword
                                                        );

                                                    }}
                                                >

                                                    {
                                                        item.keyword
                                                    }

                                                </button>

                                            )
                                        )
                                    }

                                </div>

                            </div>

                        )
                    }

                </div>

            </div>

            {/* FILTERS */}

            <div className="explore-filters">

                {
                    categories.map(
                        (item) => (

                            <button
                                key={item}
                                className={

                                    category === item

                                        ? "category-chip active"

                                        : "category-chip"
                                }
                                onClick={() => {
                                    setCategory(item);
                                    setQuery("");
                                    setAppliedSearchQuery(null);
                                }}
                            >

                                {
                                    item
                                        .charAt(0)
                                        .toUpperCase()

                                    +

                                    item.slice(1)
                                }

                            </button>

                        )
                    )
                }

            </div>

            {/* SEARCH CONTEXT INDICATOR */}
            {appliedSearchQuery && (
                <div className="search-context-indicator">
                    <span className="search-context-text">
                        Showing results for "<strong>{appliedSearchQuery}</strong>"
                        <span className="search-results-count">
                            {" "}({articles.length} {articles.length === 1 ? "result" : "results"} found)
                        </span>
                    </span>
                    <button 
                        onClick={handleClearSearch} 
                        className="search-context-clear-btn"
                        title="Clear search"
                    >
                        <FiX /> Clear Search
                    </button>
                </div>
            )}

            {/* TITLE */}

            <div className="section-header">

                <h2>

                    {
                        appliedSearchQuery
                            ? "Search Results"
                            : category === "general"

                            ? "Trending News"

                            : `${category
                                .charAt(0)
                                .toUpperCase()
                                +
                                category.slice(1)
                              } News`
                    }

                </h2>

            </div>

            {/* LOADING */}

            {
                loading ? (

                    <div className="text-center py-5">

                        <div
                            className="
                                spinner-border
                                text-light
                            "
                        />

                    </div>

                ) : articles.length === 0 ? (

                    <div className="text-center py-5 no-results-container">
                        <h3 className="mb-2">No articles found</h3>
                        <p className="text-muted">
                            {appliedSearchQuery 
                                ? `We couldn't find any articles matching "${appliedSearchQuery}". Try checking your spelling or using different keywords.`
                                : "No articles available in this category right now."}
                        </p>
                    </div>

                ) : (

                    <div className="row g-4">

                        {
                            articles.map(
                                (
                                    article,
                                    index
                                ) => (

                                    <NewsCard
                                        key={index}
                                        article={article}
                                        feed={articles}
                                    />

                                )
                            )
                        }

                    </div>

                )
            }

        </MainLayout>

    );

}

export default Explore;
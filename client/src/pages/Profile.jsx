import {
    useEffect,
    useState
} from "react";

import API from "../services/api";

import MainLayout from "../components/MainLayout";

import {
    FaUserCircle
} from "react-icons/fa";

function Profile() {

    const user =
        JSON.parse(localStorage.getItem("user"));

    const [bookmarkCount, setBookmarkCount] =
        useState(0);

    const [interestCount, setInterestCount] =
        useState(0);

    const [preferences, setPreferences] =
        useState(

            user?.preferences

                ? user.preferences.split(",")

                : []

        );

    // CATEGORY OPTIONS

    const categories = [

        "Technology",
        "Sports",
        "Business",
        "Health",
        "Entertainment"

    ];

    // FETCH STATS

    const fetchStats = async () => {

        try {

            const bookmarks =
                await API.get(
                    `/bookmarks/${user.id}`
                );

            const interests =
                await API.get(
                    `/watchlist/${user.id}`
                );

            setBookmarkCount(
                bookmarks.data.length
            );

            setInterestCount(
                interests.data.length
            );

        } catch (error) {

            console.log(
                "Profile Error:",
                error.response?.data ||
                error.message
            );

        }

    };

    // LOAD

    useEffect(() => {

        if (user) {

            fetchStats();

        }

    }, []);

    // HANDLE CHECKBOX

    const handleCheckbox = (category) => {

        let updatedPreferences =
            [...preferences];

        if (
            updatedPreferences.includes(
                category
            )
        ) {

            updatedPreferences =
                updatedPreferences.filter(
                    (item) =>
                        item !== category
                );

        }

        else {

            updatedPreferences.push(
                category
            );

        }

        setPreferences(
            updatedPreferences
        );

    };

    // SAVE

    const savePreferences = () => {

        const updatedUser = {

            ...user,

            preferences:
                preferences.join(",")

        };

        localStorage.setItem(

            "user",

            JSON.stringify(updatedUser)

        );

        window.location.reload();

    };

    // LOGOUT

    const handleLogout = () => {

        localStorage.removeItem(
            "token"
        );

        localStorage.removeItem(
            "user"
        );

        window.location.href = "/";

    };

    return (

        <MainLayout>

            {/* PROFILE CARD */}

            <div
                className="
                    modern-panel
                    mb-5
                "
            >

                <div
                    className="
                        d-flex
                        align-items-center
                        gap-4
                        flex-wrap
                    "
                >

                    {/* ICON */}

                    <FaUserCircle
                        size={90}
                        className="
                            profile-avatar
                        "
                    />

                    {/* USER INFO */}

                    <div>

                        <h2 className="mb-2">

                            {user.name}

                        </h2>

                        <p className="profile-email">

                            {user.email}

                        </p>

                        {/* PREFERENCES */}

                        <div
                            className="
                                d-flex
                                flex-wrap
                                gap-2
                                mt-3
                            "
                        >

                            {
                                preferences.map(
                                    (
                                        item,
                                        index
                                    ) => (

                                        <span
                                            key={index}
                                            className="
                                                category-chip
                                                active
                                            "
                                        >

                                            {item}

                                        </span>

                                    )
                                )
                            }

                        </div>

                    </div>

                </div>

            </div>

            {/* STATS */}

            <div className="row g-4 mb-5">

                {/* BOOKMARKS */}

                <div className="col-md-6">

                    <div
                        className="
                            modern-stat-card
                        "
                    >

                        <h1>

                            {bookmarkCount}

                        </h1>

                        <p>

                            Saved Bookmarks

                        </p>

                    </div>

                </div>

                {/* INTERESTS */}

                <div className="col-md-6">

                    <div
                        className="
                            modern-stat-card
                        "
                    >

                        <h1>

                            {interestCount}

                        </h1>

                        <p>

                            Interests Added

                        </p>

                    </div>

                </div>

            </div>

            {/* PREFERENCES */}

            <div className="modern-panel">

                <h4 className="mb-4">

                    Edit Preferences

                </h4>

                {/* CATEGORY GRID */}

                <div className="row">

                    {
                        categories.map(
                            (
                                category,
                                index
                            ) => (

                                <div
                                    className="
                                        col-lg-4
                                        col-md-6
                                        mb-3
                                    "
                                    key={index}
                                >

                                    <div
                                        className="
                                            modern-checkbox
                                        "
                                    >

                                        <input
                                            type="checkbox"
                                            checked={
                                                preferences.includes(
                                                    category
                                                )
                                            }
                                            onChange={() =>
                                                handleCheckbox(
                                                    category
                                                )
                                            }
                                        />

                                        <span>

                                            {category}

                                        </span>

                                    </div>

                                </div>

                            )
                        )
                    }

                </div>

                {/* ACTIONS */}

                <div
                    className="
                        d-flex
                        justify-content-between
                        flex-wrap
                        gap-3
                        mt-4
                    "
                >

                    <button
                        className="
                            btn
                            btn-primary
                        "
                        onClick={
                            savePreferences
                        }
                    >

                        Save Preferences

                    </button>

                    <button
                        className="
                            btn
                            btn-danger
                        "
                        onClick={
                            handleLogout
                        }
                    >

                        Logout

                    </button>

                </div>

            </div>

        </MainLayout>

    );

}

export default Profile;
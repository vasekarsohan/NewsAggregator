import {
    useState,
    useEffect
} from "react";

import {
    NavLink,
    useLocation
} from "react-router-dom";

import {
    FiHome,
    FiBookmark,
    FiStar,
    FiSearch,
    FiMenu,
    FiUser
} from "react-icons/fi";

function Sidebar() {

    const [open, setOpen] =
        useState(false);

    const location =
        useLocation();

    // CLOSE ON OUTSIDE CLICK

    useEffect(() => {

        const handleClick = (e) => {

            if (
                !e.target.closest(".sidebar") &&
                !e.target.closest(".menu-btn")
            ) {

                setOpen(false);

            }

        };

        document.addEventListener(
            "click",
            handleClick
        );

        return () => {

            document.removeEventListener(
                "click",
                handleClick
            );

        };

    }, []);

    // CLOSE SIDEBAR ON ROUTE CHANGE

    useEffect(() => {

        setOpen(false);

    }, [location.pathname]);

    return (

        <>

            {/* SIDEBAR */}

            <div
                className={
                    open
                        ? "sidebar open"
                        : "sidebar"
                }
            >

                {/* TOP */}

                <div className="sidebar-top">

                    <button
                        className="menu-btn"
                        onClick={() =>
                            setOpen(!open)
                        }
                    >

                        <FiMenu size={22} />

                    </button>

                    {
                        open && (

                            <h2 className="logo">
                                AI News
                            </h2>

                        )
                    }

                </div>

                {/* NAVIGATION */}

                <ul>

                    {/* HOME */}

                    <NavLink
                        to="/home"
                        className="nav-link"
                    >

                        <li>

                            <FiHome />

                            {
                                open &&
                                <span>Home</span>
                            }

                        </li>

                    </NavLink>

                    {/* EXPLORE */}

                    <NavLink
                        to="/explore"
                        className="nav-link"
                    >

                        <li>

                            <FiSearch />

                            {
                                open &&
                                <span>Explore</span>
                            }

                        </li>

                    </NavLink>

                    {/* BOOKMARKS */}

                    <NavLink
                        to="/bookmarks"
                        className="nav-link"
                    >

                        <li>

                            <FiBookmark />

                            {
                                open &&
                                <span>Bookmarks</span>
                            }

                        </li>

                    </NavLink>

                    {/* WATCHLIST */}

                    <NavLink
                        to="/interests"
                        className="nav-link"
                    >

                        <li>

                            <FiStar />

                            {
                                open &&
                                <span>Interests</span>
                            }

                        </li>

                    </NavLink>

                    {/* PROFILE */}

                    <NavLink
                        to="/profile"
                        className="nav-link"
                    >

                        <li>

                            <FiUser />

                            {
                                open &&
                                <span>Profile</span>
                            }

                        </li>

                    </NavLink>

                </ul>

            </div>

            {/* OVERLAY */}

            {
                open && (

                    <div
                        className="sidebar-overlay"
                        onClick={() =>
                            setOpen(false)
                        }
                    />

                )
            }

        </>

    );

}

export default Sidebar;
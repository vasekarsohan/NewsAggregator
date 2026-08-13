import { useEffect, useState } from "react";
import API from "../services/api";
import MainLayout from "../components/MainLayout";
import fallbackImage from "../assets/news.png";

// IMPORT PREVIEW CONTEXT
import { useArticlePreview } from "../context/ArticlePreviewContext";

function Bookmarks() {
    const [bookmarks, setBookmarks] = useState([]);
    const [loading, setLoading] = useState(true);

    // INITIALIZE PREVIEW METHOD
    const { openPreview } = useArticlePreview();

    const user = JSON.parse(localStorage.getItem("user"));

    // FETCH BOOKMARKS
    const fetchBookmarks = async () => {
        try {
            setLoading(true);
            const response = await API.get(`/bookmarks/${user.id}`);
            setBookmarks(response.data || []);
        } catch (error) {
            console.log(
                "Bookmark Error:",
                error.response?.data || error.message
            );
        } finally {
            setLoading(false);
        }
    };

    // DELETE BOOKMARK
    const deleteBookmark = async (id) => {
        try {
            await API.delete(`/bookmarks/delete/${id}`);
            fetchBookmarks();
        } catch (error) {
            console.log(
                "Delete Error:",
                error.response?.data || error.message
            );
        }
    };

    // CLEAR ALL
    const clearBookmarks = async () => {
        try {
            await API.delete(`/bookmarks/clear/${user.id}`);
            fetchBookmarks();
        } catch (error) {
            console.log(
                "Clear Error:",
                error.response?.data || error.message
            );
        }
    };

    // LOAD
    useEffect(() => {
        if (user) {
            fetchBookmarks();
        }
    }, []);

    // NOT LOGGED IN
    if (!user) {
        return (
            <MainLayout>
                <div className="empty-state">
                    <h2>Please Login First</h2>
                </div>
            </MainLayout>
        );
    }

    return (
        <MainLayout>
            {/* HEADER */}
            <div
                className="
                    d-flex
                    justify-content-between
                    align-items-center
                    mb-4
                "
            >
                <div className="section-header mb-0">
                    <h2>My Bookmarks</h2>
                </div>

                {bookmarks.length > 0 && (
                    <button
                        className="btn btn-danger"
                        onClick={clearBookmarks}
                    >
                        Clear All
                    </button>
                )}
            </div>

            {/* LOADING */}
            {loading ? (
                <div className="text-center py-5">
                    <div
                        className="
                            spinner-border
                            text-light
                        "
                        role="status"
                    >
                        <span className="visually-hidden">Loading...</span>
                    </div>
                    <p className="mt-3 text-light">Loading bookmarks...</p>
                </div>
            ) : bookmarks.length === 0 ? (
                <div className="empty-state">
                    <h3>No Bookmarks Yet</h3>
                    <p>Saved articles will appear here.</p>
                </div>
            ) : (
                <div className="row g-4">
                    {bookmarks.map((bookmark) => (
                        <div
                            className="
                                col-lg-4
                                col-md-6
                            "
                            key={bookmark.id}
                        >
                            <div
                                className="
                                    card
                                    h-100
                                "
                            >
                                {/* IMAGE */}
                                <img
                                    src={bookmark.image_url || fallbackImage}
                                    alt="bookmark"
                                    className="card-img-top"
                                    onError={(e) => {
                                        e.target.onerror = null;
                                        e.target.src = fallbackImage;
                                    }}
                                />

                                {/* BODY */}
                                <div
                                    className="
                                        card-body
                                        d-flex
                                        flex-column
                                    "
                                >
                                    <h5 className="card-title">
                                        {bookmark.title}
                                    </h5>

                                    <p className="card-text">
                                        {bookmark.description}
                                    </p>

                                    {/* ACTIONS */}
                                    <div
                                        className="
                                            mt-auto
                                            d-flex
                                            gap-2
                                        "
                                    >
                                        {/* MODIFIED: Replaced <a> element with preview logic handler */}
                                        <button
                                            className="btn btn-primary"
                                            onClick={() =>
                                                openPreview({
                                                    title: bookmark.title,
                                                    description: bookmark.description,
                                                    url: bookmark.news_url,
                                                    urlToImage: bookmark.image_url,
                                                    source: {
                                                        name: bookmark.category || "Bookmark",
                                                    },
                                                    publishedAt: bookmark.created_at,
                                                })
                                            }
                                        >
                                            Read More
                                        </button>

                                        <button
                                            className="btn btn-danger"
                                            onClick={() =>
                                                deleteBookmark(bookmark.id)
                                            }
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </MainLayout>
    );
}

export default Bookmarks;
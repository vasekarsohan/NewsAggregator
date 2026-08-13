import { useState, useEffect } from "react";

import fallbackImage from "../assets/news.png";

import API from "../services/api";

import { useArticlePreview } from "../context/ArticlePreviewContext";

function NewsCard({ article, horizontal = false, feed = [] }) {
  const { openPreview } = useArticlePreview();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleReadMore = () => {
    openPreview(article);
  };

  const [bookmarked, setBookmarked] = useState(false);
  const [bookmarkId, setBookmarkId] = useState(null);
  const articleUrl = article.url;

  // CHECK BOOKMARK STATUS
  const checkBookmarkStatus = async () => {
    if (!user || !articleUrl) return;
    try {
      const response = await API.get(
        "/bookmarks/check",
        {
          params: {
            user_id: user.id,
            news_url: articleUrl
          }
        }
      );
      if (response.data.bookmarked) {
        setBookmarked(true);
        setBookmarkId(response.data.bookmark.id);
      } else {
        setBookmarked(false);
        setBookmarkId(null);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    checkBookmarkStatus();
  }, [articleUrl]);

  // TOGGLE BOOKMARK
  const toggleBookmark = async () => {
    if (!user) {
      alert("Please login first");
      return;
    }
    try {
      if (bookmarked && bookmarkId) {
        await API.delete(`/bookmarks/delete/${bookmarkId}`);
        setBookmarked(false);
        setBookmarkId(null);
      } else {
        const bookmarkData = {
          user_id: user.id,
          title: article.title,
          description: article.description,
          image_url: article.urlToImage,
          news_url: articleUrl,
          category: article.source?.name || "General"
        };
        const response = await API.post("/bookmarks/add", bookmarkData);
        setBookmarked(true);
        setBookmarkId(response.data.bookmarkId);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className={horizontal ? "mb-3" : "col-md-4 mb-4"}>
      <div
        className="card h-100 shadow-sm"
        style={{
          transition: "0.3s",
          borderRadius: "12px",
          overflow: "hidden"
        }}
      >
        <img
          src={
            article.urlToImage && article.urlToImage !== "null"
              ? article.urlToImage
              : fallbackImage
          }
          alt="news"
          className="card-img-top"
          style={{
            width: "100%",
            height: "220px",
            objectFit: "fill",
            objectPosition: "center",
            borderTopLeftRadius: "12px",
            borderTopRightRadius: "12px",
            backgroundColor: "#f5f5f5"
          }}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = fallbackImage;
          }}
        />
        <div className="card-body d-flex flex-column">
          <h6
            className="card-title fw-bold"
            style={{
              overflow: "hidden",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              lineHeight: "1.4",
              minHeight: horizontal ? "55px" : "60px"
            }}
          >
            {article.title}
          </h6>
          <p
            className="card-text text-muted"
            style={{
              fontSize: "14px",
              overflow: "hidden",
              display: "-webkit-box",
              WebkitLineClamp: horizontal ? 2 : 4,
              WebkitBoxOrient: "vertical",
              lineHeight: "1.5",
              minHeight: horizontal ? "50px" : "95px"
            }}
          >
            {article.description}
          </p>
          <div className="mt-auto d-flex gap-2">
            <button
              className={bookmarked ? "btn btn-success btn-sm" : "btn btn-warning btn-sm"}
              onClick={toggleBookmark}
              style={{
                transition: "all 0.3s ease",
                transform: bookmarked ? "scale(1.05)" : "scale(1)"
              }}
            >
              {bookmarked ? "✓ Saved" : "Save"}
            </button>
            <button
              onClick={handleReadMore}
              className="btn btn-primary btn-sm"
            >
              Read More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NewsCard;
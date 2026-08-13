import { useArticlePreview } from "../context/ArticlePreviewContext";
import { useEffect, useState } from "react";
import fallbackImage from "../assets/news.png";
import API from "../services/api";

// Backdrop with fade-in animation
const backdropStyle = {
  position: "fixed",
  inset: 0,
  backgroundColor: "rgba(0,0,0,0.75)",
  backdropFilter: "blur(8px)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 1000,
  opacity: 0,
  animation: "fadeIn 0.3s forwards",
};

// Modal container with slide-down animation
const modalStyle = {
  backgroundColor: "#0f172a",
  borderRadius: "16px",
  width: "90%",
  maxWidth: "950px",
  maxHeight: "90vh",
  overflowY: "auto",
  color: "#f8fafc",
  padding: "32px",
  position: "relative",
  opacity: 0,
  transform: "translateY(-20px)",
  animation: "slideDown 0.3s forwards",
  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
};

const closeStyle = {
  position: "absolute",
  top: "16px",
  right: "20px",
  background: "rgba(255,255,255,0.05)",
  border: "none",
  color: "#94a3b8",
  fontSize: "1.25rem",
  width: "36px",
  height: "36px",
  borderRadius: "50%",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const headlineStyle = {
  fontSize: "2.25rem",
  fontWeight: "800",
  lineHeight: "1.25",
  marginBottom: "0.75rem",
  letterSpacing: "-0.025em",
  paddingRight: "40px",
};

const infoRowStyle = {
  fontSize: "0.875rem",
  color: "#94a3b8",
  marginBottom: "1.75rem",
  display: "flex",
  flexWrap: "wrap",
  gap: "0.75rem",
  alignItems: "center",
};

// FIX: Changed default alignment to center to perfectly frame varying text heights
const contentContainerStyle = {
  display: "flex",
  gap: "28px",
  alignItems: "center",
  flexWrap: "wrap",
  marginBottom: "2rem",
};

const imageStyle = {
  width: "340px",
  height: "230px",
  objectFit: "cover",
  borderRadius: "12px",
  flexShrink: 0,
  backgroundColor: "#1e293b",
  boxShadow: "0 4px 6px -1px rgba(0,0,0,0.2)",
};

// FIX: Balanced letter sizing and coloring for the primary source content
const summaryStyle = {
  flex: 1,
  minWidth: "280px",
  lineHeight: "1.75",
  fontSize: "1rem",
  color: "#cbd5e1",
};

// Parent AI Container Wrapper
const aiMainWrapperStyle = {
  marginTop: "2.5rem",
  padding: "24px",
  background: "#1e293b",
  borderRadius: "14px",
  border: "1px solid rgba(255,255,255,0.05)",
};

// Sub-card components for Takeaways and Facts
const aiSubCardStyle = {
  backgroundColor: "#0f172a",
  borderRadius: "10px",
  padding: "20px",
  marginTop: "1.5rem",
  border: "1px solid rgba(255,255,255,0.03)",
};

const badgeStyle = {
  display: "inline-block",
  background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
  color: "#ffffff",
  padding: "6px 14px",
  borderRadius: "999px",
  marginBottom: "1.25rem",
  fontWeight: "600",
  fontSize: "0.825rem",
  letterSpacing: "0.05em",
  textTransform: "uppercase",
  boxShadow: "0 4px 12px rgba(37, 99, 235, 0.2)",
};

const sectionTitleStyle = {
  fontSize: "1.25rem",
  fontWeight: "700",
  marginBottom: "0.75rem",
  color: "#f1f5f9",
};

const listStyle = {
  paddingLeft: "20px",
  lineHeight: "1.7",
  color: "#cbd5e1",
  fontSize: "0.95rem",
  display: "flex",
  flexDirection: "column",
  gap: "10px",
};

const readButtonStyle = {
  backgroundColor: "#ff6b6b",
  color: "#fff",
  padding: "0.75rem 1.5rem",
  borderRadius: "8px",
  textDecoration: "none",
  fontWeight: "600",
  fontSize: "0.95rem",
  display: "inline-block",
  boxShadow: "0 4px 14px rgba(255, 107, 107, 0.3)",
};

const keyframes = `
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes slideDown { from { opacity: 0; transform: translateY(-20px); } to { opacity: 1; transform: translateY(0); } }
`;

export default function ArticlePreviewModal() {
  const { article, isOpen, closePreview, openPreview } = useArticlePreview();
  // const [related, setRelated] = useState([]);
  const [insights, setInsights] = useState(null);
  const [loadingInsights, setLoadingInsights] = useState(false);

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) closePreview();
  };

  const fetchInsights = async () => {
    try {
      setLoadingInsights(true);
      const response = await API.post("/article-insights", {
        url: article.url,
        title: article.title,
        description: article.description,
      });

      if (response.data?.success) {
        setInsights(response.data.insights);
      }
    } catch (error) {
      console.error("AI Insights Error:", error);
    } finally {
      setLoadingInsights(false);
    }
  };

  // useEffect(() => {
  //   if (!article) return;
  //   const fetchRelated = async () => {
  //     try {
  //       const query = insights?.category || article.source?.name || "news";
  //       if (!query) return;
  //       const resp = await API.get(`/news/search?q=${encodeURIComponent(query)}`);
  //       if (resp.data && Array.isArray(resp.data.articles)) {
  //         const filtered = resp.data.articles
  //           .filter((a) => a.url !== article.url)
  //           .slice(0, 3);
  //         setRelated(filtered);
  //       }
  //     } catch (err) {
  //       console.error("Failed to fetch related articles", err);
  //     }
  //   };
  //   fetchRelated();
  // }, [article, insights?.category]);






openPreview
  useEffect(() => {
    if (isOpen && article?.url) {
      setInsights(null);
      fetchInsights();
    }
  }, [article, isOpen]);

  if (!isOpen || !article) return null;

  const { title, description, url, urlToImage, source, author, publishedAt } = article;

  const formattedDate = publishedAt
    ? new Date(publishedAt).toLocaleString(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    })
    : "";

  return (
    <>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        style={readButtonStyle}
      >
        Read Full Article ↗
      </a>
      <style>{keyframes}</style>
      <div style={backdropStyle} onClick={handleBackdropClick} role="dialog" aria-modal="true">
        <div style={modalStyle}>
          <button style={closeStyle} onClick={closePreview} aria-label="Close modal">
            ×
          </button>

          <h2 style={headlineStyle}>{title}</h2>

          <div style={infoRowStyle}>
            <span style={{ fontWeight: "600", color: "#3b82f6" }}>
              {source?.name || source || "Unknown Source"}
            </span>
            {author && <span>• {author}</span>}
            {formattedDate && <span style={{ opacity: 0.8 }}>• {formattedDate}</span>}
          </div>

          <div style={contentContainerStyle}>
            <img
              src={urlToImage && urlToImage !== "null" ? urlToImage : fallbackImage}
              alt="Article"
              style={imageStyle}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = fallbackImage;
              }}
            />
            <div style={summaryStyle}>{description || "No description available."}</div>
          </div>

          {loadingInsights && (
            <div
              style={{
                marginTop: "2.5rem",
                padding: "24px",
                background: "#1e293b",
                borderRadius: "14px",
                textAlign: "center",
                border: "1px solid rgba(255,255,255,0.05)",
              }}
            >
              <h4 style={{ fontSize: "1.15rem", marginBottom: "0.5rem" }}>AI is analyzing this article...</h4>
              <p style={{ color: "#94a3b8", fontSize: "0.9rem" }}>
                Extracting core content to generate structural summaries, key takeaways, and analytical facts.
              </p>
            </div>
          )}

          {insights && (
            <div style={aiMainWrapperStyle}>
              <div style={badgeStyle}>
                {insights.category || "General"}
              </div>

              <h3 style={sectionTitleStyle}>AI Summary</h3>

              <p style={{ whiteSpace: "pre-line", lineHeight: "1.8", color: "#cbd5e1" }}>
                {insights.summary || "No AI summary available."}
              </p>

              {/* Sub-Card 1: Key Takeaways */}
              <div style={aiSubCardStyle}>
                <h3 style={sectionTitleStyle}>Key Takeaways</h3>
                {insights.keyTakeaways && insights.keyTakeaways.length > 0 ? (
                  <ul style={listStyle}>
                    {insights.keyTakeaways.map((item, index) => (
                      <li key={index} style={{ paddingLeft: "4px" }}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p style={{ color: "#64748b", fontSize: "0.9rem" }}>No key takeaways available.</p>
                )}
              </div>

              {/* Sub-Card 2: Important Facts */}
              <div style={aiSubCardStyle}>
                <h3 style={sectionTitleStyle}>Important Facts</h3>
                {insights.importantFacts && insights.importantFacts.length > 0 ? (
                  <ul style={listStyle}>
                    {insights.importantFacts.map((item, index) => (
                      <li key={index} style={{ paddingLeft: "4px" }}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p style={{ color: "#64748b", fontSize: "0.9rem" }}>No important facts available.</p>
                )}
              </div>
            </div>
          )}

          <div
            style={{
              marginTop: "2rem",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >

            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              style={readButtonStyle}
            >
              Read Full Article ↗
            </a>

          </div>
        </div>
      </div>
    </>
  );
}
import { createContext, useContext, useState, useCallback, useEffect } from "react";

const ArticlePreviewContext = createContext();

export const ArticlePreviewProvider = ({ children }) => {
  const [article, setArticle] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  const openPreview = useCallback((articleData) => {
    setArticle(articleData);
    setIsOpen(true);
  }, []);

  const closePreview = useCallback(() => {
    setIsOpen(false);
    // Allow animation before clearing
    setTimeout(() => setArticle(null), 200);
  }, []);

  // Close on ESC
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape" && isOpen) {
        closePreview();
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [isOpen, closePreview]);

  return (
    <ArticlePreviewContext.Provider value={{ article, isOpen, openPreview, closePreview }}>
      {children}
    </ArticlePreviewContext.Provider>
  );
};

export const useArticlePreview = () => useContext(ArticlePreviewContext);

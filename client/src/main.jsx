import React from "react";

import ReactDOM from "react-dom/client";

import {
    BrowserRouter
} from "react-router-dom";

import "./styles/modern.css";

import App from "./App";

import "bootstrap/dist/css/bootstrap.min.css";

import "./index.css";

import {
    ThemeProvider
} from "./context/ThemeContext";

import {
    ArticlePreviewProvider
} from "./context/ArticlePreviewContext";

ReactDOM.createRoot(
    document.getElementById("root")
).render(
    <React.StrictMode>
        <BrowserRouter>
            <ThemeProvider>
                <ArticlePreviewProvider>
                    <App />
                </ArticlePreviewProvider>
            </ThemeProvider>
        </BrowserRouter>
    </React.StrictMode>
);
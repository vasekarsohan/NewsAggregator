import { createContext, useEffect, useState } from "react";

export const ThemeContext =
    createContext();

export const ThemeProvider = ({ children }) => {

    const [darkMode, setDarkMode] =
        useState(false);

    // LOAD SAVED THEME

    useEffect(() => {

        const savedTheme =
            localStorage.getItem("darkMode");

        if(savedTheme === "true") {

            setDarkMode(true);

            document.body.classList.add("dark-mode");

        }

    }, []);

    // TOGGLE THEME

    const toggleTheme = () => {

        const newMode =
            !darkMode;

        setDarkMode(newMode);

        localStorage.setItem(
            "darkMode",
            newMode
        );

        if(newMode) {

            document.body.classList.add(
                "dark-mode"
            );

        } else {

            document.body.classList.remove(
                "dark-mode"
            );

        }

    };

    return (

        <ThemeContext.Provider
            value={{
                darkMode,
                toggleTheme
            }}
        >

            {children}

        </ThemeContext.Provider>

    );

};
// import React, { createContext, useState, useEffect } from "react";

// export const ThemeContext = createContext();

// export const ThemeProvider = ({ children }) => {
//   // Check localStorage for saved theme preference or default to dark
//   const [isDarkTheme, setIsDarkTheme] = useState(() => {
//     const savedTheme = localStorage.getItem("theme");
//     return savedTheme ? savedTheme === "dark" : true; // Default to dark if no preference
//   });

//   // Apply theme class to body whenever theme changes
//   useEffect(() => {
//     if (isDarkTheme) {
//       document.body.classList.add("dark-theme");
//       document.body.classList.remove("light-theme");
//       localStorage.setItem("theme", "dark");
//     } else {
//       document.body.classList.add("light-theme");
//       document.body.classList.remove("dark-theme");
//       localStorage.setItem("theme", "light");
//     }
//   }, [isDarkTheme]);

//   // Toggle theme function
//   const toggleTheme = () => {
//     setIsDarkTheme(!isDarkTheme);
//   };

//   return (
//     <ThemeContext.Provider value={{ isDarkTheme, toggleTheme }}>
//       {children}
//     </ThemeContext.Provider>
//   );
// };

// ThemeContext.jsx
import React, { createContext, useState, useEffect } from "react";

// Create Context
export const ThemeContext = createContext();

// Provider Component
export const ThemeProvider = ({ children }) => {
  // State: isDarkTheme, loaded from localStorage or defaults to true
  const [isDarkTheme, setIsDarkTheme] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme ? savedTheme === "dark" : true;
  });

  // Apply class to body and save to localStorage when theme changes
  useEffect(() => {
    const themeClass = isDarkTheme ? "dark-theme" : "light-theme";
    const removeClass = isDarkTheme ? "light-theme" : "dark-theme";
    document.body.classList.add(themeClass);
    document.body.classList.remove(removeClass);
    localStorage.setItem("theme", isDarkTheme ? "dark" : "light");
  }, [isDarkTheme]);

  // Toggle function
  const toggleTheme = () => setIsDarkTheme((prev) => !prev);

  return (
    <ThemeContext.Provider value={{ isDarkTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

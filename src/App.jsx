
import React, { createContext, useContext, useState } from "react";
import "./App.css";

const ThemeContext = createContext();

function App() {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prevTheme) =>
      prevTheme === "light" ? "dark" : "light"
    );
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <Main />
    </ThemeContext.Provider>
  );
}

function Main() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div className={`app ${theme}`}>
      <div className="container">
        <h1>Theme Switching Application</h1>

        <h2>Welcome to {theme} Mode!</h2>

        <p>
          This application uses React Context API and useState
          to switch between light and dark themes.
        </p>

        <button onClick={toggleTheme}>
          Switch to {theme === "light" ? "Dark" : "Light"} Mode
        </button>
      </div>
    </div>
  );
}

export default App;

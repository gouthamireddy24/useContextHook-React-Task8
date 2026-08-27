import React, { createContext, useState } from 'react'
import Component1 from './component1';
import './App.css';

export const ThemeContext = createContext();

export default function App() {

  const [darkMode, setDarkMode] = useState(false);

  const themeData = {
    darkMode, 
    setDarkMode, 
    userName: "Gouthami", 
    course: "React Js",
  };

  return (
    <ThemeContext.Provider value={themeData}>
    <div className={darkMode ? "app dark" : "app light"}>
      <div className='main-card'>
        <div className='header'>
          <div>
            <p className='title'>React Learning</p>
            <h1>useContext Hook</h1>
          </div>
          <button className='theme-btn' onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "🌞 Light" : "🌙 Dark"}
          </button>
        </div>
        <p className='description'>
          Sharing data between nested component without prop drilling
        </p>

       <Component1/>
      </div>
      
    </div>
    </ThemeContext.Provider>
  );
}

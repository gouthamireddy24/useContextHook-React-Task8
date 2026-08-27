import React, {useContext} from 'react'
import { ThemeContext } from './App'

export default function component3() {
    const {darkMode, setDarkMode} = useContext(ThemeContext);

  return (
    <div className='component component-three'>
        <span className='badge'>component3</span>
        <h2>Theme Status</h2>
        <div className='status'>
            {darkMode ? "🌙 Dark Mode Active" : "🌞 Light Mode Active"}
        </div>
        <p>Component 3 receives the theme directly using useContetxt()</p>
      
    </div>
  );
}

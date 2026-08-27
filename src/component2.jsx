import React, { useContext } from 'react'
import { ThemeContext } from './App'
import Component3 from './component3';

export default function Component2() {

    const {course} = useContext(ThemeContext);

  return (
    <div className='component component-two'>
        <span className='badge'>component2</span>
        <h2>Course: {course}</h2>
        <p>No props are passed from Component 1.</p>

        <Component3 />
      
    </div>
  );
}

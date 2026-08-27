import React, { useContext } from 'react'
import { ThemeContext } from './App';
import Component2 from "./component2";

export default function Component1() {

    const {userName} = useContext(ThemeContext);

  return (
    <div className='component component-one'>
      <span className='badge'>component1</span>
      <h2>Hello, {userName} 👋</h2>
      <p>This Component gets the username directly from context</p>

      <Component2 />
    </div>
  );
}

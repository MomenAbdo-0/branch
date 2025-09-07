import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter as Router, Route, Routes, Link, BrowserRouter, href } from 'react-router-dom';
import About from './about.jsx';

function App() {
const [name, setName] = useState(0);
function handeling(e) {
e.preventDefault();
alert('Hello ' + name);
}
  return (
  <>
    <div>
      <form onSubmit={handeling}>
        <input type="text" placeholder='Enter your name' onChange={(o) => setName(o.target.value)} />
        <br />
        <br />
        <button type='submit' onClick={() => console.log("you clicked on submit button")}>Submit</button>
      </form>
    </div>
    <BrowserRouter>
      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/about">About</Link>
        </li>
      </ul>
      <Routes>
        <Route path="/about" element={<About />} />
        <Route path="/" element={<h1>Home Page</h1>} />
      </Routes>
    </BrowserRouter>
  </>
  )
}

export default App

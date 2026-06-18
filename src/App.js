import logo from './logo.svg';
import { useEffect, useState } from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route , NavLink, useNavigate} from 'react-router-dom';
import  Home  from './pages/home.js';
import About from './pages/aboutus.js'
import Contact from './pages/contact.js';
import Login from './pages/login.js';
import Profile from './pages/profile.js';
import Drag from './test/drag.js';
import Nav from './component/nav.js';
import Editor from './pages/editor.js';

function App() {
  const navigate = useNavigate();
  
  return (
    <div className="App">
      
<Nav></Nav>
      <Routes>
          <Route path='/' element={<Home />}></Route>
          <Route path='/about' element={<About />}></Route>
          <Route path='/contact' element={<Contact />}></Route>
          <Route path='/login' element={<Login />}></Route>
          <Route path='/market' element={<Profile />}></Route>
          <Route path='/editor' element={<Editor/>} ></Route>
      </Routes>
      
    </div>
  );
}

export default App;

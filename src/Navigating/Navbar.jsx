import React from 'react';
import "./Navbar.css";
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <div className='navbar'>
        <p className='heading'>Google</p>
        <div className='nav-part'>
               <Link to="/">Home</Link>
               <Link to="/Product  ">Product</Link>
               <Link to="/About">About</Link>
               <Link to="/Contact">Contact</Link>
         </div>
    </div>
  )
}

export default Navbar;


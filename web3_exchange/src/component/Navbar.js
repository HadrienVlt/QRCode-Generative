import React from 'react';
import './Navbar.css';

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="navbar-brand">MyApp</div>
        <ul className="navbar-links">
            <li><a href="/">Home</a></li>
            <li><a href="/">Swap</a></li>
            <li><a href="/">Bridge</a></li>
            <li><a href="/">4</a></li>
           </ul>
           <ul className="navbar-links_2">
            <li><a href="/">Select Network</a></li>
            <li><a href="/">Connect Wallet</a></li>
        </ul>
        </nav>      
    );
};
export default Navbar;
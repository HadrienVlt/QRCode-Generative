import React from 'react';
import './Favbar.css';

const Footer = () => {
    return (
        <nav className="footer">
            <div className="footer-brand">MyApp</div>
        <ul className="footer-ecosysteme">
            <li><a href="/">Ecosystème</a></li>
            <li><a href="/">Transaction</a></li>
            </ul>
        <ul className="footer-swap">
            <li><a href="/">Swap</a></li>
            <li><a href="/">Acheter des cryptomonnaie</a></li>
        </ul>          
        <ul className="footer-Developpeur">
            <li><a href="/">Bridge</a></li>
            <li><a href="/"></a></li>
        </ul>
        <ul className="footer-assistance">
            <li><a href="/">Obtenir de l'aide</a></li>
            <li><a href="/">Dépannage</a></li>
            <li><a href="/">Documentation</a></li>

        </ul>
        <ul className="footer-apropos">
            <li><a href="/">Condition d'utilisation</a></li>
            <li><a href="/">Blog</a></li>
        </ul>
        </nav>      
    );
};
export default Footer;
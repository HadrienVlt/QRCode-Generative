import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-brand">Ecosystème
        <ul className="footer-ecosysteme">
            <li><a href="/">Ecosystème</a></li>
            <li><a href="/">Transaction</a></li>
        </ul></div>
        <ul className="footer-swap">
            <li><a href="/">Swap</a></li>
            <li><a href="/">Acheter des cryptomonnaie</a></li>
        </ul>          
        <ul className="footer-Developpeur">
            <li><a href="/">Contribution</a></li>
            <li><a href="/"></a>Github</li>
            <li><a href="/"></a>V1</li>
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
        </footer>      
    );
};

export default Footer;
import './App.css';
import React from 'react';
import Navbar from './component/Navbar.js';
import Footer from './component/Footer.js';



function App() {
  return (
    <div className="App">
        <Navbar />
        <main><h1>Welcome</h1></main>
        <header>Exchange Swap | AI Cryptocurrencies</header>
        <Footer />
    </div>
  );
}

export default App;

import React from "react";
import ReactDOM from "react-dom/client";

import "./index.css";

import Header from './components/Header';
import Home from './components/Home';
import Cours from './components/Cours';
import About from './components/About';
import Contact from './components/Contact';
import Signup from './components/Signup';
import Footer from './components/Footer';


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
     <Header />
        <Home />
        <Cours />
        <About />
        <Contact />
        <Signup />
      <Footer />
  </React.StrictMode>
);
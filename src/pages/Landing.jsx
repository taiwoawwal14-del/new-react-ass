import React from "react";
import "../styles/landing.css";
import heroImage from "../assets/lp-hero-01-2000.jpg";

const Landing = () => {
  return (
    <div className="container">
      <h1>Movies</h1>

      <div className="movies">

        <div className="card">
          <img src={heroImage} alt="" />
          <h3>Avengers</h3>
        </div>

        <div className="card">
          <img src={heroImage} alt="" />
          <h3>Batman</h3>
        </div>

        <div className="card">
          <img src={heroImage} alt="" />
          <h3>Spider Man</h3>
        </div>

        <div className="card">
          <img src={heroImage} alt="" />
          <h3>John Wick</h3>
        </div>
        <div className="card">
          <img src={heroImage} alt="" />
          <h3>S.W.A.T</h3>
        </div>
        <div className="card">
          <img src={heroImage} alt="" />
          <h3>Gang of lagos</h3>
        </div>
        

      </div>
    </div>
  );
};

export default Landing;
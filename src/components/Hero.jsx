// Hero.jsx
import React from "react";
import "../style/Hero.css";
import heroImg from "../assets/BG_Homepage.png";
import volumeIcon from "../assets/volume-off.png";
import infoIcon from "../assets/information.png";

export default function Hero() {
  return (
    <div className="hero" style={{ backgroundImage: `url(${heroImg})` }}>
      <div className="hero-content">
        <div className="hero-desc">
        <h1>Duty After School</h1>
        <p>
         Sebuah benda tak dikenal mengambil alih dunia. Dalam keputusasaan, Departemen Pertahanan mulai merekrut lebih banyak tentara, termasuk siswa sekolah menengah. Mereka pun segera menjadi pejuang garis depan dalam perang.
        </p>
        </div>
       
        <div className="hero-buttons">
            <div className="btn-left">
                <button className="btn-primary">Mulai</button>
                <button className="btn-secondary"> <img src={infoIcon} alt="info" className="info-icon" />Selengkapnya</button>
                <span className="btn-age">18+</span>
            </div>

          <img src={volumeIcon} alt="Volume Off" className="volume-icon" />
        </div>
      </div>
    </div>
  );
}

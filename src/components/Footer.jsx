import React from "react";
import logo from "../assets/movie-open.png";
import "../style/Footer.css";

export default function Footer() {
  
  const helpLinks = ["FAQ", "Kontak Kami", "Privasi", "Syarat & Ketentuan"];

  return (
    <footer className="footer">
      <div className="footer-left">
        <div className="footer-logo-container">
          <img src={logo} alt="Chill Logo" className="footer-logo" />
          <h3 className="footer-title">Chill</h3>
        </div>
        <p className="copyright">© 2025 Chill All rights reserved.</p>
      </div>

      <div className="footer-right">

        <div className="footer-genre">
          <h4>Genre</h4>
          <div className="genre-columns"> 
            
            <ul>
              <li>Aksi</li>
              <li>Anak-anak</li>
              <li>Anime</li>
              <li>Britania</li>
            </ul>

            <ul>
              <li>Drama</li>
              <li>Fantasi Ilmiah & Fantasi</li>
              <li>Kejahatan</li>
              <li>KDrama</li>
            </ul>

            <ul>
              <li>Komedi</li>
              <li>Petualangan</li>
              <li>Perang</li>
              <li>Romantis</li>
            </ul>
        
            <ul>
              <li>Sains & Alam</li>
              <li>Thriller</li>
            </ul>
          </div> 
        </div>

        <div className="footer-help">
          <h4>Bantuan</h4>
          <div className="footer-links">
            {helpLinks.map((link, index) => (
              <a href="#" key={index}>{link}</a>
            ))}
          </div>
        </div>

      </div>

    </footer>
  );
}
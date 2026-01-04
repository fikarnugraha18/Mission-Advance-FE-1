import React, { useState } from "react";
import logoIcon from "../assets/movie-open.png";
import avatarIcon from "../assets/avatar.png";
import accountIcon from "../assets/account.png";
import starIcon from "../assets/star.png";
import outIcon from "../assets/logout.png";
import "../style/Navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      
      <div className="navbar-left">
        <div className="logo-container">
          <img src={logoIcon} alt="Logo" className="logo-img" />
          <span className="logo-text">Chill</span>
        </div>

        <div className="nav-menu">
          <a href="#">Series</a>
          <a href="#">Film</a>
          <a href="#">Daftar Saya</a>
        </div>
      </div>

      <div className="nav-profile" onClick={() => setOpen(!open)}>
        <img src={avatarIcon} alt="Avatar" className="avatar-img" />
        <span className="arrow">⌄</span>

        {open && (
          <div className="dropdown">
            <a href="#"><img src={accountIcon} alt="" /> Profil Saya</a>
            <a href="#"><img src={starIcon} alt="" /> Ubah Premium</a>
            <a href="#"><img src={outIcon} alt="" /> Keluar</a>
          </div>
        )}
      </div>
    </nav>
  );
}

import React from "react";
import "../style/MovieDetail.css";

export default function MovieDetail({ movie, onClose }) {
  if (!movie) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="close-btn" onClick={onClose}>✕</button>

        <div className="trailer-wrapper">
          <iframe
            src={movie.trailer}
            title={movie.title}
            frameBorder="0"
            allowFullScreen
          />
        </div>

        <h2>{movie.title}</h2>

        <div className="modal-meta">
          {movie.age && <span>{movie.age}</span>}
          {movie.episodes && <span>{movie.episodes}</span>}
        </div>

        <p className="modal-description">
          {movie.description}
        </p>
      </div>
    </div>
  );
}

import React, { useState } from "react";
import ContinueWatchCard from "./ContinueWatchCard";
import "../style/ContinueWatchSection.css";

export default function ContinueWatchSection({ title, movies, onDelete, onUpdate }) {
  const [trailerUrl, setTrailerUrl] = useState(null);

  const handlePlay = (url) => setTrailerUrl(url);
  const handleClose = () => setTrailerUrl(null);

  return (
    <section className="continue-watch-section">
      <h2 className="section-title">{title}</h2>
      <div className="continue-watch-container">
        {movies.map((movie) => (
          <ContinueWatchCard
            key={movie.id}
            {...movie}
            onPlay={handlePlay}
            onDelete={onDelete}
            onUpdate={onUpdate}
          />
        ))}
      </div>

      {trailerUrl && (
        <div className="trailer-modal" onClick={handleClose}>
          <iframe
            src={trailerUrl}
            title="Trailer"
            frameBorder="0"
            allow="autoplay; encrypted-media"
            allowFullScreen
          ></iframe>
        </div>
      )}
    </section>
  );
}

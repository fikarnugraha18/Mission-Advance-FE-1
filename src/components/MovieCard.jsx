import React from "react";
import "../style/MovieCard.css";
import playIcon from "../assets/play.png";

export default function MovieCard({
  image,
  title,
  badge,
  age,
  episodes,
  onOpen,
  onDelete,
  onUpdate,
  id,
}) {
  const handleUpdateClick = () => {
    const newTitle = prompt("Update Title", title);
    if (newTitle) onUpdate(id, { title: newTitle });
  };

  return (
    <div className="movie-card">
      <img src={image} alt={title} className="movie-poster" />
      {badge && <div className="badge">{badge}</div>}

      <div className="hover-info">
        <button className="play-btn" onClick={onOpen}>
          <img src={playIcon} alt="Play" />
        </button>

        <div className="movie-meta">
          {age && <span className="age">{age}</span>}
          {episodes && <span className="episodes">{episodes}</span>}
        </div>

        <div className="edit-buttons">
          <button onClick={handleUpdateClick}>Edit</button>
          <button onClick={() => onDelete(id)}>Delete</button>
        </div>
      </div>

      <div className="movie-title">{title}</div>
    </div>
  );
}

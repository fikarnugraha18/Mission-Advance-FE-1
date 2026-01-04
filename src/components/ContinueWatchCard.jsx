import React from "react";
import "../style/ContinueWatchCard.css";

export default function ContinueWatchCard({
  image,
  title,
  rating,
  trailer,
  onPlay,
  onDelete,
  onUpdate,
  id,
}) {
  const handleUpdateClick = () => {
    const newTitle = prompt("Update Title", title);
    if (newTitle) onUpdate(id, { title: newTitle });
  };

  return (
    <div className="continue-card">
      <img src={image} alt={title} className="continue-poster" />

      <div className="continue-info">
        <span className="movie-title">{title}</span>
        <span className="movie-rating">⭐ {rating}</span>
      </div>

      <div className="card-buttons">
        {trailer && <button onClick={() => onPlay(trailer)}>▶</button>}
        <button onClick={handleUpdateClick}>Edit</button>
        <button onClick={() => onDelete(id)}>Delete</button>
      </div>
    </div>
  );
}

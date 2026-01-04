import React, { useRef, useState } from "react";
import MovieCard from "./MovieCard";
import MovieDetail from "./MovieDetail";
import "../style/MovieRow.css";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function MovieRow({ title, movies, onDelete, onUpdate }) {
  const rowRef = useRef(null);
  const [selectedMovie, setSelectedMovie] = useState(null);

  return (
    <>
      <div className="movie-row">
        <h2 className="movie-row-title">{title}</h2>

        <div className="movie-row-wrapper">
          <button
            className="slide-btn left"
            onClick={() =>
              rowRef.current.scrollBy({ left: -300, behavior: "smooth" })
            }
          >
            <ChevronLeft size={30} color="white" />
          </button>

          <div className="movie-row-container" ref={rowRef}>
            {movies.map((movie) => (
              <MovieCard
                key={movie.id}
                id={movie.id}
                image={movie.image}
                title={movie.title}
                badge={movie.badge}
                age={movie.age}
                episodes={movie.episodes}
                onOpen={() => setSelectedMovie(movie)}
                onDelete={onDelete}
                onUpdate={onUpdate}
              />
            ))}
          </div>

          <button
            className="slide-btn right"
            onClick={() =>
              rowRef.current.scrollBy({ left: 300, behavior: "smooth" })
            }
          >
            <ChevronRight size={30} color="white" />
          </button>
        </div>
      </div>

      <MovieDetail
        movie={selectedMovie}
        onClose={() => setSelectedMovie(null)}
      />
    </>
  );
}

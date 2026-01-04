import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import MovieRow from "../components/MovieRow";
import ContinueWatchSection from "../components/ContinueWatchSection";
import Footer from "../components/Footer";

import {
  fetchContinue,
  fetchTop,
  fetchTrending,
  fetchNew,
  createContinue,
  deleteContinue,
  updateContinue,
} from "../api/api";

export default function Home() {
  const [continueMovies, setContinueMovies] = useState([]);
  const [topMovies, setTopMovies] = useState([]);
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [newMovies, setNewMovies] = useState([]);

  useEffect(() => {
    fetchContinue().then(setContinueMovies);
    fetchTop().then(setTopMovies);
    fetchTrending().then(setTrendingMovies);
    fetchNew().then(setNewMovies);
  }, []);

  const handleAddContinue = async () => {
    const newMovie = await createContinue({
      title: "TEST MOVIE",
      image:
        "https://media.themoviedb.org/t/p/w600_and_h900_face/r2J02Z2OpNTctfOSN1Ydgii51I3.jpg",
      rating: "4.5/5",
      progress: 10,
      trailer: "https://www.youtube.com/embed/d96cjJhvlMA",
    });

    setContinueMovies((prev) => [...prev, newMovie]);
  };

  const handleDeleteContinue = async (id) => {
    await deleteContinue(id);
    setContinueMovies((prev) => prev.filter((m) => m.id !== id));
  };

  const handleUpdateContinue = async (id, data) => {
    const updated = await updateContinue(id, data);
    setContinueMovies((prev) =>
      prev.map((m) => (m.id === id ? updated : m))
    );
  };

  return (
    <main className="main-container">
      <Navbar />
      <Hero />

      <button style={{ margin: 20 }} onClick={handleAddContinue}>
        + Add Continue Watching
      </button>

      <ContinueWatchSection
        title="Melanjutkan Tonton Film"
        movies={continueMovies}
        onDelete={handleDeleteContinue}
        onUpdate={handleUpdateContinue}
      />

      <MovieRow title="Top Rating" movies={topMovies} />
      <MovieRow title="Trending" movies={trendingMovies} />
      <MovieRow title="Rilis Baru" movies={newMovies} />

      <Footer />
    </main>
  );
}

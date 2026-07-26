import {useState} from "react";
import Header from "../../components/Header";
import Hero from "../../components/Hero"
import MovieCarousel from "../../components/MovieCarousel";
import MovieCard from "../../components/MovieCard";
import GenreFilters from "../../components/GenreFilters";
import { movies, GENRES } from "../../data/default_movies";

const Home = () => {

  const [activeGenre, setActiveGenre] = useState("All");

  const filteredMovies = activeGenre === "All" ? movies : movies.filter(
        movie => movie.genre === activeGenre
  );

  const trendingMovies = [...movies]
  .sort((a, b) => Number(b.rating) - Number(a.rating))
  .slice(0, 16);

  const freshReleaseMovies = movies
  .filter(movie => movie.year >= 2015)
  .slice(0, 16);


  return (
    <div className="home-page">
      <Header />
      <Hero/>
      <MovieCarousel
        title="Trending Now"
        movies={trendingMovies}
        direction="left"
      />
      <MovieCarousel
        title="Fresh Releases"
        movies={freshReleaseMovies}
        direction="right"
      />
      <GenreFilters
        genres={GENRES}
        activeGenre={activeGenre}
        onChangeGenre={setActiveGenre}
      />
      <MovieCard movies={filteredMovies} />
    </div>
  );
};

export default Home
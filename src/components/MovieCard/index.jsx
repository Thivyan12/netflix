import {Link} from "react-router-dom";
import {FaPlay, FaStar} from "react-icons/fa";

import "./index.css";

const MovieCard = (props) => {
  const {movies} = props
  if (movies.length === 0) {
    return (
      <div className="empty-state">
        No movies found for this genre.
      </div>
    );
  }

  return (
    <section className="movie-grid-section">
      <div className="movie-grid">
        {movies.map(movie => (
          <Link
            key={movie.id}
            to={`/movies/${movie.id}`}
            className="movie-card"
          >
          <div className="movie-poster-container">
            <img  
              src={movie.poster}
              alt={movie.title}
              className="movie-poster"
            />

          <div className="rating-badge">
            <FaStar />
            {Number(movie.rating).toFixed(1)}
          </div>

          <div className="movie-hover-overlay">
            <div className="play-button">
              <FaPlay />
            </div>
          </div>

          <div className="movie-info">
            <h3>{movie.title}</h3>

            <p>
              {movie.genre} · {movie.year} · {movie.duration}
            </p>
          </div>
      </div>
      </Link>
        ))}
      </div>
    </section>
  );
};

export default MovieCard;
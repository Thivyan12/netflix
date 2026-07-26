import {useNavigate, useParams, Navigate} from "react-router-dom";
import {FaStar} from "react-icons/fa";
import Header from "../../components/Header";
import {movies} from "../../data/default_movies";
import {useWatchLater} from "../../context/WatchLaterContext";

import "./index.css";

const MovieDetails = () => {
  const navigate = useNavigate();
  const {id} = useParams();

  const movie = movies.find(
    eachMovie => eachMovie.id === Number(id)
  );

  const {isInWatchLater, toggleWatchLater} = useWatchLater();

  if (!movie) {
    return <Navigate to="/not-found" replace />;
  }

  return (
    <div className="movie-details-page">
      <Header />

      <section
        className="details-hero"
        style={{
          backgroundImage: `url(${movie.backdrop})`,
        }}
      >
        <div className="details-overlay">

          <div className="details-container">

            <img
              src={movie.poster}
              alt={movie.title}
              className="details-poster"
            />

            <div className="details-content">

              <h1 className="details-title">
                {movie.title}
              </h1>

              <div className="details-meta">

                <span className="genre-tag">
                  {movie.genre}
                </span>

                <span>{movie.year}</span>

                <span>{movie.duration}</span>

                <span className="rating">
                  <FaStar />
                  {Number(movie.rating).toFixed(1)}
                </span>

              </div>

              <p className="details-overview">
                {movie.overview}
              </p>

              <div className="details-actions">

                <button
                  className={`watchlater-btn ${
                    isInWatchLater(movie.id) ? "added" : ""
                    }`}
                    onClick={() => toggleWatchLater(movie)}
                >
                  {isInWatchLater(movie.id) ? "✓ Added to Watch Later" : "+ Watch Later"}
                </button>

                <button
                  type="button"
                  className="back-btn"
                  onClick={() => navigate(-1)}
                >
                  Go Back
                </button>

              </div>

            </div>

          </div>

        </div>
      </section>
    </div>
  );
};

export default MovieDetails;
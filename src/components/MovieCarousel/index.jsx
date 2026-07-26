import {Link} from "react-router-dom";
import "./index.css";

const MovieCarousel = ({title, movies, direction = "left"}) => {
  // Duplicate the array for infinite scrolling
  const carouselMovies = [...movies, ...movies];

  return (
    <section className="carousel-section">
      <h2 className="carousel-title">{title}</h2>

      <div className="carousel-wrapper">
        <div
          className={`carousel-track ${
            direction === "left"
              ? "scroll-left"
              : "scroll-right"
          }`}
        >
          {carouselMovies.map((movie, index) => (
            <Link
              key={`${movie.id}-${index}`}
              to={`/movies/${movie.id}`}
              className="carousel-item"
            >
              <img
                src={movie.poster}
                alt={movie.title}
                className="carousel-poster"
              />

              <div className="carousel-overlay">
                <h3>{movie.title}</h3>

                <p>
                  {movie.genre} • {Number(movie.rating).toFixed(1)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MovieCarousel;
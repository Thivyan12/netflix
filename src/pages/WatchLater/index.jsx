import {Link} from "react-router-dom";

import Header from "../../components/Header";
import MovieCard from "../../components/MovieCard";

import {useWatchLater} from "../../context/WatchLaterContext";

import "./index.css";

const WatchLater = () => {
  const {watchLater} = useWatchLater();

  return (
    <>
      <Header />

      <div className="watchlater-page">

        <h1 className="watchlater-title">
          Watch Later
        </h1>

        {watchLater.length === 0 ? (
          <div className="watchlater-empty">

            <p>
              Your Watch Later list is empty.
            </p>

            <Link
              to="/"
              className="browse-btn"
            >
              Browse Movies
            </Link>

          </div>
        ) : (
          <MovieCard movies={watchLater} />
        )}

      </div>
    </>
  );
};

export default WatchLater;
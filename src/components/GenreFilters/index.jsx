import "./index.css";

const GenreFilters = ({
  genres,
  activeGenre,
  onChangeGenre,
}) => {
  return (
    <div className="genre-filter-container">
      {genres.map(genre => (
        <button
          key={genre}
          type="button"
          className={
            activeGenre === genre
              ? "genre-chip active-chip"
              : "genre-chip"
          }
          onClick={() => onChangeGenre(genre)}
        >
          {genre}
        </button>
      ))}
    </div>
  );
};

export default GenreFilters;
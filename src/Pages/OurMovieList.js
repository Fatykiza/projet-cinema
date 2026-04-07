import MovieElement from "../components/MovieElement";
import { useMovies } from "../components/CinemaContext";
import { useNavigate } from "react-router-dom";

function OurMovieList() {
  const { ourMovie, dispatch } = useMovies();
  const navigate = useNavigate();

  function handleDeleteMovie(index) {
    const updatedMovies = ourMovie.filter((_, i) => i !== index);
    dispatch({ type: "setOurMovie", payload: updatedMovies });
  }

  function handleDetailMovie(movie) {
    dispatch({ type: "setSelectMovie", payload: movie });
    navigate("/detailMovie");
  }

  return (
    <div className="our-movie">
      <ul className="list-movies">
        {ourMovie?.map((movie, i) => (
          <li>
            <MovieElement movie={movie} i={i} key={movie.imdbID} />
            <button className="btn" onClick={() => handleDeleteMovie(i)}>
              Delete
            </button>
            <button className="btn" onClick={() => handleDetailMovie(movie)}>
              Details
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default OurMovieList;

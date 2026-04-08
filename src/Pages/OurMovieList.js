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
    <div className="">
      <ul className="grid grid-cols-6 grid-rows-auto justify-center mx-[20px] my-[20px] items-start gap-[10px]">
        {ourMovie?.map((movie, i) => (
          <li>
            <MovieElement movie={movie} i={i} key={movie.imdbID} />
            <button className="border-2 border-white bg-white/20 text-white-500 pt-[5px] pb-[5px] pr-[13px] pl-[13px] text-[17px] rounded-[20px] cursor-pointer mt-[10px] mr-[10px]" 
              onClick={() => handleDeleteMovie(i)}>
              Delete
            </button>
            <button className="border-2 border-white bg-white/20 text-white-500 pt-[5px] pb-[5px] pr-[13px] pl-[13px] text-[17px] rounded-[20px] cursor-pointer mt-[10px] mr-[10px]" 
              onClick={() => handleDetailMovie(movie)}>
              Details
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default OurMovieList;

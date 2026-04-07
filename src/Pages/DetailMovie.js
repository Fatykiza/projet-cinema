import { useEffect, useState } from "react";
import SvgEtoile from "../components/SvgEtoile";
import { useMovies } from "../components/CinemaContext";
import { useNavigate } from "react-router-dom";

function DetailMovie() {
  const [detail, setDetail] = useState({});
  const [rating, setRating] = useState(0);
  const { selectMovie, KEY,ourMovie,dispatch} = useMovies();
  const movie = selectMovie;
  const navigate = useNavigate();

  function handleRating(value){
    setRating(value);
    const updatedMovies = ourMovie.map(m=> m.imdbID === movie.imdbID
      ?{...m, note: value}
      :m
    );
    dispatch({type : "setOurMovie", payload : updatedMovies})
  }

  function handleGoRateMovie() {
    navigate("/rateMovie");
  }


  useEffect(
    function () {
      async function fetchData() {
        const res = await fetch(
          `http://www.omdbapi.com/?apikey=${KEY}&i=${movie.imdbID}`,
        );
        const data = await res.json();
        setDetail(data);
      }
      movie && fetchData();
    },
    [KEY, movie],
  );
  return (
   <>
      <div className="detailsMovie">
        <div className="movieImage">
          <div>
            <img src={detail.Poster} alt={detail.Title} />
          </div>
          <div>
            <h2>Rating of the movie : {detail.Title}</h2>
            <div className="etoile">
              {Array.from({ length: 5 }, (_, i) => (
                <SvgEtoile indexStar={i} onRating={handleRating} rating={rating} />
              ))}
            </div>
            {rating === 0 ? (
              <p>You need to rate this movie by clicking in stars </p>
            ) : (
              <p>
                {" "}
                You rated this movie {rating} stars, this gives to the movie
                score : {rating}/5{" "}
              </p>
            )}
          </div>
        </div>

        <h2>
          Casting: <span>{detail.Actors}</span>{" "}
        </h2>
        <h2>
          Award: <span>{detail.Awards}</span>{" "}
        </h2>
        <h2>
          BoxOffice: <span>{detail.BoxOffice}</span>{" "}
        </h2>
        <h2>
          Country: <span>{detail.Country}</span>{" "}
        </h2>
        <h2>
          Genre: <span>{detail.Genre}</span>{" "}
        </h2>
        <h2>Synopsis:</h2>
        <p> {detail.Plot}</p>
      </div>
      <button className="btn-rate" onClick={() =>{handleGoRateMovie()}}> Get rated</button>
  </>
  );
}

export default DetailMovie;

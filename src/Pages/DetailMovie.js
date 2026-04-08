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
      <div className="py-[10px] px-[20px] ml-[20px] bg-white/15 border-[5px] border-white/7 rounded-[20px] w-[40%] font-poppins mt-[20px] mr-[10px]">
        <div className="w-full flex justify-around border-b-2 border-white mb-[10px]">
          <div className="w-[50%]">
            <img src={detail.Poster} alt={detail.Title} className="w-[150px] mb-[10px] border-[2px] border-white/7 rounded-[20px]" />
          </div>
          <div>
            <h2 className="text-lg font-bold font-jetbrains mb-0 ml-[12px]">Rating of the movie : {detail.Title}</h2>
            <div className="flex ml-[10px] mt-[15px]">
              {Array.from({ length: 5 }, (_, i) => (
                <SvgEtoile indexStar={i} onRating={handleRating} rating={rating} />
              ))}
            </div>
            {rating === 0 ? (
              <p className="text-sm italic font-jetbrains ml-[10px] mt-[15px]">You need to rate this movie by clicking in stars </p>
            ) : (
              <p className="text-sm italic font-jetbrains ml-[10px] mt-[15px]">
                {" "}
                You rated this movie {rating} stars, this gives to the movie
                score : {rating}/5{" "}
              </p>
            )}
          </div>
        </div>

        <h2 className="text-sm font-medium mb-[15px]">
          Casting: <span className="font-jetbrains">{detail.Actors}</span>{" "}
        </h2>
        <h2 className="text-sm font-medium mb-[15px]">
          Award: <span className="font-jetbrains">{detail.Awards}</span>{" "}
        </h2>
        <h2 className="text-sm font-medium mb-[15px]">
          BoxOffice: <span className="font-jetbrains">{detail.BoxOffice}</span>{" "}
        </h2>
        <h2 className="text-sm font-medium mb-[15px]">
          Country: <span className="font-jetbrains">{detail.Country}</span>{" "}
        </h2>
        <h2 className="text-sm font-medium mb-[15px]">
          Genre: <span className="font-jetbrains">{detail.Genre}</span>{" "}
        </h2>
        <h2 className="text-lg font-bold font-jetbrains mb-0">Synopsis:</h2>
        <p className="text-sm italic font-jetbrains m-0"> {detail.Plot}</p>
      </div>
      <button className="border-[2px] border-white/13 bg-white/20 text-white py-[5px] px-[13px] text-[17px] rounded-[20px] cursor-pointer h-fit mt-[40px] mr-[40px]" 
        onClick={() =>{handleGoRateMovie()}}> Get rated</button>
  </>
  );
}

export default DetailMovie;

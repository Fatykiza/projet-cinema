import { useEffect, useState } from "react";
import MovieElement from "./MovieElement";
import Button from "./Button";
import { useMovies } from "./CinemaContext";

function OurMovieList() {
  const {movieItem, dispatch} = useMovies();
  const [ourMovie, setOurMovie] = useState([]);

  useEffect(function(){
    if (!movieItem || Object.keys(movieItem).length !== 0 && ourMovie.every(movie =>movie.imdbID !== movieItem.imdbID))setOurMovie([...ourMovie, movieItem])
  }, [movieItem])

  function handleDeleteMovie(index){
      setOurMovie(ourMovie.filter((movie, i, arr ) =>movie.imdbID !== arr[index].imdbID));
      dispatch({type : "setIsOpenDetail", payload : false});
  }

  function handleDetailMovie(index){
    const {Title} = ourMovie[index];
    dispatch({type : "setDetailTitle", payload: Title})
    dispatch({type : "setIsOpenDetail", payload : true}); 
  }

  return (
    <ul className="list-movies">
      {ourMovie?.map((movie,i) => (
          <li style={{display : "flex", gap : "20px" ,width : "100%", borderBottom : "2px solid #fff"}}>  
             <MovieElement movie={movie} i={i} key={movie.imdbID} />
             <Button handleEvent={handleDeleteMovie} i={i}>Delete</Button>
             <Button handleEvent={handleDetailMovie} i={i}>Details</Button>
          </li>
      ))}
    </ul>
  );
}
export default OurMovieList;
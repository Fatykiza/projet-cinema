

function MovieElement({movie, i}){
  return(
    <>
        <div>
         <img
           src={movie.Poster} alt={movie.Title} />
        </div>
        <div className="movie-element">
          <h3 style={{margin : "0px",fontSize : "14px"}}> {movie.Title} </h3>
          <p style={{fontSize : "12px",marginTop : 0, marginBottom : 0}}> Year of release : {movie.Year}</p>
          <p style={{fontSize : "12px", marginTop : 0}}>Type : {movie.Type} </p>
        </div>
    </>
  )
}

export default MovieElement;

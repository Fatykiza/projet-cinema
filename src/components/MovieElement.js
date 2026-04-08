

function MovieElement({movie, i}){
  return(
    <>
        <div>
         <img className="w-[150px] h-[170px]"
           src={movie.Poster} alt={movie.Title} />
        </div>
        <div className="w-[190px]">
          <h3 className="m-0 text-[14px]"> {movie.Title} </h3>
          <p className="text-[12px] mt-0 mb-0"> Year of release : {movie.Year}</p>
          <p className="text-[12px] mt-0">Type : {movie.Type} </p>
        </div>
    </>
  )
}

export default MovieElement;

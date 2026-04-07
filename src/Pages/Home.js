import { useNavigate } from "react-router-dom";
import image1 from "../Image/image1.jpg";
import image2 from "../Image/image2.jpg";
import image3 from "../Image/image3.jpg";
import image4 from "../Image/image4.jpg";
import image5 from "../Image/image5.jpg";
import image6 from "../Image/image6.jpg";

function Home() {
  const navigate = useNavigate();
  const movies = [image1, image2, image3, image4, image5, image6];
  //quand on clique sur le bouton home, on nous amene vers home
  function handleGoMovie(e) {
    e.preventDefault();
    navigate("/movieList");
  }

  const moviesDuplicate = [...movies, ...movies];
  return (
    <div className="home">
      <div className="movie-text">
        <h1>Your Personal Movie Manager</h1>
        <p>
          Discover movies, save your favorites, check details, and give your own
          ratings
        </p>
        <button className="btn-home" onClick={handleGoMovie}>Get started</button>
      </div>
      <div className="images">
        <div className="marquee">
          <div className="marquee-content">
            {moviesDuplicate.map((img, index) => (
              <img key={index} src={img} alt="movie" className="movie-img" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;

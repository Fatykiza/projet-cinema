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
    <div className="flex gap-[10px] h-[88%] animate-fadeUp ">
      <div className="text-white-500 mt-[170px] ml-[20px] ">
        <h1 className= "text-[27px] font-semibold font-poppins">Your Personal Movie Manager</h1>
        <p className = "text-[17px] text-gray-500 mb-[20px] font-normal w-[80%]">
          Discover movies, save your favorites, check details, and give your own
          ratings
        </p>
        <button className="border-2 border-white-500 bg-white/15 text-white-500 py-[10px] px-[15px]  text-[17px] rounded-[20px] cursor-pointer "  onClick={handleGoMovie}>Get started</button>
      </div>
      <div className="w-[25%] overflow-hidden mt-[130px] mr-[80px] ">
        <div className="w-full relative overflow-hidden rounded-[30px]">
          <div className="flex w-max animate-marquee ">
            {moviesDuplicate.map((img, index) => (
              <img key={index} src={img} alt="movie" className="w-[180px] h-[250px] object-cover flex-shrink-0" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;

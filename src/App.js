import { BrowserRouter, Routes, Route } from "react-router-dom";
 import Header from "./components/Header";
import Main from "./components/Main";
import Home from "./Pages/Home";
import MovieList from "./Pages/MovieList";
import OurMovieList from "./Pages/OurMovieList";
import DetailMovie from "./Pages/DetailMovie";
import RateMovie from "./Pages/RateMovie";
import CinemaProvider from "./components/CinemaContext";


// pour que App reste propre et lisible,difficile a lire
function AppContent() {
  
  return (
    <div className="bg-black text-white font-poppins m-0 p-0 overflow-x-hidden min-h-screen">
      <Header /> 
      <Main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movieList" element={<MovieList  />} />
          <Route path="/ourMovieList" element={<OurMovieList/>} />
          <Route path="/detailMovie" element={<DetailMovie/>} />
          <Route path="/rateMovie" element={<RateMovie />} />
        </Routes>
      </Main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <CinemaProvider>
        <AppContent />
      </CinemaProvider>
    </BrowserRouter>
  );
}

export default App;

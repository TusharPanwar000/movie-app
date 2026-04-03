import {Link} from "react-router-dom";  

import MovieCard from "./MovieCard";


  const movies = [
    { id: 1, movieName: "Pusha 2", year: 2018, director: "Sanjay Leela Bansali"},
    { id: 2, movieName: "KGF", year: 2017, director: "Prashanth Neel"},
    { id: 3, movieName: "Animal", year: 2023, director: "Sanjay Leela Bansali"},
    { id: 4, movieName: "Rowday Rathor", year: 2022, director: "Tushar Panwar"},
  ];

  function Home(){
    return (
      <div>
        <h1>Movies List</h1>
        {movies.map((movie) => (
        <Link to ={`/movie/${movie.id}`} key={movie.id}>
          <MovieCard
            movieName={movie.movieName}
            year={movie.year}
            director={movie.director} 
          />
        </Link>
        ))}
      </div>
    )
  }




export default Home;
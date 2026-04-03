import { useParams } from "react-router-dom";

 const movies = [
    { id: 1, movieName: "Pusha 2", year: 2018, director: "Sanjay Leela Bansali"},
    { id: 2, movieName: "KGF", year: 2017, director: "Prashanth Neel"},
    { id: 3, movieName: "Animal", year: 2023, director: "Sanjay Leela Bansali"},
    { id: 4, movieName: "Rowday Rathor", year: 2022, director: "Tushar Panwar"},
  ];

  function MovieDetail() {
    const {id} = useParams();
    const movie = movies.find(m => m.id === Number(id));

    return (
      <div>
        <h1>{movie.movieName}</h1>
        <h3>Year: {movie.year}</h3>
        <p>{movie.director}</p>
      </div>
    )
  }

  export default MovieDetail;
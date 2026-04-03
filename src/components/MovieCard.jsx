function MovieCard({movieName, year, director}){
  return (
    <div>
      <h3>{movieName}</h3>
      <h4>{year}</h4>
      <p>{`Director of movie is ${director}`}</p>
    </div>
  )
}

export default MovieCard; 
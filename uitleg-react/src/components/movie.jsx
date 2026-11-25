const Movie = ({Title, author}) => {
    return (
        <section className="movieCard">
        <h2>{Title}</h2>
        <h3>{author}</h3>
        </section>
      );
}
 
export default Movie;
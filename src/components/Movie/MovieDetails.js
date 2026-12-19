
export default function MovieDetails({ movie }) {

    return (
        <div className="movie-details">

            <p>Genre: {movie.genre}</p>

            <p>Director: {movie.rejissor}</p>

            {
                movie.imdb ? (
                    <p>IMDb: ⭐ {movie.imdb}</p>
                ) : (
                    <p>IMDb rating not available</p>
                )
            }

            {
                movie.finance ? (
                    <p>Finance: ${movie.finance}</p>
                ) : (
                    <p>Finance information not available</p>
                )
            }

            <p>
                {movie.description
                    ? movie.description
                    : "Description not available"}
            </p>

        </div>
    );
}

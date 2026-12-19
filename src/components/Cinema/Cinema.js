
import CinemaInfo from "./CinemaInfo";
import MovieList from "../Movie/MovieList";
import ReviewList from "../Review/ReviewList";

export default function Cinema({ cinema }) {

    return (
        <div className="cinema-container">

            <CinemaInfo cinema={cinema} />

            <MovieList movies={cinema.movies} />

            <ReviewList reviews={cinema.reviews} />

        </div>
    );
}


import "./Review.css";

export default function Review({ review }) {

    return (
        <div className="review-card">

            <h3>{review.username}</h3>

            <p>{review.comment}</p>

        </div>
    );
}

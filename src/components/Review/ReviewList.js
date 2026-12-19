
import Review from "./Review";

export default function ReviewList({ reviews }) {

    if (reviews.length === 0) {
        return <h2>No reviews yet!</h2>;
    }

    return (
        <div className="review-list">

            <h2>Customer Reviews</h2>

            {
                reviews.map((review) => (
                    <Review
                        key={review.id}
                        review={review}
                    />
                ))
            }

        </div>
    );
}

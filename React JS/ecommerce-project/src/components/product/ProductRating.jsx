function ProductRating({ reviews = false }) {
    return (
        <div className="product-ratting">
            <ul>
                {[1, 2, 3, 4, 5].map((star) => (
                    <li key={star}>
                        <a href="#reviews">
                            <i className="bi bi-star-fill"></i>
                        </a>
                    </li>
                ))}

                {reviews && (
                    <li className="review-total">
                        <a href="#reviews">( 95 Reviews )</a>
                    </li>
                )}
            </ul>
        </div>
    );
}

export default ProductRating;
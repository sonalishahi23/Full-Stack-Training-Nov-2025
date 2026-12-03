import { Row, Col, Form, Button } from "react-bootstrap";
import ProductRating from "./ProductRating";

function ProductReviews() {
    const reviews = [
        { id: 1, image: "1.jpg", date: "September 3, 2020" },
        { id: 2, image: "3.jpg", date: "September 2, 2020" },
        { id: 3, image: "2.jpg", date: "September 2, 2020" },
    ];

    return (
        <div className="ltn__shop-details-tab-content-inner">
            <div className="customer-reviews-head text-center">
                <h4 className="title-2">Customer Reviews</h4>
                <ProductRating reviews />
            </div>

            <hr />

            <Row>
                <Col lg={7}>
                    <div className="ltn__comment-area mb-30">
                        <div className="ltn__comment-inner">
                            <ul>
                                {reviews.map((review) => (
                                    <li key={review.id}>
                                        <div className="ltn__comment-item clearfix">
                                            <div className="ltn__commenter-img">
                                                <img
                                                    src={`/img/testimonial/${review.image}`}
                                                    alt="Customer"
                                                />
                                            </div>

                                            <div className="ltn__commenter-comment">
                                                <h6>
                                                    <a href="#customer">Adam Smit</a>
                                                </h6>

                                                <ProductRating />

                                                <p>
                                                    Lorem ipsum dolor sit amet,
                                                    consectetur adipisicing elit.
                                                    Doloribus, omnis fugit corporis
                                                    iste magnam ratione.
                                                </p>

                                                <span className="ltn__comment-reply-btn">
                                                    {review.date}
                                                </span>
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </Col>

                <Col lg={5}>
                    <div className="ltn__comment-reply-area ltn__form-box mb-60">
                        <Form onSubmit={(e) => e.preventDefault()}>
                            <h4 className="title-2">Add a Review</h4>

                            <div className="mb-30">
                                <h6>Your Ratings:</h6>
                                <ProductRating />
                            </div>

                            <Form.Group className="input-item input-item-textarea ltn__custom-icon mb-3">
                                <Form.Control
                                    as="textarea"
                                    rows={4}
                                    placeholder="Type your comments...."
                                />
                            </Form.Group>

                            <Form.Group className="input-item input-item-name ltn__custom-icon mb-3">
                                <Form.Control
                                    type="text"
                                    placeholder="Type your name...."
                                />
                            </Form.Group>

                            <Form.Group className="input-item input-item-email ltn__custom-icon mb-3">
                                <Form.Control
                                    type="email"
                                    placeholder="Type your email...."
                                />
                            </Form.Group>

                            <Form.Check
                                type="checkbox"
                                label="Save my name and email in this browser for the next time I comment."
                                className="mb-3"
                            />

                            <div className="btn-wrapper">
                                <Button
                                    type="submit"
                                    className="btn theme-btn-1 btn-effect-1 text-uppercase"
                                >
                                    Submit
                                </Button>
                            </div>
                        </Form>
                    </div>
                </Col>
            </Row>
        </div>
    );
}

export default ProductReviews;
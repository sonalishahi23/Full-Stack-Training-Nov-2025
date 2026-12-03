
import { Modal, Row, Col, Button } from "react-bootstrap";

function QuickViewModal({
    show,
    onHide,
    product,
    onAddToCart,
    onWishlist,
}) {
    if (!product) return null;

    const colors = [
        { name: "theme", color: "#e55480" },
        { name: "green", color: "#80b918" },
        { name: "blue", color: "#2196f3" },
        { name: "white", color: "#ffffff" },
        { name: "red", color: "#ff0000" },
        { name: "yellow", color: "#ffc107" },
    ];

    const sizes = ["S", "M", "L", "XL", "XXL"];

    return (
        <Modal
            show={show}
            onHide={onHide}
            centered
            size="xl"
            dialogClassName="quick-view-modal"
        >
            <button
                type="button"
                className="quick-view-close"
                onClick={onHide}
            >
                <i className="bi bi-x-lg"></i>
            </button>

            <Modal.Body>
                <Row className="align-items-center">
                    <Col lg={6}>
                        <div className="quick-view-image">
                            <img
                                src={`/img/product/${product.image}`}
                                alt={product.name}
                            />
                        </div>
                    </Col>

                    <Col lg={6}>
                        <div className="quick-view-details">
                            <h2 className="quick-view-title">
                                {product.name}
                            </h2>

                            <div className="quick-view-price">
                                <span>{product.price}</span>

                                {product.oldPrice && (
                                    <del>{product.oldPrice}</del>
                                )}


                                <div className="quick-view-rating">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <i className="bi bi-star" key={star}></i>
                                    ))}
                                    <span>( 95 Reviews )</span>
                                </div>
                            </div>

                            <p className="quick-view-description">
                                Lorem ipsum dolor sit amet, consectetur
                                adipisicing elit. Dignissimos repellendus
                                repudiandae incidunt quidem pariatur expedita,
                                quo quis modi tempore non.
                            </p>

                            <div className="quick-view-option">
                                <h6>Color</h6>

                                <div className="quick-view-colors">
                                    {colors.map((color) => (
                                        <button
                                            key={color.name}
                                            type="button"
                                            style={{
                                                backgroundColor: color.color,
                                                cursor: "default",
                                            }}
                                            title={color.name}
                                            disabled
                                        />
                                    ))}
                                </div>
                            </div>

                            <div className="quick-view-option">
                                <h6>Size</h6>

                                <div className="quick-view-sizes">
                                    {sizes.map((size) => (
                                        <button
                                            key={size}
                                            type="button"
                                            onClick={(e) => e.preventDefault()}
                                            style={{ cursor: "default" }}
                                            disabled
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="quick-view-actions">
                                <div className="quick-view-quantity">
                                    <button type="button" disabled>-</button>
                                    <span>01</span>
                                    <button type="button" disabled>+</button>
                                </div>

                                <Button
                                    className="theme-btn-1 btn btn-effect-1 d-add-to-cart quick-view-cart-btn"
                                    onClick={onAddToCart}
                                >
                                    ADD TO CART
                                </Button>

                                <button
                                    type="button"
                                    className="quick-view-wishlist"
                                    title="Add to Wishlist"
                                    onClick={onWishlist}
                                >
                                    <i className="bi bi-heart"></i>
                                </button>
                            </div>

                            <div className="quick-view-share">
                                <strong>Share:</strong>
                                <a href="#facebook">
                                    <i className="bi bi-facebook"></i>
                                </a>
                                <a href="#twitter">
                                    <i className="bi bi-twitter"></i>
                                </a>
                                <a href="#pinterest">
                                    <i className="bi bi-pinterest"></i>
                                </a>
                                <a href="#instagram">
                                    <i className="bi bi-instagram"></i>
                                </a>
                            </div>
                        </div>
                    </Col>
                </Row>
            </Modal.Body>
        </Modal >
    );
}

export default QuickViewModal;

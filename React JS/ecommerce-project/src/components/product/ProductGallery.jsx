import { useRef } from "react";
import { Row, Col } from "react-bootstrap";

const productImages = [
    "1 copy.png",
    "2 copy.png",
    "3 copy.png",
    "4 copy.png",
    "5 copy.png",
    "6 copy.png",
    "7 copy.png",
];

function ProductGallery({ selectedImage, setSelectedImage }) {
    const thumbnailRef = useRef(null);

    const scrollThumbnails = (direction) => {
        if (thumbnailRef.current) {
            thumbnailRef.current.scrollBy({
                top: direction * 180,
                behavior: "smooth",
            });
        }
    };

    return (
        <div className="ltn__shop-details-img-gallery ltn__shop-details-img-gallery-2">
            <Row>
                <Col xs={3}>
                    <div className="product-thumbnail-wrapper">
                        <button
                            type="button"
                            className="thumbnail-scroll-btn"
                            onClick={() => scrollThumbnails(-1)}
                        >
                            <i className="bi bi-chevron-up"></i>
                        </button>

                        <div
                            className="ltn__shop-details-small-img"
                            ref={thumbnailRef}
                        >
                            {productImages.map((image) => (
                                <div
                                    className={`single-small-img ${
                                        selectedImage === image ? "active" : ""
                                    }`}
                                    key={image}
                                    onClick={() => setSelectedImage(image)}
                                >
                                    <img
                                        src={`/img/product/${image}`}
                                        alt="Product thumbnail"
                                    />
                                </div>
                            ))}
                        </div>

                        <button
                            type="button"
                            className="thumbnail-scroll-btn"
                            onClick={() => scrollThumbnails(1)}
                        >
                            <i className="bi bi-chevron-down"></i>
                        </button>
                    </div>
                </Col>

                <Col xs={9}>
                    <div className="ltn__shop-details-large-img">
                        <div className="single-large-img">
                            <img
                                src={`/img/product/${selectedImage}`}
                                alt="Pink Flower Tree"
                            />
                        </div>
                    </div>
                </Col>
            </Row>
        </div>
    );
}

export default ProductGallery;
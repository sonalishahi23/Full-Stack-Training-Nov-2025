
import { Button } from "react-bootstrap";
import ProductRating from "./ProductRating";

function ProductInformation({
    quantity,
    handleAddToCart,
    handleWishlist,
}) {
    const colors = [
        { name: "theme", className: "theme" },
        { name: "green", className: "green-2" },
        { name: "blue", className: "blue-2" },
        { name: "white", className: "white" },
        { name: "red", className: "red" },
        { name: "yellow", className: "yellow" },
    ];

    const sizes = ["S", "M", "L", "XL", "XXL"];

    return (
        <div className="modal-product-info shop-details-info pl-0">
            <h3>Pink Flower Tree Red</h3>

            <div className="product-price-ratting mb-20">
                <ul>
                    <li>
                        <div className="product-price">
                            <span>$49.00</span>
                            <del>$65.00</del>
                        </div>
                    </li>
                    <li>
                        <ProductRating reviews />
                    </li>
                </ul>
            </div>

            <div className="modal-product-brief">
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                    Dignissimos repellendus repudiandae incidunt quidem
                    pariatur expedita, quo quis modi tempore non.
                </p>
            </div>

            <div className="modal-product-meta ltn__product-details-menu-1 mb-20">
                <ul>
                    <li>
                        <div className="ltn__color-widget clearfix">
                            <strong className="d-meta-title">Color</strong>
                            <ul>
                                {colors.map((color) => (
                                    <li key={color.name} className={color.className}>
                                        <span title={color.name}></span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </li>

                    <li>
                        <div className="ltn__size-widget clearfix mt-25">
                            <strong className="d-meta-title">Size</strong>
                            <ul>
                                {sizes.map((size) => (
                                    <li key={size}>
                                        <a
                                            href="#size"
                                            onClick={(e) => e.preventDefault()}
                                            style={{ cursor: "default" }}
                                        >
                                            {size}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </li>
                </ul>
            </div>

            <div className="ltn__product-details-menu-2 product-cart-wishlist-btn mb-30">
                <ul>
                    <li>
                        <div className="product-detail-quantity">
                            <button type="button" disabled>-</button>
                            <span>{String(quantity).padStart(2, "0")}</span>
                            <button type="button" disabled>+</button>
                        </div>
                    </li>

                    <li>
                        <Button
                            className="theme-btn-1 btn btn-effect-1 d-add-to-cart"
                            onClick={handleAddToCart}
                        >
                            ADD TO CART
                        </Button>
                    </li>

                    <li>
                        <button
                            type="button"
                            className="product-detail-wishlist"
                            onClick={handleWishlist}
                            title="Add to Wishlist"
                        >
                            <i className="bi bi-heart"></i>
                        </button>
                    </li>
                </ul>
            </div>

            <div className="ltn__social-media mb-30">
                <ul>
                    <li className="d-meta-title">Share:</li>
                    <li><a href="#facebook"><i className="bi bi-facebook"></i></a></li>
                    <li><a href="#twitter"><i className="bi bi-twitter-x"></i></a></li>
                    <li><a href="#pinterest"><i className="bi bi-pinterest"></i></a></li>
                    <li><a href="#instagram"><i className="bi bi-instagram"></i></a></li>
                </ul>
            </div>

            <div className="modal-product-meta ltn__product-details-menu-1 mb-30">
                <ul>
                    <li><strong>SKU:</strong> <span>12345</span></li>
                    <li>
                        <strong>Categories:</strong>
                        <span><a href="#flower">Flower</a></span>
                    </li>
                    <li>
                        <strong>Tags:</strong>
                        <span>
                            <a href="#love">Love</a>
                            <a href="#flower">Flower</a>
                            <a href="#heart">Heart</a>
                        </span>
                    </li>
                </ul>
            </div>
        </div>
    );
}

export default ProductInformation;

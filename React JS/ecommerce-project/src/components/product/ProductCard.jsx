
import { Link } from "react-router";
import ProductRating from "./ProductRating";

function ProductCard({ product, onQuickView, onAddToCart }) {
    return (
        <div className="ltn__product-item ltn__product-item-4">
            <div className="product-img">
                <Link to="/product-details">
                    <img
                        src={`/img/product/${product.image}`}
                        alt={product.name}
                    />
                </Link>

                <div className="product-badge">
                    <ul>
                        <li className={product.badgeClass}>
                            {product.badge}
                        </li>
                    </ul>
                </div>

                <div className="related-product-actions">
                    <button
                        type="button"
                        title="Quick View"
                        onClick={() => onQuickView(product)}
                    >
                        <i className="icon-magnifier"></i>
                    </button>

                    <button
                        type="button"
                        title="Add to Cart"
                        onClick={() => onAddToCart(product)}
                    >
                        ADD TO CART
                    </button>

                    <button
                        type="button"
                        title="Compare"
                        onClick={() => onQuickView(product)}
                    >
                        <i className="icon-shuffle"></i>
                    </button>
                </div>
            </div>

            <div className="product-info">
                <ProductRating />

                <h2 className="product-title">
                    <Link to="/product-details">
                        {product.name}
                    </Link>
                </h2>

                <div className="product-price">
                    <span>{product.price}</span>
                    {product.oldPrice && (
                        <del>{product.oldPrice}</del>
                    )}
                </div>
            </div>
        </div>
    );
}

export default ProductCard;

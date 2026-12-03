import { useState } from "react";
import { Container, Row, Col, Modal, Button } from "react-bootstrap";
import { Link } from "react-router";
import { toast } from "react-toastify";
import ShopSidebar from "../../components/ShopSidebar";
import BrandLogoArea from "../../components/common/BrandLogoArea";
import QuickViewModal from "../../components/QuickViewModal";

const products = [
    { id: 1, image: "2 copy.png", name: "Premium Joyful", price: 16, badge: "Hot", badgeClass: "badge-1" },
    { id: 2, image: "1 copy.png", name: "Pink Flower Tree", price: 49, oldPrice: 65, badge: "10%", badgeClass: "badge-2" },
    { id: 3, image: "4 copy.png", name: "Red Rose Bouquet", price: 16, badge: "Hot", badgeClass: "badge-1" },
    { id: 4, image: "6 copy.png", name: "Pink Flower Tree", price: 22, oldPrice: 25, badge: "10%", badgeClass: "badge-2" },
    { id: 5, image: "7 copy.png", name: "Red Rose Bouquet", price: 16, badge: "Hot", badgeClass: "badge-1" },
    { id: 6, image: "8 copy.png", name: "Pink Flower Tree", price: 18, oldPrice: 21, badge: "10%", badgeClass: "badge-2" },
    { id: 7, image: "4 copy.png", name: "Premium Joyful", price: 16, badge: "Hot", badgeClass: "badge-1" },
    { id: 8, image: "1 copy.png", name: "Pink Flower Tree", price: 18, oldPrice: 21, badge: "10%", badgeClass: "badge-2" },
    { id: 9, image: "5 copy.png", name: "Red Rose Bouquet", price: 16, badge: "Hot", badgeClass: "badge-1" }
];

const colors = [
    { name: "Pink", value: "#e55480" },
    { name: "Green", value: "#91bd55" },
    { name: "Purple", value: "#7560c5" },
    { name: "White", value: "#ffffff" },
    { name: "Red", value: "#ff0000" },
    { name: "Yellow", value: "#ffff00" }
];

const sizes = ["S", "M", "L", "XL", "XXL"];


function ShopProductCard({ product, listView, onQuickView }) {

    const openPopup = (e) => {
        e.preventDefault();
        onQuickView(product);
    };

    const handleWishlist = (e) => {
        e.preventDefault();
        toast.success(`${product.name} added to wishlist!`);
    };

    return (
        <Col xl={listView ? 12 : 4} sm={listView ? 12 : 6} xs={12}>

            <div className={`ltn__product-item ${listView ? "" : "text-center"}`}>

                
                <div className="product-img">

                    <a href="#quick-view" onClick={openPopup}>
                        <img
                            src={`/img/product/${product.image}`}
                            alt={product.name}
                        />
                    </a>

                    {product.badge && (
                        <div className="product-badge">
                            <ul>
                                <li className={product.badgeClass}>
                                    {product.badge}
                                </li>
                            </ul>
                        </div>
                    )}

                    
                    <div className="product-hover-action product-hover-action-2">
                        <ul>

                            {/* QUICK VIEW */}
                            <li>
                                <a
                                    href="#quick-view"
                                    title="Quick View"
                                    onClick={openPopup}
                                >
                                    <i className="icon-magnifier"></i>
                                </a>
                            </li>

                            {/* ADD TO CART */}
                            <li className="add-to-cart">
                                <a
                                    href="#quick-view"
                                    title="Add to Cart"
                                    onClick={openPopup}
                                >
                                    <span className="cart-text d-none d-xl-block">
                                        Add to Cart
                                    </span>

                                    <span className="d-block d-xl-none">
                                        <i className="icon-handbag"></i>
                                    </span>
                                </a>
                            </li>



                            {/* COMPARE */}
                            <li>
                                <a
                                    href="#compare"
                                    title="Compare"
                                    onClick={openPopup}
                                >
                                    <i className="icon-shuffle"></i>
                                </a>
                            </li>

                        </ul>
                    </div>

                </div>
                


                {/* PRODUCT INFO */}
                <div className="product-info">

                    <h2 className="product-title">
                        <a href="#quick-view" onClick={openPopup}>
                            {product.name}
                        </a>
                    </h2>

                    <div className="product-price">
                        <span>${product.price.toFixed(2)}</span>

                        {product.oldPrice && (
                            <del>${product.oldPrice.toFixed(2)}</del>
                        )}
                    </div>

                    {listView && (
                        <>
                            <div className="product-ratting">
                                <ul>
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <li key={star}>
                                            <i className="icon-star"></i>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="product-brief">
                                <p>
                                    Lorem ipsum dolor sit amet, consectetur
                                    adipisicing elit. Recusandae asperiores
                                    sit odit nesciunt, aliquid, deleniti
                                    non et ut dolorem!
                                </p>
                            </div>
                        </>
                    )}

                </div>
                

            </div>

        </Col>
    );
}

/* SHOP COMPONENT */
function Shop() {

    const [listView, setListView] = useState(false);
    const [sortBy, setSortBy] = useState("default");

    // QUICK VIEW STATES
    const [showQuickView, setShowQuickView] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [selectedColor, setSelectedColor] = useState("#e55480");
    const [selectedSize, setSelectedSize] = useState("M");
    const [quantity, setQuantity] = useState(2);


    // OPEN QUICK VIEW
    const openQuickView = (product) => {
        setSelectedProduct(product);
        setSelectedColor("#e55480");
        setSelectedSize("M");
        setQuantity(2);
        setShowQuickView(true);
    };


    // CLOSE QUICK VIEW
    const closeQuickView = () => {
        setShowQuickView(false);
        setSelectedProduct(null);
    };


    // ADD TO CART
    const handleQuickAddToCart = () => {
        if (!selectedProduct) return;

        toast.success(
            `${quantity} ${selectedProduct.name} added to cart!`
        );

        closeQuickView();
    };


    // WISHLIST
    const handleWishlist = () => {
        if (!selectedProduct) return;

        toast.success(
            `${selectedProduct.name} added to wishlist!`
        );

        closeQuickView();
    };


    // SORT PRODUCTS
    const sortedProducts = [...products];

    if (sortBy === "low") {
        sortedProducts.sort((a, b) => a.price - b.price);
    } else if (sortBy === "high") {
        sortedProducts.sort((a, b) => b.price - a.price);
    } else if (sortBy === "new") {
        sortedProducts.reverse();
    }


    return (
        <>

            {/* BREADCRUMB AREA START */}
            <div className="ltn__breadcrumb-area ltn__breadcrumb-area-4 ltn__breadcrumb-color-white---">
                <Container>
                    <Row className="justify-content-center">
                        <Col lg={12}>
                            <div className="ltn__breadcrumb-inner text-center">

                                <h1 className="ltn__page-title">
                                    Shop Left Sidebar
                                </h1>

                                <div className="ltn__breadcrumb-list">
                                    <ul>
                                        <li>
                                            <Link to="/">Home</Link>
                                        </li>

                                        <li>
                                            <i className="bi bi-chevron-right"></i>
                                        </li>

                                        <li>Shop</li>
                                    </ul>
                                </div>

                            </div>
                        </Col>
                    </Row>
                </Container>
            </div>
            {/* BREADCRUMB AREA END */}


            {/* SHOP AREA START */}
            <div className="ltn__product-area">
                <Container>
                    <Row>

                        {/* PRODUCT SECTION */}
                        <Col lg={9} className="order-lg-2 mb-100">

                            {/* SHOP OPTIONS */}
                            <div className="ltn__shop-options">
                                <ul>

                                    <li>
                                        <div className="showing-product-number text-right">
                                            <span>Showing 9 of 20 results</span>
                                        </div>
                                    </li>

                                    <li>
                                        <div className="short-by text-center">
                                            <select
                                                className="nice-select"
                                                value={sortBy}
                                                onChange={(e) => setSortBy(e.target.value)}
                                            >
                                                <option value="default">
                                                    Default sorting
                                                </option>

                                                <option value="popular">
                                                    Sort by popularity
                                                </option>

                                                <option value="new">
                                                    Sort by new arrivals
                                                </option>

                                                <option value="low">
                                                    Sort by price: low to high
                                                </option>

                                                <option value="high">
                                                    Sort by price: high to low
                                                </option>
                                            </select>
                                        </div>

                                        {/* GRID / LIST */}
                                        <div className="ltn__grid-list-tab-menu">
                                            <div className="nav">

                                                <a
                                                    href="#grid"
                                                    className={!listView ? "active show" : ""}
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        setListView(false);
                                                    }}
                                                >
                                                    <i className="icon-grid"></i>
                                                </a>

                                                <a
                                                    href="#list"
                                                    className={listView ? "active show" : ""}
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        setListView(true);
                                                    }}
                                                >
                                                    <i className="icon-menu"></i>
                                                </a>

                                            </div>
                                        </div>
                                    </li>

                                </ul>
                            </div>


                            {/* PRODUCTS */}
                            <div className="tab-content">
                                <div className="tab-pane fade active show">

                                    <div
                                        className={`ltn__product-tab-content-inner ${listView
                                            ? "ltn__product-list-view"
                                            : "ltn__product-grid-view"
                                            }`}
                                    >
                                        <Row>
                                            {sortedProducts.map((product) => (
                                                <ShopProductCard
                                                    key={product.id}
                                                    product={product}
                                                    listView={listView}
                                                    onQuickView={openQuickView}
                                                />
                                            ))}
                                        </Row>
                                    </div>

                                </div>
                            </div>


                            {/* PAGINATION */}
                            <div className="ltn__pagination-area text-center">
                                <div className="ltn__pagination ltn__pagination-2">
                                    <ul>
                                        <li>
                                            <a href="#previous">
                                                <i className="icon-arrow-left"></i>
                                            </a>
                                        </li>

                                        <li><a href="#page1">1</a></li>

                                        <li className="active">
                                            <a href="#page2">2</a>
                                        </li>

                                        <li><a href="#page3">3</a></li>

                                        <li><a href="#more">...</a></li>

                                        <li>
                                            <a href="#next">
                                                <i className="icon-arrow-right"></i>
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                            </div>

                        </Col>


                        {/* SIDEBAR */}
                        <Col lg={3} className="mb-100">
                            <ShopSidebar />
                        </Col>

                    </Row>
                </Container>
            </div>
            {/* SHOP AREA END */}


            
            <QuickViewModal
                show={showQuickView}
                onHide={closeQuickView}
                product={selectedProduct}
                quantity={quantity}
                setQuantity={setQuantity}
                selectedColor={selectedColor}
                setSelectedColor={setSelectedColor}
                selectedSize={selectedSize}
                setSelectedSize={setSelectedSize}
                colors={colors}
                sizes={sizes}
                onAddToCart={handleQuickAddToCart}
                onWishlist={handleWishlist}
            />
            


            <BrandLogoArea />

        </>
    );
}

export default Shop;
import { Container, Row, Col, Carousel } from "react-bootstrap";
import { Link } from "react-router";
import BrandLogoArea from "../components/common/BrandLogoArea";
import { toast } from "react-toastify";
import { useState } from "react";
import QuickViewModal from "../components/QuickViewModal";

// New Arrival Products
const newProducts = [
    { id: 1, image: "1 copy.png", name: "Pink Flower Tree", price: "$18.00", oldPrice: "$21.00", badge: "10%", badgeClass: "badge-2" },
    { id: 2, image: "2 copy.png", name: "Premium Joyful", price: "$18.00", badge: "Hot", badgeClass: "badge-1" },
    { id: 3, image: "3 copy.png", name: "The White Rose", price: "$16.00", oldPrice: "$19.00", badge: "12%", badgeClass: "badge-2" },
    { id: 4, image: "4 copy.png", name: "Red Rose Bouquet", price: "$20.00", badge: "Hot", badgeClass: "badge-1" },
    { id: 5, image: "5 copy.png", name: "Heart's Desire", price: "$15.00", badge: "Hot", badgeClass: "badge-1" },
    { id: 6, image: "6 copy.png", name: "Assorted Roses", price: "$17.00", badge: "15%", badgeClass: "badge-2" },
    { id: 7, image: "7 copy.png", name: "Roses Surprise", price: "$12.00", badge: "Hot", badgeClass: "badge-1" },
    { id: 8, image: "8 copy.png", name: "Tropical Peace Lily", price: "$14.00", oldPrice: "$25.00", badge: "12%", badgeClass: "badge-2" },
];

// Top Products
const topProducts = newProducts.slice(0, 4);

// Latest News
const latestNews = [
    { id: 1, image: "Blog1.jpg", date: "Nov 18, 2020", comments: 2, title: "Lorem ipsum dolor sit amet con adipisicing elit sed" },
    { id: 2, image: "Blog2.jpg", date: "Nov 18, 2020", comments: 2, title: "Lorem ipsum dolor sit amet con adipisicing elit sed" },
    { id: 3, image: "Blog3.jpg", date: "Nov 18, 2020", comments: 2, title: "Lorem ipsum dolor sit amet con adipisicing elit sed" },

];

// Product Card
function ProductCard({ product, onQuickView }) {
    return (
        <Col lg={3} md={4} sm={6} xs={6}>
            <div className="ltn__product-item text-center">
                <div className="product-img">
                    <Link to="/product-details">
                        <img
                            src={`/img/product/${product.image}`}
                            alt={product.name}
                        />
                    </Link>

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
                            <li>
    <a
        href="#quick-view"
        title="Quick View"
        onClick={(e) => {
            e.preventDefault();
            onQuickView(product);
        }}
    >
        <i className="icon-magnifier"></i>
    </a>
</li>

                            <li className="add-to-cart">
                                <a
                                    href="#add-to-cart"
                                    title="Add to Cart"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        toast.success(`${product.name} added to cart!`);
                                    }}
                                >
                                    <span className="cart-text d-none d-xl-block">
                                        Add to Cart
                                    </span>
                                    <span className="d-block d-xl-none">
                                        <i className="icon-handbag"></i>
                                    </span>
                                </a>
                            </li>

                            <li>
                                <a
                                    href="#wishlist"
                                    title="Wishlist"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        toast.success(`${product.name} added to wishlist!`);
                                    }}
                                >
                                    <i className="icon-heart"></i>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="product-info">
                    <h2 className="product-title">
                        <Link to="/product-details">{product.name}</Link>
                    </h2>

                    <div className="product-price">
                        <span>{product.price}</span>
                        {product.oldPrice && <del>{product.oldPrice}</del>}
                    </div>
                </div>
            </div>
        </Col>
    );
}

// Home Component
function Home()  {
    const [showQuickView, setShowQuickView] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);

    const [quantity, setQuantity] = useState(1);
    const [selectedColor, setSelectedColor] = useState("#e55480");
    const [selectedSize, setSelectedSize] = useState("M");

    const openQuickView = (product) => {
        setSelectedProduct(product);
        setShowQuickView(true);
    };

    const closeQuickView = () => {
        setShowQuickView(false);
        setSelectedProduct(null);
    };

    const colors = [
        { name: "Pink", value: "#e55480" },
        { name: "Green", value: "#91bd55" },
        { name: "Purple", value: "#7560c5" },
        { name: "White", value: "#ffffff" },
        { name: "Red", value: "#ff0000" },
        { name: "Yellow", value: "#ffff00" },
    ];

    const sizes = ["S", "M", "L", "XL", "XXL"];

    return (
        <>
            {/* SLIDER AREA START */}
            <div className="ltn__slider-area ltn__slider-3 ltn__slider-6 section-bg-1">
                <Carousel
                    className="ltn__slide-one-active slick-slide-arrow-1 slick-slide-dots-1"
                    controls={true}
                    indicators={true}
                    interval={4000}
                >
                    <Carousel.Item>
                        <div
                            className="ltn__slide-item ltn__slide-item-8 text-color-white---- bg-image bg-overlay-theme-black-80---"
                            style={{ backgroundImage: "url('/img/slider/heroslider.jpeg')" }}
                        >
                            <div className="ltn__slide-item-inner">
                                <Container>
                                    <Row>
                                        <Col lg={12} className="align-self-center">
                                            <div className="slide-item-info">
                                                <div className="slide-item-info-inner ltn__slide-animation">
                                                    <h1 className="slide-title animated">
                                                        Fresh Flower
                                                    </h1>

                                                    <h6 className="slide-sub-title ltn__body-color slide-title-line animated">
                                                        Natural & Beautiful Flower Here
                                                    </h6>

                                                    <div className="slide-brief animated">
                                                        <p>
                                                            Lorem ipsum dolor sit amet, consectetur
                                                            adipisicing elit, sed do eiusmod tempor
                                                            incididunt ut labore.
                                                        </p>
                                                    </div>

                                                    <div className="btn-wrapper animated">
                                                        <Link to="/shop" className="theme-btn-1 btn btn-round">
                                                            Shop Now
                                                        </Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </Col>
                                    </Row>
                                </Container>
                            </div>
                        </div>
                    </Carousel.Item>

                    <Carousel.Item>
                        <div
                            className="ltn__slide-item ltn__slide-item-8 text-color-white---- bg-image bg-overlay-theme-black-80---"
                            style={{ backgroundImage: "url('/img/slider/heroslider2.jpeg')" }}
                        >
                            <div className="ltn__slide-item-inner">
                                <Container>
                                    <Row>
                                        <Col lg={12} className="align-self-center">
                                            <div className="slide-item-info">
                                                <div className="slide-item-info-inner ltn__slide-animation">
                                                    <h1 className="slide-title animated">
                                                        Fresh Flower
                                                    </h1>

                                                    <h6 className="slide-sub-title ltn__body-color slide-title-line animated">
                                                        Natural & Beautiful Flower Here
                                                    </h6>

                                                    <div className="slide-brief animated">
                                                        <p>
                                                            Lorem ipsum dolor sit amet, consectetur
                                                            adipisicing elit, sed do eiusmod tempor
                                                            incididunt ut labore.
                                                        </p>
                                                    </div>

                                                    <div className="btn-wrapper animated">
                                                        <Link to="/shop" className="theme-btn-1 btn btn-round">
                                                            Shop Now
                                                        </Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </Col>
                                    </Row>
                                </Container>
                            </div>
                        </div>
                    </Carousel.Item>
                </Carousel>
            </div>
            {/* SLIDER AREA END */}


            {/* FEATURE AREA START */}
            <div className="ltn__feature-area mt-100 mt--65">
                <Container>
                    <Row>
                        <Col lg={12}>
                            <div className="ltn__feature-item-box-wrap ltn__feature-item-box-wrap-2 ltn__border section-bg-6 position-relative">

                                <div className="ltn__feature-item ltn__feature-item-8">
                                    <div className="ltn__feature-icon">
                                        <img src="/img/icons/svg/8-trolley.svg" alt="Free shipping" />
                                    </div>
                                    <div className="ltn__feature-info">
                                        <h4>Free shipping</h4>
                                        <p>On all orders over $49.00</p>
                                    </div>
                                </div>

                                <div className="ltn__feature-item ltn__feature-item-8">
                                    <div className="ltn__feature-icon">
                                        <img src="/img/icons/svg/9-money.svg" alt="Returns" />
                                    </div>
                                    <div className="ltn__feature-info">
                                        <h4>15 days returns</h4>
                                        <p>Moneyback guarantee</p>
                                    </div>
                                </div>

                                <div className="ltn__feature-item ltn__feature-item-8">
                                    <div className="ltn__feature-icon">
                                        <img src="/img/icons/svg/10-credit-card.svg" alt="Secure checkout" />
                                    </div>
                                    <div className="ltn__feature-info">
                                        <h4>Secure checkout</h4>
                                        <p>Protected by Paypal</p>
                                    </div>
                                </div>

                                <div className="ltn__feature-item ltn__feature-item-8">
                                    <div className="ltn__feature-icon">
                                        <img src="/img/icons/svg/11-gift-card.svg" alt="Offer and gift" />
                                    </div>
                                    <div className="ltn__feature-info">
                                        <h4>Offer & gift here</h4>
                                        <p>On all orders over</p>
                                    </div>
                                </div>

                            </div>
                        </Col>
                    </Row>
                </Container>
            </div>
            {/* FEATURE AREA END */}


            {/* THREE BANNERS AREA START */}
            <div className="ltn__banner-area mt-80">
                <Container>
                    <Row className="justify-content-center">
                        {[1, 2, 3].map((item) => (
                            <Col lg={4} md={6} key={item}>
                                <div className="ltn__banner-item">
                                    <div className="ltn__banner-img">
                                        <Link to="/shop">
                                            <img src={`/img/banner/${item}.jpeg`} alt="Flower banner" />
                                        </Link>
                                    </div>
                                </div>
                            </Col>
                        ))}
                    </Row>
                </Container>
            </div>
            {/* THREE BANNERS AREA END */}


            {/* NEW ARRIVAL PRODUCTS AREA START */}
            <div className="ltn__product-area ltn__product-gutter pt-65 pb-40">
                <Container>
                    <Row>
                        <Col lg={12}>
                            <div className="section-title-area text-center">
                                <h1 className="section-title section-title-border">
                                    New Arrival Items
                                </h1>
                            </div>
                        </Col>
                    </Row>

                    <Row className="justify-content-center">
                        {newProducts.map((product) => (
    <ProductCard
        key={product.id}
        product={product}
        onQuickView={openQuickView}
    />
))}
                    </Row>
                </Container>
            </div>
            {/* NEW ARRIVAL PRODUCTS AREA END */}


            {/* TWO BANNERS AREA START */}
            <div className="ltn__banner-area">
                <Container>
                    <Row>
                        <Col md={6}>
                            <div className="ltn__banner-item">
                                <div className="ltn__banner-img">
                                    <Link to="/shop">
                                        <img src="/img/banner/twobanner1.jpg" alt="Flower banner" />
                                    </Link>
                                </div>
                            </div>
                        </Col>

                        <Col md={6}>
                            <div className="ltn__banner-item">
                                <div className="ltn__banner-img">
                                    <Link to="/shop">
                                        <img src="/img/banner/twobanner2.jpg" alt="Flower banner" />
                                    </Link>
                                </div>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </div>
            {/* TWO BANNERS AREA END */}


            {/* TOP PRODUCTS AREA START */}
            <div className="ltn__product-slider-area ltn__product-gutter pt-60 pb-40">
                <Container>
                    <Row>
                        <Col lg={12}>
                            <div className="section-title-area text-center">
                                <h1 className="section-title section-title-border">
                                    Top Products
                                </h1>
                            </div>
                        </Col>
                    </Row>

                    <Row className="justify-content-center">
                        {topProducts.map((product) => (
    <ProductCard
        key={product.id}
        product={product}
        onQuickView={openQuickView}
    />
))}
                    </Row>
                </Container>
            </div>
            {/* TOP PRODUCTS AREA END */}


            {/* FULL WIDTH BANNER AREA START */}
            <div className="ltn__banner-area">
                <Container>
                    <Row>
                        <Col md={12}>
                            <div className="ltn__banner-item">
                                <div className="ltn__banner-img">
                                    <Link to="/shop">
                                        <img src="/img/banner/Fullwidthbanner.jpg" alt="Flower banner" />
                                    </Link>
                                </div>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </div>
            {/* FULL WIDTH BANNER AREA END */}


            {/* LATEST NEWS AREA START */}
            <div className="ltn__blog-area pt-60 pb-30">
                <Container>
                    <Row>
                        <Col lg={12}>
                            <div className="section-title-area text-center">
                                <h1 className="section-title section-title-border">
                                    Latest News
                                </h1>
                            </div>
                        </Col>
                    </Row>

                    <Row>
                        {latestNews.map((blog) => (
                            <Col lg={4} md={6} key={blog.id}>
                                <div className="ltn__blog-item">
                                    <div className="ltn__blog-img">
                                        <Link to="/blog">
                                            <img src={`/img/blog/${blog.image}`} alt="Latest news" />
                                        </Link>
                                    </div>

                                    <div className="ltn__blog-brief">
                                        <div className="ltn__blog-meta">
                                            <ul>
                                                <li>
                                                    <span>{blog.date}</span>
                                                </li>
                                                <li className="ltn__blog-comment">
                                                    <Link to="/blog">
                                                        <i className="icon-speech"></i> {blog.comments}
                                                    </Link>
                                                </li>
                                            </ul>
                                        </div>

                                        <h3 className="ltn__blog-title blog-title-line">
                                            <Link to="/blog">
                                                {blog.title}
                                            </Link>
                                        </h3>
                                    </div>
                                </div>
                            </Col>
                        ))}
                    </Row>
                </Container>
            </div>
            {/* LATEST NEWS AREA END */}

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
    onAddToCart={() => {
        if (!selectedProduct) return;
        toast.success(`${quantity} ${selectedProduct.name} added to cart!`);
        closeQuickView();
    }}
    onWishlist={() => {
        if (!selectedProduct) return;
        toast.success(`${selectedProduct.name} added to wishlist!`);
        closeQuickView();
    }}
/>
            
            <BrandLogoArea />

        </>
    );
}

export default Home;
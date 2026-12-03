
import { toast } from "react-toastify";
import { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router";

import BrandLogoArea from "../../components/common/BrandLogoArea";
import QuickViewModal from "../../components/QuickViewModal";

import ProductGallery from "../../components/product/ProductGallery";
import ProductInformation from "../../components/product/ProductInformation";
import ProductTabs from "../../components/product/ProductTabs";
import RelatedProducts from "../../components/product/RelatedProducts";

function ProductDetails() {
    const [selectedImage, setSelectedImage] = useState("1 copy.png");
    const [showQuickView, setShowQuickView] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);

    const quantity = 2;

    const openQuickView = (product) => {
        setSelectedProduct(product);
        setShowQuickView(true);
    };

    const closeQuickView = () => {
        setShowQuickView(false);
        setSelectedProduct(null);
    };

    const handleAddToCart = () => {
        toast.success(`${quantity} item(s) added to cart!`);
    };

    const handleWishlist = () => {
        toast.success("Product added to wishlist!");
    };

    const handleQuickAddToCart = () => {
        if (!selectedProduct) return;

        toast.success(`${selectedProduct.name} added to cart!`);
        closeQuickView();
    };

    const handleQuickWishlist = () => {
        if (!selectedProduct) return;

        toast.success(`${selectedProduct.name} added to wishlist!`);
        closeQuickView();
    };

    const handleRelatedAddToCart = (product) => {
        toast.success(`${product.name} added to cart!`);
    };

    const handleRelatedWishlist = (product) => {
        toast.success(`${product.name} added to wishlist!`);
    };

    return (
        <>
            {/* Breadcrumb */}
            <div className="ltn__breadcrumb-area ltn__breadcrumb-area-4 ltn__breadcrumb-color-white---">
                <Container>
                    <Row>
                        <Col lg={12}>
                            <div className="ltn__breadcrumb-inner text-center">
                                <h1 className="ltn__page-title">Products</h1>

                                <div className="ltn__breadcrumb-list">
                                    <ul>
                                        <li>
                                            <Link to="/">Home</Link>
                                        </li>
                                        <li>
                                            <i className="bi bi-chevron-right"></i>
                                        </li>
                                        <li>Products</li>
                                    </ul>
                                </div>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </div>

            {/* Product Details */}
            <div className="ltn__shop-details-area pb-70">
                <Container>
                    <Row>
                        <Col lg={12}>
                            <div className="ltn__shop-details-inner">
                                <Row>
                                    <Col md={6}>
                                        <ProductGallery
                                            selectedImage={selectedImage}
                                            setSelectedImage={setSelectedImage}
                                        />
                                    </Col>

                                    <Col md={6}>
                                        <ProductInformation
                                            quantity={quantity}
                                            handleAddToCart={handleAddToCart}
                                            handleWishlist={handleWishlist}
                                        />
                                    </Col>
                                </Row>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </div>

            <ProductTabs />

            <RelatedProducts
                onQuickView={openQuickView}
                onAddToCart={handleRelatedAddToCart}
                onWishlist={handleRelatedWishlist}
            />

            <QuickViewModal
                show={showQuickView}
                onHide={closeQuickView}
                product={selectedProduct}
                onAddToCart={handleQuickAddToCart}
                onWishlist={handleQuickWishlist}
            />

            <BrandLogoArea />
        </>
    );
}

export default ProductDetails;

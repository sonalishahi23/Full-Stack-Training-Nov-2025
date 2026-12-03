
import { Container, Row, Col } from "react-bootstrap";
import ProductCard from "./ProductCard";

const relatedProducts = [
    {
        id: 1,
        image: "7 copy.png",
        name: "Pink Flower Tree",
        price: "$18.00",
        oldPrice: "$21.00",
        badge: "10%",
        badgeClass: "badge-2",
    },
    {
        id: 2,
        image: "4 copy.png",
        name: "Premium Joyful",
        price: "$18.00",
        badge: "Hot",
        badgeClass: "badge-1",
    },
    {
        id: 3,
        image: "6 copy.png",
        name: "The White Rose",
        price: "$16.00",
        oldPrice: "$19.00",
        badge: "12%",
        badgeClass: "badge-2",
    },
    {
        id: 4,
        image: "2 copy.png",
        name: "Red Rose Bouquet",
        price: "$20.00",
        badge: "Hot",
        badgeClass: "badge-1",
    }
];

function RelatedProducts({ onQuickView, onAddToCart, onWishlist }) {
    return (
        <div className="ltn__product-slider-area pb-40">
            <Container>
                <Row>
                    <Col lg={12}>
                        <div className="section-title-area text-center">
                            <h1 className="section-title section-title-border">
                                Related Products
                            </h1>
                        </div>
                    </Col>
                </Row>

                <Row>
                    {relatedProducts.map((product) => (
                        <Col
                            xl={3}
                            lg={4}
                            md={6}
                            sm={6}
                            xs={12}
                            key={product.id}
                        >
                            <ProductCard
                                product={product}
                                onQuickView={onQuickView}
                                onAddToCart={onAddToCart}
                                onWishlist={onWishlist}
                            />
                        </Col>
                    ))}
                </Row>
            </Container>
        </div>
    );
}

export default RelatedProducts;

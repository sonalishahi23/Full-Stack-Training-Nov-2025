
import { useContext } from "react";

import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";

import { WishlistContext } from "./WishlistContext";
import { CartContext } from "./CartContext";

function Wishlist() {

    const { wishlist, removeFromWishlist } = useContext(WishlistContext);
    const { addToCart } = useContext(CartContext);

    const handleMoveToCart = (product) => {

        addToCart(product, 1);
        removeFromWishlist(product.id);

    };

    return (
        <Container className="py-4">

            <h2 className="mb-4">My Wishlist</h2>

            {wishlist.length === 0 ? (

                <h5 className="text-center mt-5">
                    Your wishlist is empty!
                </h5>

            ) : (

                <Row className="g-4">

                    {wishlist.map((product) => (

                        <Col md={6} lg={4} key={product.id}>

                            <Card className="h-100">

                                <Card.Img
                                    variant="top"
                                    src={product.thumbnail}
                                    alt={product.title}
                                    style={{
                                        height: "200px",
                                        width: "100%",
                                        objectFit: "contain",
                                        padding: "10px",
                                        backgroundColor: "#f8f9fa"
                                    }}
                                />

                                <Card.Body>

                                    <Card.Title>
                                        {product.title}
                                    </Card.Title>

                                    <h6>${product.price}</h6>

                                    <Button
                                        variant="primary"
                                        className="w-100 mb-2"
                                        onClick={() => handleMoveToCart(product)}
                                    >
                                        Move to Cart
                                    </Button>

                                    <Button
                                        variant="outline-danger"
                                        className="w-100"
                                        onClick={() => removeFromWishlist(product.id)}
                                    >
                                        <i className="bi bi-trash me-2"></i>
                                        Remove
                                    </Button>

                                </Card.Body>

                            </Card>

                        </Col>

                    ))}

                </Row>

            )}

        </Container>
    );
}

export default Wishlist;

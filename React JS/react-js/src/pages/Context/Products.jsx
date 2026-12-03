
import { useEffect, useState, useContext } from "react";

import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";

import { WishlistContext } from "./WishlistContext";
import { CartContext } from "./CartContext";

function Products() {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [quantities, setQuantities] = useState({});

    const { addToWishlist } = useContext(WishlistContext);
    const { addToCart } = useContext(CartContext);

    useEffect(() => {

        fetch("https://dummyjson.com/products?limit=12")
            .then((response) => response.json())
            .then((data) => {
                setProducts(data.products);
                setLoading(false);
            })
            .catch((error) => {
                console.log("Error fetching products:", error);
                setLoading(false);
            });

    }, []);

    const handleQuantity = (id, value) => {
        setQuantities({
            ...quantities,
            [id]: Number(value)
        });
    };

    const handleAddToCart = (product) => {

        const quantity = quantities[product.id] || 1;

        if (quantity < 1) return;

        addToCart(product, quantity);
    };

    if (loading) {
        return (
            <Container className="text-center mt-4">
                <h3>Loading Products...</h3>
            </Container>
        );
    }

    return (
        <Container className="py-4">

            <h2 className="mb-4">Products</h2>

            <Row className="g-4">

                {products.map((product) => (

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

                            <Card.Body className="d-flex flex-column">

                                <Card.Title>
                                    {product.title}
                                </Card.Title>

                                <Card.Text
                                    style={{
                                        height: "48px",
                                        overflow: "hidden"
                                    }}
                                >
                                    {product.description}
                                </Card.Text>

                                <h6>${product.price}</h6>

                                <Form.Group className="mb-3">

                                    <Form.Label>Quantity</Form.Label>

                                    <Form.Control
                                        type="number"
                                        min="1"
                                        value={quantities[product.id] ?? 1}
                                        onChange={(e) =>
                                            handleQuantity(
                                                product.id,
                                                e.target.value
                                            )
                                        }
                                    />

                                </Form.Group>

                                <div className="mt-auto">

                                    <Button
                                        variant="outline-danger"
                                        className="w-100 mb-2"
                                        onClick={() => addToWishlist(product)}
                                    >
                                        <i className="bi bi-heart me-2"></i>
                                        Add to Wishlist
                                    </Button>

                                    <Button
                                        variant="primary"
                                        className="w-100"
                                        onClick={() => handleAddToCart(product)}
                                    >
                                        <i className="bi bi-cart me-2"></i>
                                        Add to Cart
                                    </Button>

                                </div>

                            </Card.Body>

                        </Card>

                    </Col>

                ))}

            </Row>

        </Container>
    );
}

export default Products;

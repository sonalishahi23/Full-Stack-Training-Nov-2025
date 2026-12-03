
import { useContext } from "react";
import { CartContext } from "./CartContext";

import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";

function Cart() {

    const { cart, updateQuantity, removeFromCart } = useContext(CartContext);

    const totalPrice = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    return (
        <Container className="py-4">

            <h2 className="mb-4">My Cart</h2>

            {cart.length === 0 ? (

                <h5 className="text-center mt-5">
                    Your cart is empty!
                </h5>

            ) : (

                <>

                    <Row className="g-4">

                        {cart.map((product) => (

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

                                        <h6>Price: ${product.price}</h6>

                                        <p>
                                            Quantity: {product.quantity}
                                        </p>

                                        <div className="d-flex gap-2 mb-3">

                                            <Button
                                                variant="outline-secondary"
                                                onClick={() =>
                                                    updateQuantity(
                                                        product.id,
                                                        product.quantity - 1
                                                    )
                                                }
                                                disabled={product.quantity === 1}
                                            >
                                                -
                                            </Button>

                                            <Button
                                                variant="outline-secondary"
                                                onClick={() =>
                                                    updateQuantity(
                                                        product.id,
                                                        product.quantity + 1
                                                    )
                                                }
                                            >
                                                +
                                            </Button>

                                        </div>

                                        <h6>
                                            Subtotal: ${(product.price * product.quantity).toFixed(2)}
                                        </h6>

                                        <Button
                                            variant="outline-danger"
                                            className="w-100"
                                            onClick={() =>
                                                removeFromCart(product.id)
                                            }
                                        >
                                            <i className="bi bi-trash me-2"></i>
                                            Remove
                                        </Button>

                                    </Card.Body>

                                </Card>

                            </Col>

                        ))}

                    </Row>

                    <div className="mt-4 text-end">

                        <h4>
                            Total Amount: ${totalPrice.toFixed(2)}
                        </h4>

                    </div>

                </>

            )}

        </Container>
    );
}

export default Cart;

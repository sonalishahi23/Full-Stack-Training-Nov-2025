import { Container, Row, Col, Table, Form, Button } from "react-bootstrap";
import { Link } from "react-router";
import BrandLogoArea from "../../components/common/BrandLogoArea";

function Cart() {
    return (
        <>
            {/* BREADCRUMB */}
            <div className="ltn__breadcrumb-area ltn__breadcrumb-area-4 ltn__breadcrumb-color-white---">
                <Container>
                    <Row>
                        <Col lg={12}>
                            <div className="ltn__breadcrumb-inner text-center">
                                <h1 className="ltn__page-title">Cart</h1>

                                <div className="ltn__breadcrumb-list">
                                    <ul>
                                        <li><Link to="/">Home</Link></li>
                                        <li><i className="bi bi-chevron-right"></i></li>
                                        <li>Cart</li>
                                    </ul>
                                </div>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </div>

            {/* SHOPPING CART */}
            <div className="liton__shoping-cart-area mb-100">
                <Container>
                    <Row>
                        <Col lg={12}>
                            <div className="shoping-cart-inner">

                                {/* CART TABLE */}
                                <div className="shoping-cart-table table-responsive">
                                    <Table className="table">
                                        <tbody>
                                            {/* PRODUCT 1 */}
                                            <tr>
                                                <td className="cart-product-remove">
                                                    <button type="button" className="border-0 bg-transparent">
                                                        ×
                                                    </button>
                                                </td>

                                                <td className="cart-product-image">
                                                    <Link to="/product-details">
                                                        <img src="/img/product/1 copy.png" alt="Premium Joyful" />
                                                    </Link>
                                                </td>

                                                <td className="cart-product-info">
                                                    <h4>
                                                        <Link to="/product-details">Premium Joyful</Link>
                                                    </h4>
                                                </td>

                                                <td className="cart-product-price">$65.00</td>

                                                <td className="cart-product-quantity">
                                                    <div className="custom-cart-quantity">
                                                        <button type="button">-</button>
                                                        <span>2</span>
                                                        <button type="button">+</button>
                                                    </div>
                                                </td>

                                                <td className="cart-product-subtotal">$130.00</td>
                                            </tr>

                                            {/* PRODUCT 2 */}
                                            <tr>
                                                <td className="cart-product-remove">
                                                    <button type="button" className="border-0 bg-transparent">×</button>
                                                </td>

                                                <td className="cart-product-image">
                                                    <Link to="/product-details">
                                                        <img src="/img/product/2 copy.png" alt="The White Rose" />
                                                    </Link>
                                                </td>

                                                <td className="cart-product-info">
                                                    <h4>
                                                        <Link to="/product-details">The White Rose</Link>
                                                    </h4>
                                                </td>

                                                <td className="cart-product-price">$85.00</td>

                                                <td className="cart-product-quantity">
                                                    <div className="custom-cart-quantity">
                                                        <button type="button">-</button>
                                                        <span>2</span>
                                                        <button type="button">+</button>
                                                    </div>
                                                </td>

                                                <td className="cart-product-subtotal">$170.00</td>
                                            </tr>

                                            {/* PRODUCT 3 */}
                                            <tr>
                                                <td className="cart-product-remove">
                                                    <button type="button" className="border-0 bg-transparent">×</button>
                                                </td>

                                                <td className="cart-product-image">
                                                    <Link to="/product-details">
                                                        <img src="/img/product/3 copy.png" alt="Red Rose Bouquet" />
                                                    </Link>
                                                </td>

                                                <td className="cart-product-info">
                                                    <h4>
                                                        <Link to="/product-details">Red Rose Bouquet</Link>
                                                    </h4>
                                                </td>

                                                <td className="cart-product-price">$75.00</td>

                                                <td className="cart-product-quantity">
                                                    <div className="custom-cart-quantity">
                                                        <button type="button">-</button>
                                                        <span>2</span>
                                                        <button type="button">+</button>
                                                    </div>
                                                </td>

                                                <td className="cart-product-subtotal">$150.00</td>
                                            </tr>

                                            {/* COUPON */}
                                            <tr className="cart-coupon-row">
                                                <td colSpan="5">
                                                    <div className="cart-coupon d-flex align-items-center gap-3">
                                                        <Form.Control
                                                            type="text"
                                                            placeholder="Coupon code"
                                                            style={{ maxWidth: "200px" }}
                                                        />

                                                        <Button className="btn theme-btn-2 btn-effect-2 cart-action-btn">
                                                            Apply Coupon
                                                        </Button>
                                                    </div>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </Table>
                                </div>

                                {/* CART TOTALS */}
                                <Row>
                                    <Col lg={6} className="ms-auto">
                                        <div className="shoping-cart-total mt-50">
                                            <h4>Cart Totals</h4>

                                            <Table className="table">
                                                <tbody>
                                                    <tr>
                                                        <td>Cart Subtotal</td>
                                                        <td>$450.00</td>
                                                    </tr>

                                                    <tr>
                                                        <td>Shipping and Handling</td>
                                                        <td>$15.00</td>
                                                    </tr>

                                                    <tr>
                                                        <td>Vat</td>
                                                        <td>$0.00</td>
                                                    </tr>

                                                    <tr>
                                                        <td><strong>Order Total</strong></td>
                                                        <td><strong>$465.00</strong></td>
                                                    </tr>
                                                </tbody>
                                            </Table>

                                            <div className="btn-wrapper text-end">
                                                <Link to="/checkout" className="theme-btn-1 btn btn-effect-1">
                                                    Proceed to checkout
                                                </Link>
                                            </div>
                                        </div>
                                    </Col>
                                </Row>

                            </div>
                        </Col>
                    </Row>
                </Container>
            </div>

            <BrandLogoArea />
        </>
    );
}

export default Cart;
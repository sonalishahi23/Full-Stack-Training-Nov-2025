
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router";

function Footer() {
    return (
        <>
            {/* FOOTER*/}
            <footer className="ltn__footer-area">

                <div className="footer-top-area section-bg-5">
                    <Container>
                        <Row>

                            {/* My Account */}
                            <Col xl={2} md={6} sm={6} xs={12}>
                                <div className="footer-widget footer-menu-widget clearfix">
                                    <h4 className="footer-title">My Account</h4>
                                    <div className="footer-menu">
                                        <ul>
                                            <li><Link to="/account">My account</Link></li>
                                            <li><Link to="/checkout">Checkout</Link></li>
                                            <li><Link to="/contact">Contact us</Link></li>
                                            <li><Link to="/cart">Shopping Cart</Link></li>
                                            <li><Link to="/wishlist">Wishlist</Link></li>
                                        </ul>
                                    </div>
                                </div>
                            </Col>

                            {/* Quick Links */}
                            <Col xl={2} md={6} sm={6} xs={12}>
                                <div className="footer-widget footer-menu-widget clearfix">
                                    <h4 className="footer-title">Quick Links</h4>
                                    <div className="footer-menu">
                                        <ul>
                                            <li><Link to="/locations">Store Location</Link></li>
                                            <li><Link to="/order-tracking">Orders Tracking</Link></li>
                                            <li><Link to="/product-details">Size Guide</Link></li>
                                            <li><Link to="/account">My account</Link></li>
                                            <li><Link to="/faq">FAQs</Link></li>
                                        </ul>
                                    </div>
                                </div>
                            </Col>

                            {/* Information */}
                            <Col xl={2} md={6} sm={6} xs={12}>
                                <div className="footer-widget footer-menu-widget clearfix">
                                    <h4 className="footer-title">Information</h4>
                                    <div className="footer-menu">
                                        <ul>
                                            <li><Link to="/privacy">Privacy Page</Link></li>
                                            <li><Link to="/about">About us</Link></li>
                                            <li><Link to="/contact">Careers</Link></li>
                                            <li><Link to="/faq">Delivery Information</Link></li>
                                            <li><Link to="/terms">Terms & Conditions</Link></li>
                                        </ul>
                                    </div>
                                </div>
                            </Col>

                            {/* Customer Service */}
                            <Col xl={2} md={6} sm={6} xs={12}>
                                <div className="footer-widget footer-menu-widget clearfix">
                                    <h4 className="footer-title">Customer Service</h4>
                                    <div className="footer-menu">
                                        <ul>
                                            <li><Link to="/shipping">Shipping Policy</Link></li>
                                            <li><Link to="/contact">Help & Contact Us</Link></li>
                                            <li><Link to="/returns">Returns & Refunds</Link></li>
                                            <li><Link to="/shop">Online Stores</Link></li>
                                            <li><Link to="/terms">Terms and Conditions</Link></li>
                                        </ul>
                                    </div>
                                </div>
                            </Col>

                            {/* About Our Shop */}
                            <Col xl={4} md={6} sm={6} xs={12}>
                                <div className="footer-widget footer-about-widget">
                                    <h4 className="footer-title">About Our Shop</h4>

                                    <div className="footer-logo d-none">
                                        <div className="site-logo">
                                            <Link to="/">
                                                <img src="/img/logo.png" alt="Logo" />
                                            </Link>
                                        </div>
                                    </div>

                                    <p>
                                        Lorem ipsum dolor sit amet, consectetur adipisicing
                                        elit, sed do eiusmo incididunt ut labore et dolore.
                                    </p>

                                    <div className="footer-address">
                                        <ul>
                                            <li>
                                                <div className="footer-address-icon">
                                                    <i className="icon-location-pin"></i>
                                                </div>
                                                <div className="footer-address-info">
                                                    <p>Brooklyn, New York, United States</p>
                                                </div>
                                            </li>

                                            <li>
                                                <div className="footer-address-icon">
                                                    <i className="icon-phone"></i>
                                                </div>
                                                <div className="footer-address-info">
                                                    <p>
                                                        <a href="tel:+0123-456789">+0123-456789</a>
                                                    </p>
                                                </div>
                                            </li>

                                            <li>
                                                <div className="footer-address-icon">
                                                    <i className="icon-envelope"></i>
                                                </div>
                                                <div className="footer-address-info">
                                                    <p>
                                                        <a href="mailto:example@example.com">
                                                            example@example.com
                                                        </a>
                                                    </p>
                                                </div>
                                            </li>
                                        </ul>
                                    </div>

                                    <div className="ltn__social-media mt-20 d-none">
                                        <ul>
                                            <li><a href="#"><i className="fab fa-facebook-f"></i></a></li>
                                            <li><a href="#"><i className="fab fa-twitter"></i></a></li>
                                            <li><a href="#"><i className="fab fa-linkedin"></i></a></li>
                                            <li><a href="#"><i className="fab fa-youtube"></i></a></li>
                                        </ul>
                                    </div>

                                    <div className="footer-payment-img">
                                        <img src="/img/icons/payment-6.png" alt="Payment Image" />
                                    </div>
                                </div>
                            </Col>

                        </Row>
                    </Container>
                </div>

                {/* COPYRIGHT AREA */}
                <div className="ltn__copyright-area ltn__copyright-2 section-bg-5">
                    <Container className="ltn__border-top-2">
                        <Row>
                            <Col md={6} xs={12}>
                                <div className="footer-copyright-left">
                                    <div className="ltn__copyright-design clearfix">
                                        <p>
                                            &copy; {new Date().getFullYear()} - Just For You
                                        </p>
                                    </div>
                                </div>
                            </Col>

                            <Col md={6} xs={12} className="align-self-center">
                                <div className="footer-copyright-right text-end">
                                    <div className="ltn__copyright-menu d-none">
                                        <ul>
                                            <li><Link to="/terms">Terms & Conditions</Link></li>
                                            <li><Link to="/claim">Claim</Link></li>
                                            <li><Link to="/privacy">Privacy & Policy</Link></li>
                                        </ul>
                                    </div>

                                    <div className="ltn__social-media">
                                        <ul>
                                            <li><a href="#"><i className="icon-social-facebook"></i></a></li>
                                            <li><a href="#"><i className="icon-social-twitter"></i></a></li>
                                            <li><a href="#"><i className="icon-social-pinterest"></i></a></li>
                                            <li><a href="#"><i className="icon-social-instagram"></i></a></li>
                                        </ul>
                                    </div>
                                </div>
                            </Col>
                        </Row>
                    </Container>
                </div>

            </footer>
            
        </>
    );
}

export default Footer;


import { useState } from "react";
import {
    Container,
    Row,
    Col,
    Form,
    Button,
    Table,
    Collapse,
    Accordion
} from "react-bootstrap";
import { Link } from "react-router";
import { toast } from "react-toastify";
import BrandLogoArea from "../../components/common/BrandLogoArea";

const initialOrder = [
    { id: 1, name: "Premium Joyful", price: 65, quantity: 2 },
    { id: 2, name: "The White Rose", price: 85, quantity: 2 },
    { id: 3, name: "Red Rose Bouquet", price: 75, quantity: 2 },
];

function Checkout() {
    const [showLogin, setShowLogin] = useState(false);
    const [showCoupon, setShowCoupon] = useState(false);

    const [coupon, setCoupon] = useState("");
    const [discount, setDiscount] = useState(0);

    const [paymentMethod, setPaymentMethod] = useState("cod");
    const [createAccount, setCreateAccount] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);

    const [orderPlaced, setOrderPlaced] = useState(false);

    const [billing, setBilling] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        company: "",
        companyAddress: "",
        country: "",
        address: "",
        apartment: "",
        city: "",
        state: "",
        zip: "",
        notes: "",
    });

    const subtotal = initialOrder.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const shipping = initialOrder.length > 0 ? 15 : 0;
    const vat = 0;
    const total = subtotal + shipping + vat - discount;

    const handleChange = (e) => {
        const { name, value } = e.target;

        setBilling((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const applyCoupon = () => {
        if (coupon.trim().toUpperCase() === "SAVE10") {
            setDiscount(subtotal * 0.1);
            toast.success("Coupon applied successfully! 10% discount.");
        } else {
            setDiscount(0);
            toast.error("Invalid coupon code!");
        }
    };

    const handlePlaceOrder = (e) => {
        e.preventDefault();

        const requiredFields = [
            "firstName",
            "lastName",
            "email",
            "phone",
            "company",
            "companyAddress",
            "country",
            "address",
            "city",
            "state",
            "zip",
        ];

        const isInvalid = requiredFields.some(
            (field) => !String(billing[field]).trim()
        );

        if (isInvalid) {
            toast.error("Please fill all required billing details.");
            return;
        }

        setOrderPlaced(true);
        toast.success("Your order has been placed successfully!");
    };

    return (
        <>
            {/* BREADCRUMB AREA START */}
            <div className="ltn__breadcrumb-area ltn__breadcrumb-area-4 ltn__breadcrumb-color-white---">
                <Container>
                    <Row>
                        <Col lg={12}>
                            <div className="ltn__breadcrumb-inner text-center">
                                <h1 className="ltn__page-title">
                                    Checkout
                                </h1>

                                <div className="ltn__breadcrumb-list">
                                    <ul>
                                        <li>
                                            <Link to="/">Home</Link>
                                        </li>
                                        <li><i className="bi bi-chevron-right"></i></li>
                                        <li>Checkout</li>
                                    </ul>
                                </div>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </div>
            {/* BREADCRUMB AREA END */}

            {/* CHECKOUT AREA START */}
            <div className="ltn__checkout-area mb-100">
                <Container>
                    {orderPlaced ? (
                        <div className="text-center py-5">
                            <h2 className="ltn__secondary-color">
                                Thank You!
                            </h2>

                            <h4>
                                Your order has been placed successfully.
                            </h4>

                            <p className="mt-3">
                                This is a demo checkout. No actual payment
                                has been processed.
                            </p>

                            <Link
                                to="/shop"
                                className="theme-btn-1 btn btn-effect-1 mt-3"
                            >
                                Continue Shopping
                            </Link>
                        </div>
                    ) : (
                        <Form onSubmit={handlePlaceOrder}>
                            <div className="ltn__checkout-inner">

                                {/* RETURNING CUSTOMER */}
                                <div className="ltn__checkout-single-content ltn__returning-customer-wrap">
                                    <h5>
                                        Returning customer?{" "}
                                        <a
                                            href="#returning-customer"
                                            className="ltn__secondary-color"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                setShowLogin(!showLogin);
                                            }}
                                        >
                                            Click here to login
                                        </a>
                                    </h5>

                                    <Collapse in={showLogin}>
                                        <div
                                            id="returning-customer"
                                            className="ltn__checkout-single-content-info"
                                        >
                                            <div className="ltn_coupon-code-form ltn__form-box">
                                                <p>
                                                    Please login your account.
                                                </p>

                                                <Row>
                                                    <Col md={6}>
                                                        <div className="input-item input-item-name ltn__custom-icon">
                                                            <Form.Control
                                                                type="text"
                                                                placeholder="Enter your name"
                                                            />
                                                        </div>
                                                    </Col>

                                                    <Col md={6}>
                                                        <div className="input-item input-item-email ltn__custom-icon">
                                                            <Form.Control
                                                                type="email"
                                                                placeholder="Enter email address"
                                                            />
                                                        </div>
                                                    </Col>
                                                </Row>

                                                <p className="mt-3">
                                                    <label className="input-info-save mb-0">
                                                        <input
                                                            type="checkbox"
                                                            checked={rememberMe}
                                                            onChange={(e) =>
                                                                setRememberMe(e.target.checked)
                                                            }
                                                        />{" "}
                                                        Remember me
                                                    </label>
                                                </p>

                                                <Button
                                                    type="button"
                                                    className="theme-btn-1 btn-effect-1 text-uppercase"
                                                >
                                                    Login
                                                </Button>

                                                <p className="mt-30">
                                                    <Link to="/register">
                                                        Lost your password?
                                                    </Link>
                                                </p>
                                            </div>
                                        </div>
                                    </Collapse>
                                </div>

                                {/* COUPON CODE */}
                                <div className="ltn__checkout-single-content ltn__coupon-code-wrap">
                                    <h5>
                                        Have a coupon?{" "}
                                        <a
                                            href="#coupon-code"
                                            className="ltn__secondary-color"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                setShowCoupon(!showCoupon);
                                            }}
                                        >
                                            Click here to enter your code
                                        </a>
                                    </h5>

                                    <Collapse in={showCoupon}>
                                        <div
                                            id="coupon-code"
                                            className="ltn__checkout-single-content-info"
                                        >
                                            <div className="ltn__coupon-code-form">
                                                <p>
                                                    If you have a coupon code,
                                                    please apply it below.
                                                </p>

                                                <div className="checkout-coupon-form">
                                                    <Form.Control
                                                        type="text"
                                                        placeholder="Coupon code"
                                                        value={coupon}
                                                        onChange={(e) =>
                                                            setCoupon(e.target.value)
                                                        }
                                                    />

                                                    <Button
                                                        type="button"
                                                        className="theme-btn-2 btn-effect-2 text-uppercase"
                                                        onClick={applyCoupon}
                                                    >
                                                        Apply Coupon
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                    </Collapse>
                                </div>

                                {/* BILLING DETAILS */}
                                <div className="ltn__checkout-single-content mt-50">
                                    <h4 className="title-2">
                                        Billing Details
                                    </h4>

                                    <div className="ltn__checkout-single-content-info">
                                        <h6>Personal Information</h6>

                                        <Row className="checkout-fields-row">
                                            <Col md={6}>
                                                <div className="input-item checkout-icon-field">
                                                    <i className="bi bi-person"></i>
                                                    <Form.Control
                                                        name="firstName"
                                                        placeholder="First name *"
                                                        value={billing.firstName}
                                                        onChange={handleChange}
                                                        required
                                                    />
                                                </div>
                                            </Col>

                                            <Col md={6}>
                                                <div className="input-item checkout-icon-field">
                                                    <i className="bi bi-person"></i>
                                                    <Form.Control
                                                        name="lastName"
                                                        placeholder="Last name *"
                                                        value={billing.lastName}
                                                        onChange={handleChange}
                                                        required
                                                    />
                                                </div>
                                            </Col>

                                            <Col md={6}>
                                                <div className="input-item checkout-icon-field">
                                                    <i className="bi bi-envelope"></i>
                                                    <Form.Control
                                                        type="email"
                                                        name="email"
                                                        placeholder="Email address *"
                                                        value={billing.email}
                                                        onChange={handleChange}
                                                        required
                                                    />
                                                </div>
                                            </Col>

                                            <Col md={6}>
                                                <div className="input-item checkout-icon-field">
                                                    <i className="bi bi-telephone"></i>
                                                    <Form.Control
                                                        type="tel"
                                                        name="phone"
                                                        placeholder="Phone number *"
                                                        value={billing.phone}
                                                        onChange={handleChange}
                                                        required
                                                    />
                                                </div>
                                            </Col>

                                            <Col md={6}>
                                                <div className="input-item checkout-icon-field">
                                                    <i className="bi bi-building"></i>
                                                    <Form.Control
                                                        name="company"
                                                        placeholder="Company name *"
                                                        value={billing.company}
                                                        onChange={handleChange}
                                                        required
                                                    />
                                                </div>
                                            </Col>

                                            <Col md={6}>
                                                <div className="input-item checkout-icon-field">
                                                    <i className="bi bi-geo-alt"></i>
                                                    <Form.Control
                                                        name="companyAddress"
                                                        placeholder="Company address *"
                                                        value={billing.companyAddress}
                                                        onChange={handleChange}
                                                        required
                                                    />
                                                </div>
                                            </Col>
                                        </Row>

                                        <Row>
                                            <Col lg={4} md={6}>
                                                <h6>Country</h6>

                                                <div className="input-item checkout-country-select">
                                                    <Form.Select
                                                        name="country"
                                                        value={billing.country}
                                                        onChange={handleChange}
                                                        required
                                                    >
                                                        <option value="">
                                                            Select Country
                                                        </option>
                                                        <option value="India">
                                                            India
                                                        </option>
                                                        <option value="Australia">
                                                            Australia
                                                        </option>
                                                        <option value="Canada">
                                                            Canada
                                                        </option>
                                                        <option value="China">
                                                            China
                                                        </option>
                                                        <option value="Morocco">
                                                            Morocco
                                                        </option>
                                                        <option value="Saudi Arabia">
                                                            Saudi Arabia
                                                        </option>
                                                        <option value="United Kingdom">
                                                            United Kingdom
                                                        </option>
                                                        <option value="United States">
                                                            United States
                                                        </option>
                                                    </Form.Select>
                                                </div>
                                            </Col>

                                            <Col lg={12}>
                                                <h6>Address</h6>

                                                <Row>
                                                    <Col md={6}>
                                                        <div className="input-item">
                                                            <Form.Control
                                                                name="address"
                                                                placeholder="House number and street name *"
                                                                value={billing.address}
                                                                onChange={handleChange}
                                                                required
                                                            />
                                                        </div>
                                                    </Col>

                                                    <Col md={6}>
                                                        <div className="input-item">
                                                            <Form.Control
                                                                name="apartment"
                                                                placeholder="Apartment, suite, unit etc. (optional)"
                                                                value={billing.apartment}
                                                                onChange={handleChange}
                                                            />
                                                        </div>
                                                    </Col>
                                                </Row>
                                            </Col>

                                            <Col lg={4} md={6}>
                                                <h6>Town / City</h6>
                                                <div className="input-item">
                                                    <Form.Control
                                                        name="city"
                                                        placeholder="City *"
                                                        value={billing.city}
                                                        onChange={handleChange}
                                                        required
                                                    />
                                                </div>
                                            </Col>

                                            <Col lg={4} md={6}>
                                                <h6>State</h6>
                                                <div className="input-item">
                                                    <Form.Control
                                                        name="state"
                                                        placeholder="State *"
                                                        value={billing.state}
                                                        onChange={handleChange}
                                                        required
                                                    />
                                                </div>
                                            </Col>

                                            <Col lg={4} md={6}>
                                                <h6>Zip</h6>
                                                <div className="input-item">
                                                    <Form.Control
                                                        name="zip"
                                                        placeholder="Zip *"
                                                        value={billing.zip}
                                                        onChange={handleChange}
                                                        required
                                                    />
                                                </div>
                                            </Col>
                                        </Row>

                                        <p>
                                            <label className="input-info-save mb-0">
                                                <input
                                                    type="checkbox"
                                                    checked={createAccount}
                                                    onChange={(e) =>
                                                        setCreateAccount(e.target.checked)
                                                    }
                                                />{" "}
                                                Create an account?
                                            </label>
                                        </p>

                                        <h6>Order Notes (optional)</h6>

                                        <div className="input-item input-item-textarea ltn__custom-icon">
                                            <Form.Control
                                                as="textarea"
                                                rows={4}
                                                name="notes"
                                                placeholder="Notes about your order, e.g. special notes for delivery."
                                                value={billing.notes}
                                                onChange={handleChange}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* PAYMENT METHOD AND CART TOTALS */}
                            <Row>
                                <Col lg={6}>
                                    <div className="ltn__checkout-payment-method mt-50">
                                        <h4 className="title-2">
                                            Payment Method
                                        </h4>

                                        <Accordion
                                            activeKey={paymentMethod}
                                            onSelect={(key) =>
                                                setPaymentMethod(key || "cod")
                                            }
                                        >
                                            <Accordion.Item eventKey="check">
                                                <Accordion.Header>
                                                    <span className="payment-radio"></span>
                                                    Check payments
                                                </Accordion.Header>
                                                <Accordion.Body>
                                                    Please send a check to Store
                                                    Name, Store Street, Store
                                                    Town, Store State / County,
                                                    Store Postcode.
                                                </Accordion.Body>
                                            </Accordion.Item>

                                            <Accordion.Item eventKey="cod">
                                                <Accordion.Header>
                                                    <span className="payment-radio"></span>
                                                    Cash on delivery
                                                </Accordion.Header>
                                                <Accordion.Body>
                                                    Pay with cash upon delivery.
                                                </Accordion.Body>
                                            </Accordion.Item>

                                            <Accordion.Item eventKey="paypal">
                                                <Accordion.Header>
                                                    <span className="payment-radio"></span>
                                                    PayPal
                                                    <img
                                                        src="/img/icons/payment-3.png"
                                                        alt="PayPal"
                                                        className="ms-2"
                                                    />
                                                </Accordion.Header>
                                                <Accordion.Body>
                                                    Pay via PayPal; you can pay
                                                    with your credit card if you
                                                    don’t have a PayPal account.
                                                </Accordion.Body>
                                            </Accordion.Item>
                                        </Accordion>

                                        <div className="ltn__payment-note mt-30 mb-30">
                                            <p>
                                                Your personal data will be used
                                                to process your order and
                                                support your experience
                                                throughout this website.
                                            </p>
                                        </div>

                                        <Button
                                            type="submit"
                                            className="theme-btn-1 btn-effect-1 text-uppercase checkout-place-order"
                                        >
                                            Place Order
                                        </Button>
                                    </div>
                                </Col>

                                {/* CART TOTALS */}
                                <Col lg={6}>
                                    <div className="shoping-cart-total mt-50">
                                        <h4 className="title-2">
                                            Cart Totals
                                        </h4>

                                        <Table className="table">
                                            <tbody>
                                                {initialOrder.map((item) => (
                                                    <tr key={item.id}>
                                                        <td>
                                                            {item.name}{" "}
                                                            <strong>
                                                                × {item.quantity}
                                                            </strong>
                                                        </td>
                                                        <td>
                                                            ${(item.price * item.quantity).toFixed(2)}
                                                        </td>
                                                    </tr>
                                                ))}

                                                <tr>
                                                    <td>Shipping and Handling</td>
                                                    <td>${shipping.toFixed(2)}</td>
                                                </tr>

                                                <tr>
                                                    <td>Vat</td>
                                                    <td>${vat.toFixed(2)}</td>
                                                </tr>

                                                {discount > 0 && (
                                                    <tr>
                                                        <td>Discount</td>
                                                        <td>
                                                            -${discount.toFixed(2)}
                                                        </td>
                                                    </tr>
                                                )}

                                                <tr>
                                                    <td>
                                                        <strong>Order Total</strong>
                                                    </td>
                                                    <td>
                                                        <strong>
                                                            ${total.toFixed(2)}
                                                        </strong>
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </Table>
                                    </div>
                                </Col>
                            </Row>
                        </Form>
                    )}
                </Container>
            </div>
            {/* CHECKOUT AREA END */}

            <BrandLogoArea />
        </>
    );
}

export default Checkout;

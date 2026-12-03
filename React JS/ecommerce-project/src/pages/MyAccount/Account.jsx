import { useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { Link } from "react-router";
import { toast } from "react-toastify";
import BrandLogoArea from "../../components/common/BrandLogoArea";

const Account = () => {
    const [activeTab, setActiveTab] = useState("dashboard");

    const [formData, setFormData] = useState({
        firstName: "Username",
        lastName: "",
        displayName: "Username",
        email: "alex@example.com",
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
    });

    const orders = [
        { id: 1, date: "Jun 22, 2025", status: "Pending", total: "$300.00" },
        { id: 2, date: "Nov 22, 2025", status: "Approved", total: "$200.00" },
        { id: 3, date: "Jan 12, 2026", status: "On Hold", total: "$990.00" },
    ];

    const downloads = [
        { name: "Flower Shop PSD Template", date: "Nov 22, 2025" },
        { name: "Flower Shop HTML Template", date: "Nov 10, 2025" },
        { name: "Flower Shop WordPress Theme", date: "Nov 12, 2025" },
    ];

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (
            formData.newPassword &&
            formData.newPassword !== formData.confirmPassword
        ) {
            toast.error("New password and confirm password do not match.");
            return;
        }

        setFormData({
            ...formData,
            currentPassword: "",
            newPassword: "",
            confirmPassword: "",
        });

        toast.success("Account details saved successfully!");
    };

    const tabs = [
        {
            id: "dashboard",
            title: "Dashboard",
            icon: "bi bi-house-door-fill",
        },
        {
            id: "orders",
            title: "Orders",
            icon: "bi bi-file-earmark-text-fill",
        },
        {
            id: "downloads",
            title: "Downloads",
            icon: "bi bi-arrow-down",
        },
        {
            id: "address",
            title: "address",
            icon: "bi bi-geo-alt-fill",
        },
        {
            id: "account-details",
            title: "Account Details",
            icon: "bi bi-person-fill",
        },
    ];

    return (
        <>
            {/* BREADCRUMB */}
            <div className="ltn__breadcrumb-area ltn__breadcrumb-area-4 ltn__breadcrumb-color-white--- account-page-breadcrumb">
                <Container>
                    <Row>
                        <Col lg={12}>
                            <div className="ltn__breadcrumb-inner text-center">
                                <h1 className="ltn__page-title">
                                    My Account
                                </h1>

                                <div className="ltn__breadcrumb-list">
                                    <ul>
                                        <li>
                                            <Link to="/">Home</Link>
                                        </li>

                                        <li>
                                            <i className="bi bi-chevron-right"></i>
                                        </li>

                                        <li>My Account</li>
                                    </ul>
                                </div>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </div>
            {/* BREADCRUMB AREA END */}

            {/* MY ACCOUNT AREA START */}
            <div className="liton__wishlist-area pb-50 account-page-area">
                <Container>
                    <Row>
                        <Col lg={12}>
                            <div className="ltn__product-tab-area">
                                <Row>

                                    {/* ACCOUNT SIDEBAR START */}
                                    <Col lg={4} md={4}>
                                        <div className="ltn__tab-menu-list mb-50">
                                            <div className="nav account-sidebar-nav">

                                                {tabs.map((tab) => (
                                                    <button
                                                        key={tab.id}
                                                        type="button"
                                                        className={`account-tab-btn ${activeTab === tab.id
                                                                ? "active show"
                                                                : ""
                                                            }`}
                                                        onClick={() =>
                                                            setActiveTab(tab.id)
                                                        }
                                                    >
                                                        {tab.title}

                                                        <i className={tab.icon}></i>
                                                    </button>
                                                ))}

                                                <Link
                                                    to="/login"
                                                    className="account-logout-link"
                                                >
                                                    Logout
                                                    <i className="bi bi-box-arrow-right"></i>
                                                </Link>

                                            </div>
                                        </div>
                                    </Col>
                                    {/* ACCOUNT SIDEBAR END */}

                                    {/* ACCOUNT TAB CONTENT START */}
                                    <Col lg={8} md={8}>
                                        <div className="tab-content account-tab-content">

                                            {/* DASHBOARD START */}
                                            {activeTab === "dashboard" && (
                                                <div className="tab-pane fade active show">
                                                    <div className="ltn__myaccount-tab-content-inner">

                                                        <div className="account-dashboard-box">
                                                            Hello{" "}
                                                            <strong>
                                                                {formData.displayName}
                                                            </strong>{" "}
                                                            (not{" "}
                                                            <strong>
                                                                {formData.displayName}
                                                            </strong>
                                                            ?{" "}
                                                            <Link to="/login">
                                                                Log out
                                                            </Link>
                                                            )
                                                        </div>

                                                        <div className="account-dashboard-box">
                                                            From your account
                                                            dashboard you can
                                                            view your{" "}
                                                            <button
                                                                type="button"
                                                                className="account-inline-btn"
                                                                onClick={() =>
                                                                    setActiveTab("orders")
                                                                }
                                                            >
                                                                recent orders
                                                            </button>
                                                            , manage your{" "}
                                                            <button
                                                                type="button"
                                                                className="account-inline-btn"
                                                                onClick={() =>
                                                                    setActiveTab("address")
                                                                }
                                                            >
                                                                shipping and
                                                                billing addresses
                                                            </button>
                                                            , and edit your
                                                            password and account
                                                            details.
                                                        </div>

                                                    </div>
                                                </div>
                                            )}
                                            {/* DASHBOARD END */}

                                            {/* ORDERS START */}
                                            {activeTab === "orders" && (
                                                <div className="tab-pane fade active show">
                                                    <div className="ltn__myaccount-tab-content-inner">

                                                        <h4 className="title-2">
                                                            Your Orders
                                                        </h4>

                                                        <div className="table-responsive">
                                                            <table className="table account-table">
                                                                <thead>
                                                                    <tr>
                                                                        <th>Order</th>
                                                                        <th>Date</th>
                                                                        <th>Status</th>
                                                                        <th>Total</th>
                                                                        <th>Action</th>
                                                                    </tr>
                                                                </thead>

                                                                <tbody>
                                                                    {orders.map((order) => (
                                                                        <tr key={order.id}>
                                                                            <td>
                                                                                #{order.id}
                                                                            </td>

                                                                            <td>
                                                                                {order.date}
                                                                            </td>

                                                                            <td>
                                                                                {order.status}
                                                                            </td>

                                                                            <td>
                                                                                {order.total}
                                                                            </td>

                                                                            <td>
                                                                                <Link to="/cart">
                                                                                    View
                                                                                </Link>
                                                                            </td>
                                                                        </tr>
                                                                    ))}
                                                                </tbody>
                                                            </table>
                                                        </div>

                                                    </div>
                                                </div>
                                            )}
                                            {/* ORDERS END */}

                                            {/* DOWNLOADS START */}
                                            {activeTab === "downloads" && (
                                                <div className="tab-pane fade active show">
                                                    <div className="ltn__myaccount-tab-content-inner">

                                                        <h4 className="title-2">
                                                            Your Downloads
                                                        </h4>

                                                        <div className="table-responsive">
                                                            <table className="table account-table">
                                                                <thead>
                                                                    <tr>
                                                                        <th>Product</th>
                                                                        <th>Date</th>
                                                                        <th>Expire</th>
                                                                        <th>Download</th>
                                                                    </tr>
                                                                </thead>

                                                                <tbody>
                                                                    {downloads.map((item, index) => (
                                                                        <tr key={index}>
                                                                            <td>
                                                                                {item.name}
                                                                            </td>

                                                                            <td>
                                                                                {item.date}
                                                                            </td>

                                                                            <td>
                                                                                Yes
                                                                            </td>

                                                                            <td>
                                                                                <a
                                                                                    href="#"
                                                                                    onClick={(e) => {
                                                                                        e.preventDefault();
                                                                                        toast.info(
                                                                                            "Demo download link is not available."
                                                                                        );
                                                                                    }}
                                                                                >
                                                                                    <i className="bi bi-download me-1"></i>
                                                                                    Download File
                                                                                </a>
                                                                            </td>
                                                                        </tr>
                                                                    ))}
                                                                </tbody>
                                                            </table>
                                                        </div>

                                                    </div>
                                                </div>
                                            )}
                                            {/* DOWNLOADS END */}

                                            {/* ADDRESS START */}
                                            {activeTab === "address" && (
                                                <div className="tab-pane fade active show">
                                                    <div className="ltn__myaccount-tab-content-inner">

                                                        <h4 className="title-2">
                                                            My Addresses
                                                        </h4>

                                                        <p>
                                                            The following addresses
                                                            will be used on the
                                                            checkout page by
                                                            default.
                                                        </p>

                                                        <Row>
                                                            <Col md={6} className="mb-4">
                                                                <h4>
                                                                    Billing Address

                                                                    <small>
                                                                        <button
                                                                            type="button"
                                                                            className="account-text-btn ms-2"
                                                                            onClick={() =>
                                                                                setActiveTab("account-details")
                                                                            }
                                                                        >
                                                                            Edit
                                                                        </button>
                                                                    </small>
                                                                </h4>

                                                                <address>
                                                                    <p>
                                                                        <strong>
                                                                            {formData.displayName}
                                                                        </strong>
                                                                    </p>

                                                                    <p>
                                                                        1355 Market
                                                                        St, Suite
                                                                        900
                                                                        <br />
                                                                        San
                                                                        Francisco,
                                                                        CA 94103
                                                                    </p>

                                                                    <p>
                                                                        Mobile:
                                                                        (123)
                                                                        456-7890
                                                                    </p>
                                                                </address>
                                                            </Col>

                                                            <Col md={6} className="mb-4">
                                                                <h4>
                                                                    Shipping Address

                                                                    <small>
                                                                        <button
                                                                            type="button"
                                                                            className="account-text-btn ms-2"
                                                                            onClick={() =>
                                                                                setActiveTab("account-details")
                                                                            }
                                                                        >
                                                                            Edit
                                                                        </button>
                                                                    </small>
                                                                </h4>

                                                                <address>
                                                                    <p>
                                                                        <strong>
                                                                            {formData.displayName}
                                                                        </strong>
                                                                    </p>

                                                                    <p>
                                                                        1355 Market
                                                                        St, Suite
                                                                        900
                                                                        <br />
                                                                        San
                                                                        Francisco,
                                                                        CA 94103
                                                                    </p>

                                                                    <p>
                                                                        Mobile:
                                                                        (123)
                                                                        456-7890
                                                                    </p>
                                                                </address>
                                                            </Col>
                                                        </Row>

                                                    </div>
                                                </div>
                                            )}
                                            {/* ADDRESS END */}

                                            {/* ACCOUNT DETAILS START */}
                                            {activeTab === "account-details" && (
                                                <div className="tab-pane fade active show">
                                                    <div className="ltn__myaccount-tab-content-inner mb-50">

                                                        <h4 className="title-2">
                                                            Account Details
                                                        </h4>

                                                        <p>
                                                            Update your personal
                                                            information and
                                                            password.
                                                        </p>

                                                        <div className="ltn__form-box">
                                                            <Form onSubmit={handleSubmit}>

                                                                <Row className="mb-4">
                                                                    <Col md={6}>
                                                                        <Form.Group className="mb-3">
                                                                            <Form.Label>
                                                                                First name:
                                                                            </Form.Label>

                                                                            <Form.Control
                                                                                type="text"
                                                                                name="firstName"
                                                                                value={formData.firstName}
                                                                                onChange={handleChange}
                                                                                required
                                                                            />
                                                                        </Form.Group>
                                                                    </Col>

                                                                    <Col md={6}>
                                                                        <Form.Group className="mb-3">
                                                                            <Form.Label>
                                                                                Last name:
                                                                            </Form.Label>

                                                                            <Form.Control
                                                                                type="text"
                                                                                name="lastName"
                                                                                value={formData.lastName}
                                                                                onChange={handleChange}
                                                                                required
                                                                            />
                                                                        </Form.Group>
                                                                    </Col>

                                                                    <Col md={6}>
                                                                        <Form.Group className="mb-3">
                                                                            <Form.Label>
                                                                                Display Name:
                                                                            </Form.Label>

                                                                            <Form.Control
                                                                                type="text"
                                                                                name="displayName"
                                                                                value={formData.displayName}
                                                                                onChange={handleChange}
                                                                                required
                                                                            />
                                                                        </Form.Group>
                                                                    </Col>

                                                                    <Col md={6}>
                                                                        <Form.Group className="mb-3">
                                                                            <Form.Label>
                                                                                Display Email:
                                                                            </Form.Label>

                                                                            <Form.Control
                                                                                type="email"
                                                                                name="email"
                                                                                value={formData.email}
                                                                                onChange={handleChange}
                                                                                required
                                                                            />
                                                                        </Form.Group>
                                                                    </Col>
                                                                </Row>

                                                                <fieldset className="account-password-fieldset">
                                                                    <legend>
                                                                        Password Change
                                                                    </legend>

                                                                    <Form.Group className="mb-3">
                                                                        <Form.Label>
                                                                            Current password:
                                                                        </Form.Label>

                                                                        <Form.Control
                                                                            type="password"
                                                                            name="currentPassword"
                                                                            value={formData.currentPassword}
                                                                            onChange={handleChange}
                                                                            placeholder="Current password"
                                                                        />
                                                                    </Form.Group>

                                                                    <Form.Group className="mb-3">
                                                                        <Form.Label>
                                                                            New password:
                                                                        </Form.Label>

                                                                        <Form.Control
                                                                            type="password"
                                                                            name="newPassword"
                                                                            value={formData.newPassword}
                                                                            onChange={handleChange}
                                                                            placeholder="New password"
                                                                        />
                                                                    </Form.Group>

                                                                    <Form.Group className="mb-4">
                                                                        <Form.Label>
                                                                            Confirm new password:
                                                                        </Form.Label>

                                                                        <Form.Control
                                                                            type="password"
                                                                            name="confirmPassword"
                                                                            value={formData.confirmPassword}
                                                                            onChange={handleChange}
                                                                            placeholder="Confirm new password"
                                                                        />
                                                                    </Form.Group>
                                                                </fieldset>

                                                                <div className="btn-wrapper">
                                                                    <Button
                                                                        type="submit"
                                                                        className="btn theme-btn-1 btn-effect-1 text-uppercase account-save-btn"
                                                                    >
                                                                        Save Changes
                                                                    </Button>
                                                                </div>

                                                            </Form>
                                                        </div>

                                                    </div>
                                                </div>
                                            )}
                                            {/* ACCOUNT DETAILS END */}

                                        </div>
                                    </Col>
                                    {/* ACCOUNT TAB CONTENT END */}

                                </Row>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </div>
            {/* MY ACCOUNT AREA END */}

            <BrandLogoArea />
        </>
    );
};

export default Account;
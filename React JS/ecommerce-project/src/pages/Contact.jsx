
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { useState } from "react";
import { toast } from "react-toastify";
import BrandLogoArea from "../components/common/BrandLogoArea";

const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        toast.success("Your message has been submitted successfully!");

        setFormData({
            name: "",
            email: "",
            phone: "",
            subject: "",
            message: "",
        });
    };

    return (
        <>
            {/* Breadcrumb */}
            <div className="ltn__breadcrumb-area contact-breadcrumb">
                <Container>
                    <Row>
                        <Col lg={12}>
                            <div className="ltn__breadcrumb-inner text-center">
                                <h1>Contact Us</h1>
                                <ul className="contact-breadcrumb-list">
                                    <li>Home</li>
                                    <li><i className="bi bi-chevron-right"></i></li>
                                    <li>Contact Us</li>
                                </ul>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </div>

            {/* Contact Information */}
            <div className="ltn__contact-address-area mb-60">
                <Container>
                    <Row>
                        <Col lg={3} md={6} className="mb-4">
                            <div className="contact-info-card">
                                <i className="icon-location-pin"></i>
                                <h3>Email Address</h3>
                                <p>info@fiama.com</p>
                                <p>support@fiama.com</p>
                            </div>
                        </Col>

                        <Col lg={3} md={6} className="mb-4">
                            <div className="contact-info-card">
                                <i className="icon-phone"></i>
                                <h3>Phone Number</h3>
                                <p>+91 98765 43210</p>
                                <p>+91 12345 67890</p>
                            </div>
                        </Col>

                        <Col lg={3} md={6} className="mb-4">
                            <div className="contact-info-card">
                                <i className="icon-envelope"></i>
                                <h3>Email & Web</h3>
                                <p>info@fiama.com</p>
                                <p>www.fiama.com</p>
                            </div>
                        </Col>

                        <Col lg={3} md={6} className="mb-4">
                            <div className="contact-info-card">
                                <i className="icon-speedometer"></i>
                                <h3>Opening Hours</h3>
                                <p>Mon to Sat: 9 AM to 8 PM</p>
                                <p>Sunday - Off</p>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </div>

            {/* Google Map */}
            <div className="contact-map-area">
                <Container>
                    <Row>
                        <Col lg={12}>
                            <div className="contact-map">
                                <iframe
                                    title="Google Map"
                                    src="https://www.google.com/maps?q=New%20Delhi&output=embed"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    loading="lazy"
                                    allowFullScreen
                                ></iframe>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </div>

            {/* Contact Form */}
            <div className="ltn__contact-message-area mt-100 mb-80">
                <Container>
                    <Row>
                        <Col lg={12}>
                            <div className="contact-form-box">
                                <h3 className="text-center mb-5">
                                    Need Our Help! Please Send an Email.
                                </h3>

                                <Form onSubmit={handleSubmit}>
                                    <Row>
                                        <Col md={5}>
                                            <Form.Control
                                                className="contact-input"
                                                type="text"
                                                name="name"
                                                placeholder="Name:"
                                                value={formData.name}
                                                onChange={handleChange}
                                                required
                                            />

                                            <Form.Control
                                                className="contact-input"
                                                type="email"
                                                name="email"
                                                placeholder="Email:"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                            />

                                            <Form.Control
                                                className="contact-input"
                                                type="tel"
                                                name="phone"
                                                placeholder="Phone Number:"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                required
                                            />

                                            <Form.Control
                                                className="contact-input"
                                                type="text"
                                                name="subject"
                                                placeholder="Your Title:"
                                                value={formData.subject}
                                                onChange={handleChange}
                                                required
                                            />
                                        </Col>

                                        <Col md={7}>
                                            <Form.Control
                                                className="contact-textarea"
                                                as="textarea"
                                                rows={10}
                                                name="message"
                                                placeholder="Enter message"
                                                value={formData.message}
                                                onChange={handleChange}
                                                required
                                            />
                                        </Col>

                                        <Col lg={12}>
                                            <Button
                                                type="submit"
                                                className="btn theme-btn-1 btn-effect-1 text-uppercase contact-submit-btn"
                                            >
                                                Send Message
                                            </Button>
                                        </Col>
                                    </Row>
                                </Form>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </div>

            <BrandLogoArea />
        </>
    );
};

export default Contact;


import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { Link } from "react-router";
import BrandLogoArea from "../../components/common/BrandLogoArea";

function Register() {
    return (
        <>
            {/* BREADCRUMB AREA START */}
            <div className="ltn__breadcrumb-area ltn__breadcrumb-area-4 ltn__breadcrumb-color-white---">
                <Container>
                    <Row>
                        <Col lg={12}>
                            <div className="ltn__breadcrumb-inner text-center">
                                <h1 className="ltn__page-title">Account</h1>
                                <div className="ltn__breadcrumb-list">
                                    <ul>
                                        <li><Link to="/">Home</Link></li>
                                        <li><i className="bi bi-chevron-right"></i></li>
                                        <li>Register</li>
                                    </ul>
                                </div>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </div>
            {/* BREADCRUMB AREA END */}

            {/* REGISTER AREA START */}
            <div className="ltn__login-area pb-90">
                <Container>
                    <Row>
                        <Col lg={12}>
                            <div className="section-title-area text-center">
                                <h1>
                                    Register <br />
                                    Your Account
                                </h1>
                                <p>
                                    Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                                    <br />
                                    Sit aliquid, Non distinctio vel iste.
                                </p>
                            </div>
                        </Col>
                    </Row>

                    <Row>
                        <Col lg={6} className="offset-lg-3">
                            <div className="account-login-inner">
                                <Form
                                    className="ltn__form-box contact-form-box"
                                    onSubmit={(e) => e.preventDefault()}
                                >
                                    <Form.Control
                                        type="text"
                                        placeholder="First Name"
                                        required
                                    />

                                    <Form.Control
                                        type="text"
                                        placeholder="Last Name"
                                        required
                                    />

                                    <Form.Control
                                        type="email"
                                        placeholder="Email*"
                                        required
                                    />

                                    <Form.Control
                                        type="password"
                                        placeholder="Password*"
                                        required
                                    />

                                    <Form.Control
                                        type="password"
                                        placeholder="Confirm Password*"
                                        required
                                    />

                                    <Form.Group className="mb-3">
                                        <Form.Check
                                            type="checkbox"
                                            className="checkbox-inline"
                                            label="I consent to processing my personal data in order to send personalized marketing material in accordance with the consent form and the privacy policy."
                                        />
                                    </Form.Group>

                                    <Form.Group className="mb-3">
                                        <Form.Check
                                            type="checkbox"
                                            className="checkbox-inline"
                                            label='By clicking "create account", I consent to the privacy policy.'
                                        />
                                    </Form.Group>

                                    <div className="btn-wrapper">
                                        <Button
                                            type="submit"
                                            className="theme-btn-1 btn reverse-color btn-block"
                                        >
                                            CREATE ACCOUNT
                                        </Button>
                                    </div>
                                </Form>

                                <div className="by-agree text-center">
                                    <p>By creating an account, you agree to our:</p>

                                    <p>
                                        <Link to="/terms">TERMS OF CONDITIONS</Link>
                                        &nbsp; | &nbsp;
                                        <Link to="/privacy-policy">PRIVACY POLICY</Link>
                                    </p>

                                    <div className="go-to-btn mt-50">
                                        <Link to="/login">
                                            ALREADY HAVE AN ACCOUNT ?
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </div>
            {/* REGISTER AREA END */}

            <BrandLogoArea />
        </>
    );
}

export default Register;


import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { Link } from "react-router";
import BrandLogoArea from "../../components/common/BrandLogoArea";

function Login() {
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
                                        <li>Login</li>
                                    </ul>
                                </div>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </div>
            {/* BREADCRUMB AREA END */}

            {/* LOGIN AREA START */}
            <div className="ltn__login-area pb-85">
                <Container>
                    <Row>
                        <Col lg={12}>
                            <div className="section-title-area text-center">
                                <h1>
                                    Sign In <br />
                                    To Your Account
                                </h1>

                                <p>
                                    Lorem ipsum dolor, sit amet consectetur
                                    adipisicing elit. <br />
                                    Sit aliquid, Non distinctio vel iste.
                                </p>
                            </div>
                        </Col>
                    </Row>

                    <Row>
                        <Col lg={6}>
                            <div className="account-login-inner">
                                <Form
                                    className="ltn__form-box contact-form-box"
                                    onSubmit={(e) => e.preventDefault()}
                                >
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

                                    <div className="btn-wrapper mt-0">
                                        <Button
                                            type="submit"
                                            className="theme-btn-1 btn btn-block"
                                        >
                                            SIGN IN
                                        </Button>
                                    </div>

                                    <div className="go-to-btn mt-20">
                                        <Link to="/forgot-password">
                                            <small>
                                                FORGOTTEN YOUR PASSWORD?
                                            </small>
                                        </Link>
                                    </div>
                                </Form>
                            </div>
                        </Col>

                        <Col lg={6}>
                            <div className="account-create text-center pt-50">
                                <h4>DON'T HAVE AN ACCOUNT?</h4>

                                <p>
                                    Add items to your wishlist, get
                                    personalised recommendations, check out
                                    more quickly and track your orders.
                                </p>

                                <div className="btn-wrapper">
                                    <Link
                                        to="/register"
                                        className="theme-btn-1 btn black-btn"
                                    >
                                        CREATE ACCOUNT
                                    </Link>
                                </div>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </div>
            {/* LOGIN AREA END */}

            <BrandLogoArea />
        </>
    );
}

export default Login;

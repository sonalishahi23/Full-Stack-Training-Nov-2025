import { Container, Row, Col } from "react-bootstrap";

function BrandLogoArea() {
    return (
        <>
            {/* BRAND LOGO AREA */}
            <div className="ltn__brand-logo-area ltn__brand-logo-1 section-bg-1 pt-35 pb-35 plr--5">
                <Container fluid>
                    <Row className="align-items-center justify-content-center">

                        <Col lg={2} md={3} sm={4} xs={6}>
                            <div className="ltn__brand-logo-item text-center">
                                <img src="/img/brand-logo/1.png" alt="Brand Logo 1" />
                            </div>
                        </Col>

                        <Col lg={2} md={3} sm={4} xs={6}>
                            <div className="ltn__brand-logo-item text-center">
                                <img src="/img/brand-logo/2.png" alt="Brand Logo 2" />
                            </div>
                        </Col>

                        <Col lg={2} md={3} sm={4} xs={6}>
                            <div className="ltn__brand-logo-item text-center">
                                <img src="/img/brand-logo/3.png" alt="Brand Logo 3" />
                            </div>
                        </Col>

                        <Col lg={2} md={3} sm={4} xs={6}>
                            <div className="ltn__brand-logo-item text-center">
                                <img src="/img/brand-logo/4.png" alt="Brand Logo 4" />
                            </div>
                        </Col>

                        <Col lg={2} md={3} sm={4} xs={6}>
                            <div className="ltn__brand-logo-item text-center">
                                <img src="/img/brand-logo/5.png" alt="Brand Logo 5" />
                            </div>
                        </Col>

                        <Col lg={2} md={3} sm={4} xs={6}>
                            <div className="ltn__brand-logo-item text-center">
                                <img src="/img/brand-logo/1.png" alt="Brand Logo 6" />
                            </div>
                        </Col>

                    </Row>
                </Container>
            </div>
        
        </>
    );
}

export default BrandLogoArea;
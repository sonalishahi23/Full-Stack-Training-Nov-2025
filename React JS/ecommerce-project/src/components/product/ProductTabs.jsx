import { Container, Tabs, Tab } from "react-bootstrap";
import ProductReviews from "./ProductReviews";

function ProductTabs() {
    return (
        <div className="ltn__shop-details-tab-area pb-60">
            <Container>
                <div className="ltn__shop-details-tab-inner">
                    <Tabs
                        defaultActiveKey="description"
                        id="product-details-tabs"
                        className="ltn__shop-details-tab-menu"
                    >
                        <Tab eventKey="description" title="Description">
                            <div className="ltn__shop-details-tab-content-inner text-center">
                                <p>
                                    Lorem ipsum dolor sit amet, consectetur
                                    adipisicing elit, sed do eiusmod tempor
                                    incididunt ut labore et dolore magna
                                    aliqua. Ut enim ad minim veniam, quis nost
                                    exercit ullamco laboris nisi ut aliquip ex
                                    ea commodo consequat. Duis aute irure dolor
                                    in reprehenderit in voluptate velit esse
                                    cillum dolore eu fugiat nulla pariatur.
                                    Sed ut perspiciatis unde omnis iste natus
                                    error sit voluptatem accusantium
                                    doloremque laudantium.
                                </p>
                            </div>
                        </Tab>

                        <Tab eventKey="reviews" title="Reviews">
                            <ProductReviews />
                        </Tab>

                        <Tab eventKey="shipping" title="Shipping">
                            <div className="ltn__shop-details-tab-content-inner">
                                <h4 className="title-2">
                                    Shipping policy for our store
                                </h4>

                                <p>
                                    Lorem ipsum dolor sit amet, consectetur
                                    adipisicing elit. Nam voluptates rerum
                                    neque ea libero numquam officiis ipsum.
                                </p>

                                <ul>
                                    <li>1-2 business days (Typically by end of day)</li>
                                    <li>
                                        <a href="#guarantee">
                                            30 days money back guarantee
                                        </a>
                                    </li>
                                    <li>24/7 live support</li>
                                    <li>Easy returns and refunds</li>
                                    <li>Secure payment options</li>
                                </ul>

                                <p>
                                    For more information about delivery and
                                    returns, please contact our customer
                                    support team.
                                </p>
                            </div>
                        </Tab>
                    </Tabs>
                </div>
            </Container>
        </div>
    );
}

export default ProductTabs;
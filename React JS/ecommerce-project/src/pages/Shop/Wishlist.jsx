
import { Container, Row, Col, Table, Button } from "react-bootstrap";
import { Link } from "react-router";
import { toast } from "react-toastify";
import BrandLogoArea from "../../components/common/BrandLogoArea";

function Wishlist() {

    const removeItem = () => {
        toast.success("Product removed from wishlist!");
    };

    const addToCart = () => {
        toast.success("Product added to cart!");
    };

    return (
        <>
            {/* BREADCRUMB AREA */}
            <div className="ltn__breadcrumb-area ltn__breadcrumb-area-4 ltn__breadcrumb-color-white---">
                <Container>
                    <Row> 
                        <Col lg={12}>
                            <div className="ltn__breadcrumb-inner text-center">
                                <h1 className="ltn__page-title">Wishlist</h1>

                                <div className="ltn__breadcrumb-list">
                                    <ul>
                                        <li><Link to="/">Home</Link></li>
                                        <li><i className="bi bi-chevron-right"></i></li>
                                        <li>Wishlist</li>
                                    </ul>
                                </div>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </div>

            {/* WISHLIST AREA */}
            <div className="liton__wishlist-area mb-85">
                <Container>
                    <Row>
                        <Col lg={12}>
                            <div className="shoping-cart-inner">
                                <div className="shoping-cart-table table-responsive">
                                    <Table className="table">
                                        <tbody>
                                            {/* PRODUCT 1 */}
                                            <tr>
                                                <td className="cart-product-remove">
                                                    <button type="button" className="border-0 bg-transparent" onClick={removeItem}>
                                                        ×
                                                    </button>
                                                </td>

                                                <td className="cart-product-image">
                                                    <Link to="/product-details">
                                                        <img src="/img/product/1 copy.png" alt="Brake Conversion Kit" />
                                                    </Link>
                                                </td>

                                                <td className="cart-product-info">
                                                    <h4>
                                                        <Link to="/product-details">Brake Conversion Kit</Link>
                                                    </h4>
                                                </td>

                                                <td className="cart-product-price">$85.00</td>
                                                <td className="cart-product-stock">In Stock</td>

                                                <td className="cart-product-add-cart">
                                                    <Button className="submit-button-1 wishlist-cart-btn" onClick={addToCart}>
                                                        Add to Cart
                                                    </Button>
                                                </td>
                                            </tr>

                                            {/* PRODUCT 2 */}
                                            <tr>
                                                <td className="cart-product-remove">
                                                    <button type="button" className="border-0 bg-transparent" onClick={removeItem}>×</button>
                                                </td>

                                                <td className="cart-product-image">
                                                    <Link to="/product-details">
                                                        <img src="/img/product/2 copy.png" alt="Shock Mount Insulator" />
                                                    </Link>
                                                </td>

                                                <td className="cart-product-info">
                                                    <h4>
                                                        <Link to="/product-details">Shock Mount Insulator</Link>
                                                    </h4>
                                                </td>

                                                <td className="cart-product-price">$89.00</td>
                                                <td className="cart-product-stock">In Stock</td>

                                                <td className="cart-product-add-cart">
                                                    <Button className="submit-button-1 wishlist-cart-btn" onClick={addToCart}>
                                                        Add to Cart
                                                    </Button>
                                                </td>
                                            </tr>

                                            {/* PRODUCT 3 */}
                                            <tr>
                                                <td className="cart-product-remove">
                                                    <button type="button" className="border-0 bg-transparent" onClick={removeItem}>×</button>
                                                </td>

                                                <td className="cart-product-image">
                                                    <Link to="/product-details">
                                                        <img src="/img/product/4 copy.png" alt="Tail Light Lens" />
                                                    </Link>
                                                </td>

                                                <td className="cart-product-info">
                                                    <h4>
                                                        <Link to="/product-details">Tail Light Lens</Link>
                                                    </h4>
                                                </td>

                                                <td className="cart-product-price">$149.00</td>
                                                <td className="cart-product-stock">In Stock</td>

                                                <td className="cart-product-add-cart">
                                                    <Button className="submit-button-1 wishlist-cart-btn" onClick={addToCart}>
                                                        Add to Cart
                                                    </Button>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </Table>
                                </div>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </div>

            <BrandLogoArea />
        </>
    );
}

export default Wishlist;

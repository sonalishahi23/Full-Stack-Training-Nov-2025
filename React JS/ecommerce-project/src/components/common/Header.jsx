import { Link, useLocation } from "react-router";
import { useEffect, useState } from "react";


function Header() {
    const location = useLocation();
    const [menuKey, setMenuKey] = useState(0);

    useEffect(() => {
        setMenuKey(prev => prev + 1);
    }, [location.pathname]);

    return (
        <header className="ltn__header-area ltn__header-3 section-bg-6">

            {/* Header */}
            <div className="ltn__header-middle-area">
                <div className="container">
                    <div className="row align-items-center">

                        <div className="col">
                            <div className="site-logo">
                                <Link to="/">
                                    <img src="/img/logo.png" alt="Fiama Logo" />
                                </Link>
                            </div>
                        </div>

                        <div className="col header-contact-serarch-column d-none d-xl-block">
                            <div className="header-contact-search">

                                <div className="header-feature-item">
                                    <div className="header-feature-icon">
                                        <i className="icon-phone"></i>
                                    </div>
                                    <div className="header-feature-info">
                                        <h6>Phone</h6>
                                        <p>
                                            <a href="tel:0123456789">+0123-456-789</a>
                                        </p>
                                    </div>
                                </div>

                                <div className="header-search-2">
                                    <form onSubmit={(e) => e.preventDefault()}>
                                        <input
                                            type="text"
                                            name="search"
                                            placeholder="Search here..."
                                        />
                                        <button type="submit">
                                            <span>
                                                <i className="icon-magnifier"></i>
                                            </span>
                                        </button>
                                    </form>
                                </div>

                            </div>
                        </div>

                        <div className="col">
                            <div className="ltn__header-options">
                                <ul>
                                    <li>
                                        <Link to="/wishlist">
                                            <i className="icon-heart"></i>
                                        </Link>
                                    </li>

                                    <li>
                                        <div className="mini-cart-icon mini-cart-icon-2">
                                            <Link to="/cart">
                                                <span className="mini-cart-icon">
                                                    <i className="icon-handbag"></i>
                                                    <sup>2</sup>
                                                </span>
                                                <h6>
                                                    <span>Your Cart</span>
                                                    <span className="ltn__secondary-color">$89.25</span>
                                                </h6>
                                            </Link>
                                        </div>
                                    </li>



                                    <li>
                                        <div className="mobile-menu-toggle d-lg-none">
                                            <Link to="/shop">
                                                <i className="icon-menu"></i>
                                            </Link>
                                        </div>
                                    </li>

                                </ul>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* Header Bottom Area */}
            <div className="header-bottom-area ltn__border-top ltn__header-sticky ltn__sticky-bg-white d-none d-lg-block">
                <div className="container">
                    <div className="row">
                        <div className="col header-menu-column justify-content-center">

                            <div className="sticky-logo">
                                <div className="site-logo">
                                    <Link to="/">
                                        <img src="/img/logo.png" alt="Fiama Logo" />
                                    </Link>
                                </div>
                            </div>

                            <div className="header-menu header-menu-2">
                                <nav>
                                    <div className="ltn__main-menu" key={menuKey}>
                                        <ul>
                                            <li className="menu-item-has-children">
                                                <Link to="/">HOME</Link>
                                                <ul className="sub-menu">
                                                    <li><Link to="/">Home Style - 01</Link></li>
                                                    <li><Link to="/">Home Style - 02</Link></li>
                                                    <li><Link to="/">Home Style - 03</Link></li>
                                                    <li><Link to="/">Home Style - 04</Link></li>
                                                </ul>
                                            </li>
                                            <li className="menu-icon">
                                                <Link to="/">PAGES</Link>

                                                <ul className="mega-menu column-4">
                                                    <li>
                                                        <Link to="/">Inner Pages</Link>
                                                        <ul>
                                                            <li><Link to="/about">About Us</Link></li>
                                                            <li><Link to="/portfolio">Portfolio</Link></li>
                                                            <li><Link to="/portfolio-2">Portfolio - 02</Link></li>
                                                            <li><Link to="/portfolio-details">Portfolio Details</Link></li>
                                                            <li><Link to="/faq">FAQ</Link></li>
                                                        </ul>
                                                    </li>

                                                    <li>
                                                        <Link to="/">Inner Pages</Link>
                                                        <ul>
                                                            <li><Link to="/">Google Map Locations</Link></li>
                                                            <li><Link to="/">404</Link></li>
                                                            <li><Link to="/">Contact</Link></li>
                                                            <li><Link to="/">Coming Soon</Link></li>
                                                        </ul>
                                                    </li>

                                                    <li>
                                                        <Link to="/">Shop Pages</Link>
                                                        <ul>
                                                            <li><Link to="/shop">Shop</Link></li>
                                                            <li><Link to="/">Shop Grid</Link></li>
                                                            <li><Link to="/shop">Shop Left sidebar</Link></li>
                                                            <li><Link to="/">Shop Right sidebar</Link></li>
                                                            <li><Link to="/product-details">Shop Details</Link></li>
                                                        </ul>
                                                    </li>

                                                    <li>
                                                        <Link to="/">Blog Pages</Link>
                                                        <ul>
                                                            <li><Link to="/">News</Link></li>
                                                            <li><Link to="/">News Grid</Link></li>
                                                            <li><Link to="/">News Left sidebar</Link></li>
                                                            <li><Link to="/">News Right sidebar</Link></li>
                                                            <li><Link to="/">News Details</Link></li>
                                                        </ul>
                                                    </li>
                                                </ul>
                                            </li>
                                            <li className="menu-item-has-children">
                                                <Link to="/">SHOP</Link>
                                                <ul className="sub-menu">
                                                    <li><Link to="/shop">Shop</Link></li>
                                                    <li><Link to="/">Shop Grid</Link></li>
                                                    <li><Link to="/shop">Shop Left Sidebar</Link></li>
                                                    <li><Link to="/">Shop Right Sidebar</Link></li>
                                                    <li><Link to="/product-details">Shop Details</Link></li>
                                                    <li className="menu-item-has-children other-pages-menu">
                                                        <Link to="#">OTHER PAGES</Link>

                                                        <ul className="sub-menu">
                                                            <li><Link to="/cart">Cart</Link></li>
                                                            <li><Link to="/wishlist">Wishlist</Link></li>
                                                            <li><Link to="/checkout">Checkout</Link></li>
                                                            <li><Link to="/account">My Account</Link></li>
                                                            <li><Link to="/login">Sign In</Link></li>
                                                            <li><Link to="/register">Sign Up</Link></li>
                                                        </ul>
                                                    </li>
                                                </ul>
                                            </li>

                                            <li className="menu-item-has-children">
                                                <Link to="/">MY ACCOUNT</Link>
                                                <ul className="sub-menu">
                                                    <li><Link to="/account">My Account</Link></li>
                                                    <li><Link to="/register">Register</Link></li>
                                                    <li><Link to="/login">Login </Link></li>
                                                    <li><Link to="/wishlist">Wishlist</Link></li>
                                                    <li><Link to="/cart">Cart</Link></li>
                                                    <li><Link to="/checkout">Checkout</Link></li>
                                                    
                                                </ul>
                                            </li>

                                            <li className="menu-item-has-children">
                                                <Link to="/contact">CONTACT</Link>
                                            </li>
                                        </ul>
                                    </div>
                                </nav>
                            </div>

                        </div>
                    </div>
                </div>
            </div>

        </header>
    );
}

export default Header;

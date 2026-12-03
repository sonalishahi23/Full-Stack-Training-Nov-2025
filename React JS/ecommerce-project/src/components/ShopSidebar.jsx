import { useState } from "react";
import { Form } from "react-bootstrap";

const categories = [
    "Clothing",
    "Bags",
    "Shoes",
    "Jewelry",
    "Accessories",
    "Food / Drink Store",
    "Gift Store",
    "Watch",
    "Uncategorized",
    "Other"
];

const colors = ["theme", "green-2", "blue-2", "white", "red", "yellow"];

const sizes = ["S", "M", "L", "XL", "XXL"];

function ShopSidebar() {
    const minLimit = 50;
    const maxLimit = 5000;

    const [minPrice, setMinPrice] = useState(50);
    const [maxPrice, setMaxPrice] = useState(1500);

    const minPercent =
        ((minPrice - minLimit) / (maxLimit - minLimit)) * 100;

    const maxPercent =
        ((maxPrice - minLimit) / (maxLimit - minLimit)) * 100;

    return (
        <aside className="shop-sidebar">

            {/* Search */}
            <div className="widget ltn__search-widget">
                <h4 className="ltn__widget-title">Search</h4>
                <form action="#">
                    <input type="text" placeholder="Search your keyword..." />
                    <button type="submit">
                        <i className="fas fa-search"></i>
                    </button>
                </form>
            </div>

            {/* Price Range */}
            <div className="widget ltn__price-filter-widget">
                <h4 className="ltn__widget-title pb-2 mb-3 border-bottom text-dark fw-normal">
                    Price
                </h4>

                <div className="d-flex justify-content-between mb-3 text-dark">
                    <span>Your range:</span>
                    <span>${minPrice} - ${maxPrice}</span>
                </div>

                <div
                    className="position-relative d-flex align-items-center"
                    style={{ height: "24px" }}
                >
                    <div
                        className="w-100"
                        style={{
                            height: "3px",
                            backgroundColor: "#555"
                        }}
                    />

                    <div
                        className="position-absolute"
                        style={{
                            height: "4px",
                            backgroundColor: "#e4547f",
                            left: `${minPercent}%`,
                            width: `${maxPercent - minPercent}%`
                        }}
                    />

                    <Form.Range
                        min={minLimit}
                        max={maxLimit}
                        value={minPrice}
                        onChange={(e) =>
                            setMinPrice(
                                Math.min(Number(e.target.value), maxPrice - 10)
                            )
                        }
                        className="dual-range position-absolute w-100 m-0"
                    />

                    <Form.Range
                        min={minLimit}
                        max={maxLimit}
                        value={maxPrice}
                        onChange={(e) =>
                            setMaxPrice(
                                Math.max(Number(e.target.value), minPrice + 10)
                            )
                        }
                        className="dual-range position-absolute w-100 m-0"
                    />
                </div>
            </div>

            {/* Categories */}
            <div className="widget ltn__menu-widget">
                <h4 className="ltn__widget-title">Categories</h4>
                <ul>
                    {categories.map((category, index) => (
                        <li key={index}>
                            <a href="#category">{category}</a>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Color */}
            <div className="widget ltn__color-widget">
                <h4 className="ltn__widget-title">Color</h4>
                <ul>
                    {colors.map((color) => (
                        <li className={color} key={color}>
                            <a href="#color"></a>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Size */}
            <div className="widget ltn__size-widget">
                <h4 className="ltn__widget-title">Size</h4>
                <ul>
                    {sizes.map((size) => (
                        <li key={size}>
                            <a href="#size">{size}</a>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Tags */}
            <div className="widget ltn__tagcloud-widget">
                <h4 className="ltn__widget-title">Tags</h4>
                <ul>
                    {[
                        "Popular", "desgin", "ux", "usability", "develop",
                        "icon", "Car", "Service", "Repairs", "Auto Parts",
                        "Oil", "Dealer", "Oil Change", "Body Color"
                    ].map((tag) => (
                        <li key={tag}>
                            <a href="#tag">{tag}</a>
                        </li>
                    ))}
                </ul>
            </div>

        </aside>
    );
}

export default ShopSidebar;
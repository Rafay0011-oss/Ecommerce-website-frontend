import "./Header.css";
import { useState } from "react";
import { FaUser, FaHeart, FaShoppingCart, FaBars } from "react-icons/fa";

import logo from "../assets/logo-colored.png";
import AE from "../assets/AE@2x.png";
import CN from "../assets/CN@2x.png";
import DE from "../assets/DE@2x.png";
import DK from "../assets/DK@2x.png";
import FR from "../assets/FR@2x.png";
import GB from "../assets/GB@2x.png";
import IT from "../assets/IT@2x.png";
import RU from "../assets/RU@2x.png";
import US from "../assets/US@2x.png";
import downarrow from "../assets/Vector2.png";

export default function Header() {

  const [open, setOpen] = useState(false);

  const [selected, setSelected] = useState({
    name: "Germany",
    flag: DE
  });

  const countries = [
    { name: "UAE", flag: AE },
    { name: "China", flag: CN },
    { name: "Germany", flag: DE },
    { name: "Denmark", flag: DK },
    { name: "France", flag: FR },
    { name: "UK", flag: GB },
    { name: "Italy", flag: IT },
    { name: "Russia", flag: RU },
    { name: "USA", flag: US }
  ];

  return (
    <header className="header">

      {/* TOP BAR */}
      <div className="header-top">

        {/* LOGO */}
        <div className="logo">
          <img src={logo} alt="logo" />
        </div>

        {/* SEARCH */}
        <div className="search-bar">
          <input type="text" placeholder="Search" />

          <select>
            <option>All category</option>
            <option>Electronics</option>
            <option>Clothing</option>
            <option>Accessories</option>
          </select>

          <button>Search</button>
        </div>

        {/* ICONS */}
        <div className="icons">
          <div><FaUser /><span>Profile</span></div>
          <div><FaHeart /><span>Message</span></div>
          <div><FaHeart /><span>Orders</span></div>
          <div><FaShoppingCart /><span>My cart</span></div>
        </div>

      </div>

      {/* NAVBAR */}
      <div className="header-bottom">

        {/* LEFT MENU */}
        <div className="menu-left">

          <span className="all-category">
            <FaBars /> All category
          </span>

          <nav>
            <a href="#">Hot offers</a>
            <a href="#">Gift boxes</a>
            <a href="#">Projects</a>
            <a href="#">Menu item</a>

            {/* HELP DROPDOWN */}
            <div className="help-menu">

              <span className="help-title">
                Help <img src={downarrow} alt="" />
              </span>

              <div className="help-dropdown">
                <a href="#">Customer Support</a>
                <a href="#">Track Order</a>
                <a href="#">Returns & Refunds</a>
                <a href="#">Shipping Info</a>
                <a href="#">FAQs</a>
                <a href="#">Contact Us</a>
              </div>

            </div>
          </nav>

        </div>

        {/* RIGHT MENU */}
        <div className="menu-right">

          {/* LANGUAGE */}
          <select className="dropdown">
            <option>English, USD</option>
            <option>Urdu, PKR</option>
            <option>German, EUR</option>
            <option>French, EUR</option>
            <option>Arabic, AED</option>
            <option>Chinese, RMB</option>
          </select>

          <p>Ship to</p>

          {/* COUNTRY DROPDOWN */}
          <div className="custom-dropdown">

            <div className="selected" onClick={() => setOpen(!open)}>
              <img src={selected.flag} alt="" />
              <img src={downarrow} alt="" />
            </div>

            {open && (
              <div className="dropdown-list">
                {countries.map((c, i) => (
                  <div
                    key={i}
                    className="dropdown-item"
                    onClick={() => {
                      setSelected(c);
                      setOpen(false);
                    }}
                  >
                    <img src={c.flag} alt="" />
                  </div>
                ))}
              </div>
            )}

          </div>

        </div>
      </div>

    </header>
  );
}
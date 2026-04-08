import {React, useState} from 'react'
import { FaSearch, FaBox, FaPlane, FaShieldAlt, FaRegEnvelope } from "react-icons/fa";
import "./HeroSection.css"
import HeroImg from "../assets/Banner-board-800x420.png"
import Camera from "../assets/6.png"
import Watch from "../assets/8.png"
import Laptop from "../assets/Image-34.png"
import Headphone from "../assets/Image-29.png"
import Canon from "../assets/Image-23.png"
import SofaBg from "../assets/Group-969.png"
import SoftChair from "../assets/1.png"
import Lamp from "../assets/6a.png"
import Dishes from "../assets/Image-93.png"
import Pot from "../assets/3.png"
import Mixer from "../assets/9.png"
import Blender from "../assets/8a.png"
import Home from "../assets/7.png"
import Vase from "../assets/Image-89.png"
import ElectronicsBg from "../assets/Image-98.png"
import Headphones2 from "../assets/Image-86.png"
import Cup from "../assets/Image-85.png"
import Phone from "../assets/Image-32.png"
import Phone2 from "../assets/Image-33.png"
import rfqBg from "../assets/Group-982.png"
import Jacket from "../assets/21.png"
import Shorts from "../assets/Bitmap2.png"
import Shirt from "../assets/Bitmap.png"
import Folder from "../assets/Image-24.png"
import Bag from "../assets/Image-26.png"
import Coat from "../assets/Image-30.png"
import ServicesImg1 from "../assets/Image-106.png"
import ServicesImg2 from "../assets/Image-107.png"
import ServicesImg3 from "../assets/Mask-group.png"
import ServicesImg4 from "../assets/Mask-group(1).png"


import AE from "../assets/AE@2x.png";
import CN from "../assets/CN@2x.png";
import AU from "../assets/icon.png";
import DK from "../assets/DK@2x.png";
import FR from "../assets/FR@2x.png";
import GB from "../assets/GB@2x.png";
import IT from "../assets/IT@2x.png";
import RU from "../assets/RU@2x.png";
import US from "../assets/US@2x.png";


const CategorySection = ({ title, bannerImg, items, customClass }) => (
    <section className={`category-section ${customClass}`}>
        <div className="category-banner" style={{ backgroundImage: `url(${bannerImg})` }}>
            <h2>{title}</h2>
            <button className="btn-source">Source now</button>
        </div>
        <div className="product-grid">
            {items.map((item, index) => (
                <div key={index} className="product-card-mini">
                    <div className="product-info">
                        <p className="product-name">{item.name}</p>
                        <p className="product-price">From <br /> USD {item.price}</p>
                    </div>
                    <img src={item.img} alt={item.name} />
                </div>
            ))}
        </div>
    </section>
);

const HeroSection = () => {
    const categories = [
        "Automobiles", "Clothes and wear", "Home interiors", "Computer and tech",
        "Tools, equipments", "Sports and outdoor", "Animal and pets", "Machinery tools", "More category"
    ];


    const deals = [
        { name: "Smart watches", discount: "-25%", img: Watch },
        { name: "Laptops", discount: "-15%", img: Laptop },
        { name: "GoPro cameras", discount: "-40%", img: Camera },
        { name: "Headphones", discount: "-25%", img: Headphone },
        { name: "Canon cameras", discount: "-25%", img: Canon },
    ];

    const products = [
        { img: Shirt, price: "$10.30", title: "T-shirts with multiple colors, for men" },
        { img: Jacket, price: "$10.30", title: "Jeans shorts for men blue color" },
        { img: Coat, price: "$12.50", title: "Brown winter coat medium size" },
        { img: Folder, price: "$34.00", title: "Jeans bag for travel for men" },
        { img: Bag, price: "$99.00", title: "Leather wallet" },
        { img: Shorts, price: "$9.99", title: "Canon camera black, 100x zoom" },
        { img: Headphones2, price: "$8.99", title: "Headset for gaming with mic" },
        { img: Bag, price: "$10.30", title: "Smartwatch silver color modern" },
        { img: Pot, price: "$10.30", title: "Blue wallet for men leather material" },
        { img: Cup, price: "$80.95", title: "Jeans bag for travel for men" },
    ];

    const services = [
        {
            img: ServicesImg3,
            title: "Source from Industry Hubs",
            icon: <FaSearch />
        },
        {
            img: ServicesImg4,
            title: "Customize Your Products",
            icon: <FaBox />
        },
        {
            img: ServicesImg1,
            title: "Fast, reliable shipping by ocean or air",
            icon: <FaPlane />
        },
        {
            img: ServicesImg2,
            title: "Product monitoring and inspection",
            icon: <FaShieldAlt />
        }
    ];

    const suppliers = [
        { flag: AE, country: "Arabic Emirates", site: "shopname.ae" },
        { flag: AU, country: "Australia", site: "shopname.ae" },
        { flag: US, country: "United States", site: "shopname.ae" },
        { flag: RU, country: "Russia", site: "shopname.ru" },
        { flag: IT, country: "Italy", site: "shopname.it" },
        { flag: DK, country: "Denmark", site: "denmark.com.dk" },
        { flag: FR, country: "France", site: "shopname.com.fr" },
        { flag: AE, country: "Arabic Emirates", site: "shopname.ae" },
        { flag: CN, country: "China", site: "shopname.ae" },
        { flag: GB, country: "Great Britain", site: "shopname.co.uk" }
    ];


    const [email, setEmail] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // Logic for API call would go here
        console.log('Subscribing:', email);
    };

    return (
        <div className="main-content-wrapper">
            <div className="hero-section">
                <nav className="category-sidebar">
                    {categories.map((cat, i) => (
                        <a key={cat} href="#" className={i === 0 ? 'active' : ''}>
                            {cat}
                        </a>
                    ))}
                </nav>

                <div className="banner-main">
                    <img src={HeroImg} alt="Latest trending electronic items" className="banner-img" />
                    <div className="banner-content">
                        <p className="subtitle">Latest trending</p>
                        <h1 className="title">Electronic items</h1>
                        <button className="btn-learn">Learn more</button>
                    </div>
                </div>

                <aside className="action-cards">
                    <div className="card user-card">
                        <div className="user-info">
                            <div className="avatar-placeholder" />
                            <p>Hi, user <br /> let's get started</p>
                        </div>
                        <button className="btn-primary">Join now</button>
                        <button className="btn-secondary">Log in</button>
                    </div>
                    <div className="card promo-card">
                        <p>Get US $10 off with a new supplier</p>
                    </div>
                    <div className="card quotes-card">
                        <p>Send quotes with supplier preferences</p>
                    </div>
                </aside>
            </div>

            <section className="deals-section">
                <div className="deals-header">
                    <h3>Deals and offers</h3>
                    <p>Hygiene equipments</p>
                    <div className="countdown-timer">
                        <div className="time-box"><span>04</span>Days</div>
                        <div className="time-box"><span>13</span>Hour</div>
                        <div className="time-box"><span>34</span>Min</div>
                        <div className="time-box"><span>56</span>Sec</div>
                    </div>
                </div>
                <div className="deals-list">
                    {deals.map((deal, i) => (
                        <div key={i} className="deal-item">
                            <img src={deal.img} alt={deal.name} />
                            <p className="deal-name">{deal.name}</p>
                            <span className="deal-badge">{deal.discount}</span>
                        </div>
                    ))}
                </div>
            </section>

            <CategorySection
                title="Home and outdoor"
                bannerImg={SofaBg}
                items={[
                    { name: "Soft chairs", price: "19", img: SoftChair },
                    { name: "Sofa & chair", price: "19", img: Lamp },
                    { name: "Kitchen dishes", price: "19", img: Dishes },
                    { name: "Smart watches", price: "19", img: Pot },
                    { name: "Kitchen mixer", price: "100", img: Mixer },
                    { name: "Blenders", price: "39", img: Blender },
                    { name: "Home appliance", price: "19", img: Home },
                    { name: "Coffee maker", price: "10", img: Vase },
                ]}
            />

            <CategorySection
                title="Customer electronics and gadgets"
                bannerImg={ElectronicsBg}
                items={[
                    { name: "Smart Watches", price: "19", img: Watch },
                    { name: "Cameras", price: "89", img: Camera },
                    { name: "Headphones", price: "10", img: Headphones2 },
                    { name: "Smart watches", price: "90", img: Cup },
                    { name: "Gaming Set", price: "35", img: Headphone },
                    { name: "Laptops & PC", price: "340", img: Laptop },
                    { name: "Smartphones", price: "19", img: Phone },
                    { name: "Electric Kattle", price: "240", img: Phone2 },
                ]}
            />

            <section className="rfq-container"
                style={{
                    backgroundImage: `url(${rfqBg})`,
                }}>

                <div class="rfq-content">
                    <div class="rfq-text">
                        <h2>An easy way to send requests to all suppliers</h2>
                        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt.</p>
                    </div>

                    <div class="rfq-card">
                        <h3>Send quote to suppliers</h3>
                        <form>
                            <input type="text" placeholder="What item you need?" className='Inquiry' />
                            <textarea placeholder="Type more details"></textarea>

                            <div class="form-row">
                                <input type="text" placeholder="Quantity" />
                                <div class="select-wrapper">
                                    <select>
                                        <option>Pcs</option>
                                    </select>
                                </div>
                            </div>

                            <button type="submit" class="btn-inquiry">Send inquiry</button>
                        </form>
                    </div>
                </div>
            </section>

            <section className="recommended">

                <h2>Recommended items</h2>

                <div className="grid">
                    {products.map((item, index) => (
                        <div className="Card" key={index}>

                            <div className="img-box">
                                <img src={item.img} alt="" />
                            </div>

                            <h4>{item.price}</h4>
                            <p>{item.title}</p>

                        </div>
                    ))}
                </div>

            </section>

            <section className="services">

                <h2>Our extra services</h2>

                <div className="services-grid">
                    {services.map((item, index) => (
                        <div className="service-card" key={index}>

                            <div className="img-container">
                                <img src={item.img} alt="" />
                                <div className="icon">{item.icon}</div>
                            </div>

                            <p>{item.title}</p>

                        </div>
                    ))}
                </div>

            </section>

            <section className="suppliers">

                <h2>Suppliers by region</h2>

                <div className="suppliers-grid">
                    {suppliers.map((item, index) => (
                        <div className="supplier" key={index}>

                            <img src={item.flag} alt="" />

                            <div>
                                <h4>{item.country}</h4>
                                <span>{item.site}</span>
                            </div>

                        </div>
                    ))}
                </div>

            </section>

            <section className="newsletter-section">
                <div className="newsletter-card">
                    <h2 className="newsletter-title">Subscribe on our newsletter</h2>
                    <p className="newsletter-text">
                        Get daily news on upcoming offers from many suppliers all over the world
                    </p>

                    <form className="newsletter-form" onSubmit={handleSubmit}>
                        <div className="input-container">
                            <FaRegEnvelope className="mail-icon" />
                            <input
                                type="email"
                                placeholder="Email"
                                className="email-field"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <button type="submit" className="btn-subscribe">
                            Subscribe
                        </button>
                    </form>
                </div>
            </section>
        </div>
    )
}

export default HeroSection
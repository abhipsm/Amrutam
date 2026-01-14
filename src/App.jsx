import React, { useState } from 'react';
import './App.css';
// Imports for icons removed in favor of FontAwesome
import appMockup from './assets/app_mockup.png';

function App() {
    const [activeTab, setActiveTab] = useState('Consultation');

    // FAQ Data
    const faqs = [
        {
            question: "What types of consultations are available?",
            answer: "We provide three types of consultations – video, instant call and chat consultation.",
            isOpen: true
        },
        {
            question: "Can I get refund for the wallet money?",
            answer: "Yes, you can request a refund for the wallet money contacting support.",
            isOpen: false
        },
        {
            question: "What is the Amrutam Forum?",
            answer: "The Amrutam Forum is a community space for discussing Ayurvedic practices.",
            isOpen: false
        },
        {
            question: "Can I pause the audio consultation?",
            answer: "Yes, you can pause the audio consultation if needed.",
            isOpen: false
        },
        {
            question: "Is there a minimum duration for an audio consultation?",
            answer: "The minimum duration is typically 10 minutes.",
            isOpen: false
        },
        {
            question: "Can I get refund for the wallet money?",
            answer: "Yes, you can request a refund for the wallet money contacting support.",
            isOpen: false
        },
        {
            question: "What is the Amrutam Forum?",
            answer: "The Amrutam Forum is a community space for discussing Ayurvedic practices.",
            isOpen: false
        },
        {
            question: "Can I pause the audio consultation?",
            answer: "Yes, you can pause the audio consultation if needed.",
            isOpen: false
        },
        {
            question: "Is there a minimum duration for an audio consultation?",
            answer: "The minimum duration is typically 10 minutes.",
            isOpen: false
        }
    ];

    // We can manage open state. For simplicity, let's allow multiple open or single open.
    // The HTML suggests individual toggle.
    const [openIndex, setOpenIndex] = useState(0); // First one open by default

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="App">
            {/* Header */}
            <header>
                <div className="header-container">
                    <div className="phone-number">
                        <i className="fa-solid fa-phone"></i>
                        <span>+91 9826352321</span>
                    </div>

                    <a href="#" className="brand-logo">A M R U T A M</a>

                    <div className="header-right">
                        <div className="nav-icons">
                            <a href="#" className="icon-with-badge icon-circle">
                                <i className="fa-solid fa-wallet"></i>
                                <span className="badge">2</span>
                            </a>
                            <a href="#" className="icon-with-badge icon-circle">
                                <i className="fa-solid fa-cart-shopping"></i>
                                <span className="badge">1</span>
                            </a>
                            <a href="#" className="icon-circle">
                                <i className="fa-regular fa-bell"></i>
                            </a>
                            <a href="#" className="icon-circle">
                                <i className="fa-regular fa-user"></i>
                            </a>
                            <a href="#" className="dropdown-toggle">
                                <i className="fa-solid fa-chevron-down"></i>
                            </a>
                        </div>
                    </div>
                </div>

                <nav className="navbar">
                    <ul className="nav-links">
                        <li><a href="#">Home</a></li>
                        <li><a href="#">Find Doctors</a></li>
                        <li><a href="#">Lab Tests</a></li>
                        <li><a href="#">Shop</a></li>
                        <li><a href="#">Forum</a></li>
                        <li><a href="#">About Us</a></li>
                    </ul>
                </nav>
            </header>

            {/* FAQ Hero Section */}
            <section className="faq-hero-section">
                <div className="hero-bg-decor left-decor"></div>
                <div className="faq-search-content">
                    <h2>FAQ</h2>
                    <div className="search-bar-container">
                        <i className="fa-solid fa-magnifying-glass"></i>
                        <input type="text" placeholder="Search for any queries that you have" />
                    </div>
                </div>
                <div className="hero-bg-decor right-decor"></div>
            </section>

            {/* Categories Tabs */}
            <section className="tabs-section">
                <div className="tabs-container">
                    {['Consultation', 'Wallet', 'Forum', 'Shop'].map((tab) => (
                        <button
                            key={tab}
                            className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                            onClick={() => setActiveTab(tab)}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </section>

            {/* FAQ Accordion */}
            <section className="faq-container">
                {faqs.map((faq, index) => (
                    <div className="faq-item" key={index}>
                        <div className="faq-question" onClick={() => toggleFAQ(index)}>
                            <span>{faq.question}</span>
                            <i className={`fa-solid ${openIndex === index ? 'fa-chevron-up' : 'fa-chevron-down'}`}></i>
                        </div>
                        <div className={`faq-answer ${openIndex === index ? 'open' : ''}`}>
                            <p>{faq.answer}</p>
                        </div>
                    </div>
                ))}

                <button className="load-more-btn">
                    Load More <i className="fa-solid fa-chevron-right"></i>
                </button>
            </section>

            {/* App Download Section */}
            <section className="app-download-section">
                <div className="app-content-wrapper">
                    <div className="app-text-content">
                        <h2>Download Amrutam Ayurveda App Now</h2>
                        <p>The Amrutam Ayurveda App is your one-stop app for all things Ayurveda! Apart from mimicking the website, the app has added benefits</p>

                        <div className="app-features">
                            <div className="feature-box">
                                <div className="icon-circle"><i className="fa-solid fa-prescription-bottle-medical"></i></div>
                                <span>Access To Prescriptions</span>
                            </div>
                            <div className="feature-box">
                                <div className="icon-circle"><i className="fa-solid fa-chart-line"></i></div>
                                <span>Track Health Efficiently</span>
                            </div>
                            <div className="feature-box">
                                <div className="icon-circle"><i className="fa-solid fa-user-doctor"></i></div>
                                <span>Direct Chat With Doctors</span>
                            </div>
                            <div className="feature-box">
                                <div className="icon-circle"><i className="fa-regular fa-bell"></i></div>
                                <span>In-App Reminders For Consultations</span>
                            </div>
                        </div>

                        <div className="store-buttons">
                            <a href="#" className="store-btn google-play">
                                <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Get it on Google Play" />
                            </a>
                            <a href="#" className="store-btn app-store">
                                <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="Download on the App Store" />
                            </a>
                        </div>
                    </div>

                    <div className="app-image-content">
                        <img src={appMockup} alt="Amrutam App Features" className="app-mockup-image" />
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer>
                <div className="footer-container">
                    <div className="footer-col">
                        <h4>Get in touch</h4>
                        <p>support@amrutam.global</p>
                        <p>Amrutam Pharmaceuticals Pvt Ltd., chitragupt ganj, Nai Sadak, Lashkar, Gwalior - 474001</p>
                        <p>+91 9713171999</p>
                        <div className="social-icons">
                            <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
                            <a href="#"><i className="fa-brands fa-instagram"></i></a>
                            <a href="#"><i className="fa-brands fa-youtube"></i></a>
                            <a href="#"><i className="fa-brands fa-twitter"></i></a>
                            <a href="#"><i className="fa-brands fa-linkedin-in"></i></a>
                            <a href="#"><i className="fa-brands fa-pinterest"></i></a>
                        </div>
                    </div>

                    <div className="footer-col">
                        <h4>Information</h4>
                        <ul>
                            <li><a href="#">About Us</a></li>
                            <li><a href="#">Terms and Conditions</a></li>
                            <li><a href="#">Privacy Policy</a></li>
                            <li><a href="#">Privacy Policy for Mobile Apps</a></li>
                            <li><a href="#">Shipping, return and cancellation Policy</a></li>
                            <li><a href="#">International Delivery</a></li>
                            <li><a href="#">For Businesses, Hotels, and Resorts</a></li>
                        </ul>
                    </div>

                    <div className="footer-col newsletter-col">
                        <h4>Subscribe to our Newsletter and join Amrutam Family today!</h4>
                        <form className="newsletter-form">
                            <input type="email" placeholder="Your Email Address" />
                            <button type="submit">Subscribe</button>
                        </form>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default App;

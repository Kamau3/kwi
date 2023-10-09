import React from 'react';
import ContactForm from './ContactForm';
import { Element, scroller } from "react-scroll";
import Navbar from './Navbar';
import { Link } from 'react-router-dom';
import GoldenStars from './GoldenStars';
import './assets/web/assets/mobirise-icons2/mobirise2.css';
import './assets/web/assets/mobirise-icons/mobirise-icons.css';
import './assets/bootstrap/css/bootstrap.min.css';
import './assets/bootstrap/css/bootstrap-grid.min.css';
import './assets/bootstrap/css/bootstrap-reboot.min.css';
import './assets/animatecss/animate.css';
import './assets/dropdown/css/style.css';
import './assets/socicon/css/styles.css';
import './assets/theme/css/style.css';
import './assets/mobirise/css/mbr-additional.css';
import './assets/typewriter.js';


const metaTags = (
    <>
        <meta charSet="UTF-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1, minimum-scale=1" />
        <link rel="shortcut icon" href="images/logo.svg" type="image/x-icon" />
        <meta
            name="description"
            content="We walk with you while understanding your ideal market through research, designing and deploying the right-fit products, and creating the publicity needed to land and retain clients."
        />
    </>
);

// Title tag
const titleTag = <title>Home</title>;

// Load fonts from Google Fonts
const googleFonts = (
    <>
        <link
            rel="preload"
            href="https://fonts.googleapis.com/css?family=Epilogue:100,200,300,400,500,600,700,800,900,100i,200i,300i,400i,500i,600i,700i,800i,900i&display=swap"
            as="style"

        />
        <noscript>
            <link
                rel="stylesheet"
                href="https://fonts.googleapis.com/css?family=Epilogue:100,200,300,400,500,600,700,800,900,100i,200i,300i,400i,500i,600i,700i,800i,900i&display=swap"
            />
        </noscript>
    </>
);



class Marketing extends React.Component {
    scrollToContactSection = () => {
        scroller.scrollTo('contactSection', {
            spy: true,
            smooth: true,
            offset: -70,
            duration: 500,
        });
    };


    render() {
        return (
            <div>
                <Navbar />
                <GoldenStars />
                
                    {metaTags}
                    {titleTag}
                    {googleFonts}
                    <>
                    

                        <section
                            data-bs-version="5.1"
                            className="header19 cid-tMuGCFwRo8"
                            id="header19-p"
                        >
                            <div className="container">
                                <div className="media-container">
                                    <div className="col-md-12 col-lg-10 m-auto align-center">
                                        <h1 className="mbr-section-title mbr-white mbr-fonts-style mb-3 display-1">
                                            <strong>Begin Your Marketing Journey Now</strong>
                                        </h1>
                                        <p className="mbr-text mbr-white mbr-fonts-style display-7">
                                            Get your products to the market through Kwimu. We will walk with
                                            you by creating the content that resonates with your clients and
                                            finding the market penetration opportunities.
                                        </p>
                                        <div className="mbr-section-btn align-center">
                                            <button
                                                onClick={this.scrollToContactSection}
                                                className="btn btn-info display-4"

                                            >
                                                Hire an Ambassador
                                            </button>


                                            <Link to="./marketingsolutions"
                                                className="btn btn-secondary display-4"
                        
                                            >
                                                Read More
                                            </Link>
                                        </div>
                                        <div className="row pt-5 justify-content-center">
                                            <div className="col-12 col-md-6 col-lg-3">
                                                <div className="card-wrapper">
                                                    <div className="card-box align-center">
                                                        <span
                                                            className="mbr-iconfont mobi-mbri-sites mobi-mbri"
                                                            style={{
                                                                color: "rgb(0, 255, 255)",
                                                                fill: "rgb(0, 255, 255)"
                                                            }} />
                                                        <h4 className="card-title align-center mbr-black mbr-fonts-style display-7">
                                                            <strong>Content Writing</strong>
                                                        </h4>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-12 col-md-6 col-lg-3">
                                                <div className="card-wrapper">
                                                    <div className="card-box align-center">
                                                        <span
                                                            className="mbr-iconfont mobi-mbri-photo mobi-mbri"
                                                            style={{
                                                                color: "rgb(0, 255, 255)",
                                                                fill: "rgb(0, 255, 255)"
                                                            }} />
                                                        <h4 className="card-title align-center mbr-black mbr-fonts-style display-7">
                                                            <strong>Graphics Creation</strong>
                                                        </h4>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-12 col-md-6 col-lg-3">
                                                <div className="card-wrapper">
                                                    <div className="card-box align-center">
                                                        <span
                                                            className="mbr-iconfont mobi-mbri-video-play mobi-mbri"
                                                            style={{
                                                                color: "rgb(0, 255, 255)",
                                                                fill: "rgb(0, 255, 255)"
                                                            }} />
                                                        <h4 className="card-title align-center mbr-black mbr-fonts-style display-7">
                                                            <strong>Campaign Management</strong>
                                                        </h4>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>
                        <section
                            data-bs-version="5.1"
                            className="features19 cid-tMuGCGydyK"
                            id="features20-q"
                        >
                            <div className="container">
                                <div className="row justify-content-center">
                                    <div className="col-md-12 col-lg-10">
                                        <div className="card-wrapper pb-4">
                                            <div className="card-box align-center">
                                                <h4 className="card-title mbr-fonts-style mb-4 display-2">
                                                    <strong>Marketing Steps</strong>
                                                </h4>
                                                <p className="mbr-text mbr-fonts-style mb-4 display-7">
                                                    You give us any product and we will find a way to sell it.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-12 col-md-9">
                                        <div className="item mbr-flex">
                                            <div className="icon-box">
                                                <span className="step-number mbr-fonts-style display-5">1</span>
                                            </div>
                                            <div className="text-box">
                                                <h4 className="icon-title card-title mbr-black mbr-fonts-style display-7">
                                                    <strong>Brainstorming</strong>
                                                </h4>
                                                <h5 className="icon-text mbr-black mbr-fonts-style display-4">
                                                    Using the available information to strategize and decide on the
                                                    best technologies.
                                                </h5>
                                            </div>
                                        </div>
                                        <div className="item mbr-flex">
                                            <div className="icon-box">
                                                <span className="step-number mbr-fonts-style display-5">2</span>
                                            </div>
                                            <div className="text-box">
                                                <h4 className="icon-title card-title mbr-black mbr-fonts-style display-7">
                                                    <strong>Planning</strong>
                                                </h4>
                                                <h5 className="icon-text mbr-black mbr-fonts-style display-4">
                                                    Budgeting and streamlining the project.
                                                </h5>
                                            </div>
                                        </div>
                                        <div className="item mbr-flex">
                                            <div className="icon-box">
                                                <span className="step-number mbr-fonts-style display-5">3</span>
                                            </div>
                                            <div className="text-box">
                                                <h4 className="icon-title card-title mbr-black mbr-fonts-style display-7">
                                                    <strong>Creation</strong>
                                                </h4>
                                                <h5 className="icon-text mbr-black mbr-fonts-style display-4">
                                                    Producing the written or graphical content.
                                                </h5>
                                            </div>
                                        </div>
                                        <div className="item mbr-flex last">
                                            <div className="icon-box">
                                                <span className="step-number mbr-fonts-style display-5">4</span>
                                            </div>
                                            <div className="text-box">
                                                <h4 className="icon-title card-title mbr-black mbr-fonts-style display-7">
                                                    <strong>Publicizing&nbsp;</strong>
                                                </h4>
                                                <h5 className="icon-text mbr-black mbr-fonts-style display-4">
                                                    Promoting the content to the rest of the world.
                                                </h5>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>
                        <section
                            data-bs-version="5.1"
                            className="features9 cid-tMuGCHY8sz"
                            id="features10-r"
                        >
                            {/**/}
                            <div className="container">
                                <div className="mbr-section-head">
                                    <h3 className="mbr-section-title mbr-fonts-style mb-0 display-2">
                                        <strong>Our Pricing</strong>
                                    </h3>
                                </div>
                                <div className="row mt-4">
                                    <div className="card col-12">
                                        <div className="card-wrapper">
                                            <div className="top-line row">
                                                <div className="col">
                                                    <h4 className="card-title mbr-fonts-style display-5">
                                                        <strong>Video Creation</strong>
                                                    </h4>
                                                </div>
                                                <div className="col-auto">
                                                    <p className="price mbr-fonts-style display-5">from $30</p>
                                                </div>
                                            </div>
                                            <div className="bottom-line">
                                                <p className="mbr-text mbr-fonts-style display-7">
                                                    Get yourself a high-definition video that is about 15 seconds
                                                    long, including a separate GIF, and it follows your brand colors
                                                    and message.&nbsp;
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="card col-12">
                                        <div className="card-wrapper">
                                            <div className="top-line row">
                                                <div className="col">
                                                    <h4 className="card-title mbr-fonts-style display-5">
                                                        <strong>Content Writing and SEO</strong>
                                                    </h4>
                                                </div>
                                                <div className="col-auto">
                                                    <p className="price mbr-fonts-style display-5">from $33</p>
                                                </div>
                                            </div>
                                            <div className="bottom-line">
                                                <p className="mbr-text mbr-fonts-style display-7">
                                                    Contact us today to get expertly written content including
                                                    relevant keywords for your website or blog that will make it
                                                    rank higher in search results.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="card col-12">
                                        <div className="card-wrapper">
                                            <div className="top-line row">
                                                <div className="col">
                                                    <h4 className="card-title mbr-fonts-style display-5">
                                                        <strong>Campaign Management</strong>
                                                    </h4>
                                                </div>
                                                <div className="col-auto">
                                                    <p className="price mbr-fonts-style display-5">from $69</p>
                                                </div>
                                            </div>
                                            <div className="bottom-line">
                                                <p className="mbr-text mbr-fonts-style display-7">
                                                    Let us create a new plan for you to drive more sales.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>


                        <Element name="contactSection">
                            <ContactForm />
                        </Element>


                        <section
                            data-bs-version="5.1"
                            className="footer1 cid-tMuGCJOjgZ"
                            once="footers"
                            id="footer1-t"
                        >
                            <div className="container">
                                <div className="row mbr-white">
                                    <div className="col-12 col-md-6 col-lg-3">
                                        <h5 className="mbr-section-subtitle mbr-fonts-style mb-2 display-4">
                                            <strong>Links</strong>
                                        </h5>
                                        <ul className="list mbr-fonts-style display-4">
                                            <li className="mbr-text item-wrap">
                                                <span style={{ fontSize: "1rem" }}>
                                                    <Link to="/research" className="text-info text-primary">
                                                        Research
                                                    </Link>
                                                </span>
                                                <br />
                                            </li>
                                            <li className="mbr-text item-wrap">
                                                <Link to="/development" className="text-info text-primary">
                                                    Development
                                                </Link>
                                            </li>
                                            <li className="mbr-text item-wrap">
                                                <Link to="/marketing" className="text-info text-primary">
                                                    Marketing
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="col-12 col-md-6 col-lg-3">
                                        <h5 className="mbr-section-subtitle mbr-fonts-style mb-2 display-4">
                                            <strong>Research</strong>
                                        </h5>
                                        <ul className="list mbr-fonts-style display-4">
                                            <li className="mbr-text item-wrap">Market Analysis</li>
                                            <li className="mbr-text item-wrap">Industry Analysis</li>
                                            <li className="mbr-text item-wrap">Risk Analysis</li>
                                            <li className="mbr-text item-wrap">
                                                <br />
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="col-12 col-md-6 col-lg-3">
                                        <h5 className="mbr-section-subtitle mbr-fonts-style mb-2 display-4">
                                            <strong>Development</strong>
                                        </h5>
                                        <ul className="list mbr-fonts-style display-4">
                                            <p>Sustainability Planning</p>
                                            <p>Hardware Development</p>
                                            <p>Software Development</p>
                                        </ul>
                                    </div>
                                    <div className="col-12 col-md-6 col-lg-3">
                                        <h5 className="mbr-section-subtitle mbr-fonts-style mb-2 display-4">
                                            <strong>Marketing</strong>
                                        </h5>
                                        <p className="mbr-text mbr-fonts-style mb-4 display-4">
                                            Video Ads
                                            <br />
                                            Content Writing
                                            <br />
                                            Campaign Management
                                            <br />
                                            <br />
                                        </p>
                                        <h5 className="mbr-section-subtitle mbr-fonts-style mb-3 display-7">
                                            <strong>Social</strong>
                                        </h5>
                                        <div className="social-row display-7">
                                            <div className="soc-item">
                                                <a
                                                    href="https://web.facebook.com/profile.php?id=100086741736649"
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                >
                                                    <span className="mbr-iconfont socicon-facebook socicon" />
                                                </a>
                                            </div>
                                            <div className="soc-item">
                                                <a href="https://www.linkedin.com/company/kwimu/" target="_blank" rel="noopener noreferrer">
                                                    <span className="mbr-iconfont socicon-linkedin socicon" />
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-12 mt-4">
                                        <p className="mbr-text mb-0 mbr-fonts-style copyright align-center display-7">
                                            © Copyright 2023 Kwimu - All Rights Reserved
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </section>
                        <div id="scrollToTop" className="scrollToTop mbr-arrow-up">
                            <Link to="#top" style={{ textAlign: "center" }}>
                                <i className="mbr-arrow-up-icon mbr-arrow-up-icon-cm cm-icon cm-icon-smallarrow-up" />
                            </Link>
                        </div>
                        <input name="animation" type="hidden" />
                    </>

                </div>
        );
    }
}


export default Marketing;

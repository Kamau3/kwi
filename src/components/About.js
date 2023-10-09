import React from 'react';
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
import './assets/animatecss/carousel.css';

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





function About() {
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
  className="header5 cid-tMuwBH0kXp"
  id="header5-n"
>
  <div className="container">
    <div className="row">
      <div className="col-12 col-lg-7">
        <div className="carousel">
          <input type="radio" id="slide1" name="carousel" checked />
          <input type="radio" id="slide2" name="carousel" />
          <input type="radio" id="slide3" name="carousel" />

          <div className="carousel__slide" id="slide1">
            <img src="images/imagecompressor/Kwimu-future-min.jpeg" alt="kwimu" />
          </div>
          <div className="carousel__slide" id="slide2">
            <img src="images/imagecompressor/Kwimu-future (2)-min.jpeg" alt="Kwimu" />
          </div>
          <div className="carousel__slide" id="slide3">
            <img src="images/imagecompressor/Kwimu-future (3)-min.jpeg" alt="Kwimu" />
          </div>

          <div className="carousel__nav">
            <label htmlFor="slide1"></label>
            <label htmlFor="slide2"></label>
            <label htmlFor="slide3"></label>
          </div>
        </div>
      </div>
      <div className="col-12 col-lg-5">
        <h1 className="mbr-section-title mbr-fonts-style mbr-white mb-3 display-1">
          <strong>About Us</strong>
        </h1>
        <p className="mbr-text mbr-fonts-style mbr-white display-7">
          Kwimu gives you the freedom to create more without stressing your
          resources, get to market faster, grow your revenue, and contribute
          to a greener future.
        </p>
        <div className="mbr-section-btn mt-3">
          <Link to="/sdgs" className="btn btn-secondary display-7">
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  </div>
</section>


                    <section
                        data-bs-version="5.1"
                        className="content10 cid-tMupuxZ8Jw"
                        id="content10-i"
                    >
                        <div className="container">
                            <div className="row justify-content-center">
                                <div className="col-12 col-md">
                                    <h6 className="mbr-section-subtitle mbr-fonts-style mb-4 display-5">
                                        Ensure sustainability by partnering with us.
                                    </h6>
                                </div>
                                <div className="col-md-12 col-lg-6">
                                    <p className="mbr-text mbr-fonts-style display-7">
                                        Kwimu was started to bridge the gap between research and practical
                                        applications. We achieve this by providing support so that you may
                                        conduct R&amp;D tasks without overextending your team.&nbsp;
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>
                    <section
                        data-bs-version="5.1"
                        className="content6 cid-tMupziXQa5"
                        id="content6-j"
                    >
                        <div className="container">
                            <div className="row justify-content-center">
                                <div className="col-md-12 col-lg-10">
                                    <hr className="line" />
                                    <p className="mbr-text align-center mbr-fonts-style my-4 display-5">
                                        <em>
                                            Use Kwimu to explore problems, build solutions, and target the
                                            right customers.
                                        </em>
                                    </p>
                                    <hr className="line" />
                                </div>
                            </div>
                        </div>
                    </section>
                    <section
                        data-bs-version="5.1"
                        className="contacts1 cid-tPXumPKHci"
                        id="contacts1-v"
                    >
                        <div className="container">
                            <div className="mbr-section-head">
                                <h3 className="mbr-section-title mbr-fonts-style align-center mb-0 display-2">
                                    <strong>Contacts</strong>
                                </h3>
                                <h4 className="mbr-section-subtitle mbr-fonts-style align-center mb-0 mt-2 display-5">
                                    Information is Value
                                </h4>
                            </div>
                            <div className="row justify-content-center mt-4">
                                <div className="card col-12 col-lg-6">
                                    <div className="card-wrapper">
                                        <div className="card-box align-center">
                                            <div className="image-wrapper">
                                                <Link to="mailto:info@kwimu.cloud">
                                                    <span
                                                        className="mbr-iconfont mobi-mbri-letter mobi-mbri"
                                                        style={{
                                                            color: "rgb(0, 255, 255)",
                                                            fill: "rgb(0, 255, 255)"
                                                        }} />
                                                </Link>
                                            </div>
                                            <h4 className="card-title mbr-fonts-style mb-2 display-2">
                                                <strong>Email</strong>
                                            </h4>
                                            <p className="mbr-text mbr-fonts-style mb-2 display-4">
                                                We will reply as soon as possible
                                            </p>
                                            <h5 className="link mbr-fonts-style display-7">
                                                <Link to="mailto:info@kwimu.cloud" className="text-info">
                                                    Send us an email
                                                </Link>
                                            </h5>
                                        </div>
                                    </div>
                                </div>
                                <div className="card col-12 col-lg-6">
                                    <div className="card-wrapper">
                                        <div className="card-box align-center">
                                            <div className="image-wrapper">
                                                <Link to="https://wa.me/254791472688">
                                                    <span
                                                        className="mbr-iconfont mobi-mbri-mobile-2 mobi-mbri"
                                                        style={{
                                                            color: "rgb(0, 255, 255)",
                                                            fill: "rgb(0, 255, 255)"
                                                        }} />
                                                </Link>
                                            </div>
                                            <h4 className="card-title mbr-fonts-style align-center mb-2 display-2">
                                                <strong>Phone</strong>
                                            </h4>
                                            <p className="mbr-text mbr-fonts-style mb-2 display-4">
                                                Mon - Fri 09:00 - 18:00
                                            </p>
                                            <h5 className="link mbr-black mbr-fonts-style display-7">
                                                <Link to="tel:+254791472688" className="text-info">
                                                    Call/ WhatsApp (+254) 791472688&nbsp;
                                                </Link>
                                            </h5>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                    <section
                        data-bs-version="5.1"
                        className="content7 cid-tMupI1jmV2"
                        id="content7-k"
                    >
                        <div className="container">
                            <div className="row justify-content-center">
                                <div className="col-12 col-md-10">
                                    <blockquote>
                                        <h5 className="mbr-section-title mbr-fonts-style mb-2 display-7">
                                            <strong>Our Values</strong>
                                        </h5>
                                        <p className="mbr-text mbr-fonts-style display-4">
                                            We believe in Africanism and growing our motherland. We lead in
                                            this by promoting development and inspiring innovation. Above all,
                                            we treasure authenticity, sustainability, and communication.&nbsp;
                                        </p>
                                    </blockquote>
                                </div>
                            </div>
                        </div>
                    </section>
                    <section
                        data-bs-version="5.1"
                        className="content16 cid-tMuq2cyJ9g"
                        id="content16-m"
                    >
                        <div className="container">
                            <div className="row justify-content-center">
                                <div className="col-12 col-md-10">
                                    <div className="mbr-section-head align-center mb-4">
                                        <h3 className="mbr-section-title mb-0 mbr-fonts-style display-2">
                                            <strong>FAQ</strong>
                                        </h3>
                                    </div>
                                    <div
                                        id="bootstrap-accordion_29"
                                        className="panel-group accordionStyles accordion"
                                        role="tablist"
                                        aria-multiselectable="true"
                                    >
                                        <div className="card mb-3">
                                            <div className="card-header" role="tab" id="headingOne">
                                                <a
                                                    role="button"
                                                    className="panel-title collapsed"
                                                    data-toggle="collapse"
                                                    data-bs-toggle="collapse"
                                                    data-core=""
                                                    href="#collapse1_29"
                                                    aria-expanded="false"
                                                    aria-controls="collapse1"
                                                >
                                                    <h6 className="panel-title-edit mbr-fonts-style mb-0 display-7">
                                                        <strong>What is Kwimu?</strong>
                                                    </h6>
                                                    <span className="sign mbr-iconfont mbri-arrow-down" />
                                                </a>
                                            </div>
                                            <div
                                                id="collapse1_29"
                                                className="panel-collapse noScroll collapse"
                                                role="tabpanel"
                                                aria-labelledby="headingOne"
                                                data-parent="#accordion"
                                                data-bs-parent="#bootstrap-accordion_29"
                                            >
                                                <div className="panel-body">
                                                    <p className="mbr-fonts-style panel-text display-4">
                                                        Kwimu comes from the word "takwimu" which is a Swahili word
                                                        that translates to statistics. As we deal in data and
                                                        convert statistics to meaningful information, we chose to
                                                        borrow the truncated version of the word. Beyond that, Kwimu
                                                        is a research, development, and marketing company that
                                                        supports product development and deployment to help you make
                                                        informed decisions.&nbsp;
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="card mb-3">
                                            <div className="card-header" role="tab" id="headingOne">
                                                <a
                                                    role="button"
                                                    className="panel-title collapsed"
                                                    data-toggle="collapse"
                                                    data-bs-toggle="collapse"
                                                    data-core=""
                                                    href="#collapse2_29"
                                                    aria-expanded="false"
                                                    aria-controls="collapse2"
                                                >
                                                    <h6 className="panel-title-edit mbr-fonts-style mb-0 display-7">
                                                        <strong>How do I benefit from Kwimu?</strong>
                                                    </h6>
                                                    <span className="sign mbr-iconfont mbri-arrow-down" />
                                                </a>
                                            </div>
                                            <div
                                                id="collapse2_29"
                                                className="panel-collapse noScroll collapse"
                                                role="tabpanel"
                                                aria-labelledby="headingOne"
                                                data-parent="#accordion"
                                                data-bs-parent="#bootstrap-accordion_29"
                                            >
                                                <div className="panel-body">
                                                    <p className="mbr-fonts-style panel-text display-4">
                                                        Kwimu provides ongoing support. This means that you enjoy
                                                        continuous deployment benefits.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="card mb-3">
                                            <div className="card-header" role="tab" id="headingOne">
                                                <a
                                                    role="button"
                                                    className="panel-title collapsed"
                                                    data-toggle="collapse"
                                                    data-bs-toggle="collapse"
                                                    data-core=""
                                                    href="#collapse3_29"
                                                    aria-expanded="false"
                                                    aria-controls="collapse3"
                                                >
                                                    <h6 className="panel-title-edit mbr-fonts-style mb-0 display-7">
                                                        <strong>Why choose Kwimu?</strong>
                                                    </h6>
                                                    <span className="sign mbr-iconfont mbri-arrow-down" />
                                                </a>
                                            </div>
                                            <div
                                                id="collapse3_29"
                                                className="panel-collapse noScroll collapse"
                                                role="tabpanel"
                                                aria-labelledby="headingOne"
                                                data-parent="#accordion"
                                                data-bs-parent="#bootstrap-accordion_29"
                                            >
                                                <div className="panel-body">
                                                    <p className="mbr-fonts-style panel-text display-4">
                                                        Apart from continuous support and deployment, Kwimu supports
                                                        its partners by providing backlinks and boosting their
                                                        online presence.
                                                    </p>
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
                        className="footer1 cid-tMunvB8Zag"
                        once="footers"
                        id="footer1-f"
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
                        <a href="#top" style={{ textAlign: "center" }}>
                            <i className="mbr-arrow-up-icon mbr-arrow-up-icon-cm cm-icon cm-icon-smallarrow-up" />
                        </a>
                    </div>
                    <input name="animation" type="hidden" />
                </>

            </div>
    );
}

export default About;

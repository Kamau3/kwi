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

class Index extends React.Component {

  scrollToContactSection = () => {
    scroller.scrollTo('contactSection', {
      spy: true,
      smooth: true,
      offset: -70,
      duration: 500,
    });
  };

  // Main component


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
              className="header19 cid-sFGzrhlvIh"
              id="header19-3"
            >
              <div className="container">
                <div className="media-container">
                  <div className="col-md-12 col-lg-10 m-auto align-center">
                    <h1 className="mbr-section-title mbr-white mbr-fonts-style mb-3 display-1">
                      <strong>Custom Research and Development</strong>
                    </h1>
                    <p className="mbr-text mbr-white mbr-fonts-style display-7">
                      We walk with you while understanding your ideal market through
                      research, designing and deploying the right-fit products, and
                      creating the publicity needed to land and retain clients.
                    </p>
                    <div className="mbr-section-btn align-center">
                      <button
                        onClick={this.scrollToContactSection}
                        className="btn btn-info display-4"

                      >
                        Hire a Researcher
                      </button>


                      <Link to="/sdgs"
                        className="btn btn-secondary display-4"
                        
                      >
                        Read More
                      </Link>
                    </div>
                    <div className="row pt-5 justify-content-center">
                      <div className="col-12 col-md-6 col-lg-3">
                        <div className="card-wrapper">
                          <div className="card-box align-center">
                           <Link to="/research"> <span
                              className="mbr-iconfont mobi-mbri-preview mobi-mbri"
                              style={{
                                color: "rgb(0, 255, 255)",
                                fill: "rgb(0, 255, 255)"
                              }} /> 
                            <h4 className="card-title align-center mbr-black mbr-fonts-style display-7">
                              <strong>Research</strong>
                            </h4> </Link>
                          </div>
                        </div>
                      </div>
                      <div className="col-12 col-md-6 col-lg-3">
                        <div className="card-wrapper">
                          <div className="card-box align-center">
                            <span
                              className="mbr-iconfont mbri-growing-chart"
                              style={{
                                color: "rgb(0, 255, 255)",
                                fill: "rgb(0, 255, 255)"
                              }} />
                            <h4 className="card-title align-center mbr-black mbr-fonts-style display-7">
                              <strong>Analytics</strong>
                            </h4>
                          </div>
                        </div>
                      </div>
                      <div className="col-12 col-md-6 col-lg-3">
                        <div className="card-wrapper">
                          <div className="card-box align-center">
                           <Link to="/development"> <span
                              className="mbr-iconfont mobi-mbri-code mobi-mbri"
                              style={{
                                color: "rgb(0, 255, 255)",
                                fill: "rgb(0, 255, 255)"
                              }} /> 
                            <h4 className="card-title align-center mbr-black mbr-fonts-style display-7">
                              <strong>Development</strong>
                            </h4>
                                </Link>
                          </div>
                        </div>
                      </div>
                      <div className="col-12 col-md-6 col-lg-3">
                        <div className="card-wrapper">
                          <div className="card-box align-center">
                                <Link to="/marketing">
                            <span
                              className="mbr-iconfont mobi-mbri-responsive mobi-mbri"
                              style={{
                                color: "rgb(0, 255, 255)",
                                fill: "rgb(0, 255, 255)"
                              }} /> 
                            <h4 className="card-title align-center mbr-black mbr-fonts-style display-7">
                              <strong>Advertising</strong>
                            </h4>
                                </Link>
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
              className="features19 cid-sFGBbGYuTc"
              id="features20-4"
            >
              <div className="container">
                <div className="row justify-content-center">
                  <div className="col-md-12 col-lg-10">
                    <div className="card-wrapper pb-4">
                      <div className="card-box align-center">
                        <h4 className="card-title mbr-fonts-style mb-4 display-2">
                          <strong>Research Steps</strong>
                        </h4>
                        <p className="mbr-text mbr-fonts-style mb-4 display-7">
                          Fill our form below to give us the details of your research
                          project. From your instructions, we will conduct:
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
                          <strong>Market Analysis</strong>
                        </h4>
                        <h5 className="icon-text mbr-black mbr-fonts-style display-4">
                          Use enumeration to get a clear picture of your target
                          market.&nbsp;
                        </h5>
                      </div>
                    </div>
                    <div className="item mbr-flex">
                      <div className="icon-box">
                        <span className="step-number mbr-fonts-style display-5">2</span>
                      </div>
                      <div className="text-box">
                        <h4 className="icon-title card-title mbr-black mbr-fonts-style display-7">
                          <strong>Demand Research</strong>
                        </h4>
                        <h5 className="icon-text mbr-black mbr-fonts-style display-4">
                          Evaluate the frequency of purchases and preferred margins in the
                          industry.
                        </h5>
                      </div>
                    </div>
                    <div className="item mbr-flex">
                      <div className="icon-box">
                        <span className="step-number mbr-fonts-style display-5">3</span>
                      </div>
                      <div className="text-box">
                        <h4 className="icon-title card-title mbr-black mbr-fonts-style display-7">
                          <strong>Competitor Analysis</strong>
                        </h4>
                        <h5 className="icon-text mbr-black mbr-fonts-style display-4">
                          Identify the major competition in the industry and SWOT.
                        </h5>
                      </div>
                    </div>
                    <div className="item mbr-flex last">
                      <div className="icon-box">
                        <span className="step-number mbr-fonts-style display-5">4</span>
                      </div>
                      <div className="text-box">
                        <h4 className="icon-title card-title mbr-black mbr-fonts-style display-7">
                          <strong>Research Results</strong>
                        </h4>
                        <h5 className="icon-text mbr-black mbr-fonts-style display-4">
                          Report the findings of the study.
                        </h5>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <section
              data-bs-version="5.1"
              className="features18 cid-sFGGxz3b6J"
              id="features19-a"
            >
              <div className="container">
                <div className="row justify-content-center">
                  <div className="card col-12 col-lg">
                    <div className="card-wrapper">
                      <h6 className="card-title mbr-fonts-style mb-4 display-2">
                        <strong>About Kwimu</strong>
                      </h6>
                      <p className="mbr-text mbr-fonts-style display-7">
                        We are a Kenyan-based company that seeks to provide research,
                        development, and marketing support with the aim of ensuring
                        sustainability and reducing operating risks.
                      </p>
                      <div className="mbr-section-btn">
                       <Link to="/about" className="btn btn-secondary display-4">
                          Read More
                      </Link>
                      </div>
                    </div>
                  </div>
                  <div className="col-12 col-lg-6">
                    <div className="image-wrapper">
                      <img src="images/imagecompressor/Kwimu-future-min.jpeg" alt="R&D" />
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <section
              data-bs-version="5.1"
              className="features3 cid-sFGGDvi61Z"
              id="features3-b"
            >
              <div className="container">
                <div className="mbr-section-head">
                  <h4 className="mbr-section-title mbr-fonts-style align-center mb-0 display-2">
                    <strong>Boost Your Productivity</strong>
                  </h4>
                </div>
                <div className="row mt-4">
                  <div className="item features-image сol-12 col-md-6 col-lg-4">
                    <div className="item-wrapper">
                      <div className="item-img">
                        <img
                          src="images/imagecompressor/Kwimuresearch-min.jpeg"
                          alt="Placeholder" />
                      </div>
                      <div className="item-content">
                        <h5 className="item-title mbr-fonts-style display-5">
                          <strong>Risk Analysis</strong>
                        </h5>
                        <p className="mbr-text mbr-fonts-style mt-3 display-7">
                          Use analytics to add value to the research by indicating risks
                          and mitigations.&nbsp;&nbsp;
                        </p>
                      </div>
                      <div className="mbr-section-btn item-footer mt-2">
                        <Link to="/research" className="btn item-btn btn-info display-4">
                        Learn More &gt;
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div className="item features-image сol-12 col-md-6 col-lg-4">
                    <div className="item-wrapper">
                      <div className="item-img">
                        <img
                          src="iimages/imagecompressor/Kwimu-Test-Phase-min.png"
                          alt="Placeholder" />
                      </div>
                      <div className="item-content">
                        <h5 className="item-title mbr-fonts-style display-5">
                          <strong>Production</strong>
                        </h5>
                        <p className="mbr-text mbr-fonts-style mt-3 display-7">
                          Contract us to work with you on your product and iterate it
                          until you are market-ready.
                        </p>
                      </div>
                      <div className="mbr-section-btn item-footer mt-2">
                       <Link to="/development" className="btn item-btn btn-info display-4">
                          Learn More &gt;
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div className="item features-image сol-12 col-md-6 col-lg-4">
                    <div className="item-wrapper">
                      <div className="item-img">
                        <img
                          src="images/imagecompressor/Tony-KMS-min.gif"
                          alt="Placeholder" />
                      </div>
                      <div className="item-content">
                        <h5 className="item-title mbr-fonts-style display-5">
                          <strong>Publicity</strong>
                        </h5>
                        <p className="mbr-text mbr-fonts-style mt-3 display-7">
                          Let us help you reach your target audience by establishing the
                          right strategies.
                          <br />
                        </p>
                      </div>
                      <div className="mbr-section-btn item-footer mt-2">
                      <Link to="/marketing" className="btn item-btn btn-info display-4">
                        Learn More &gt;
                      </Link>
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
              className="contacts1 cid-sFGJrLtt3K"
              id="contacts1-c"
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
                          <Link
                                to="mailto:info@kwimu.cloud"
                                className="text-info text-primary"
                          >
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
                        <h5 className="link mbr-white mbr-fonts-style display-7">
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
              className="footer1 cid-sFGDg6hy8z"
              once="footers"
              id="footer1-7"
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
}


export default Index;

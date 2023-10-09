import React from 'react';
import ContactForm from './ContactForm';
import { Element, scroller } from 'react-scroll';
import Navbar from './Navbar';
import GoldenStars from './GoldenStars';
import GoldenBubbles from './GoldenBubbles';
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
      content="Kwimu: Unlocking the Power of Research and Development for Africa's Growth. Join hands with Kwimu to redefine possibilities, shape the future, and make a lasting impact in Kenya, Africa, and beyond."
    />
  </>
);

const titleTag = <title>ESGs - Unlocking Africa's Growth</title>;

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

class sdgs extends React.Component {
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
        <GoldenBubbles />

        {metaTags}
        {titleTag}
        {googleFonts}
        <>
          <section data-bs-version="5.1" className="header19 cid-tMunssoUGI" id="header19-3">
            <div className="container">
              <div className="media-container">
                <div className="col-md-12 col-lg-10 m-auto align-center">
                  <h1 className="mbr-section-title mbr-white mbr-fonts-style mb-3 display-1">
                    <strong>Unlocking Africa's Growth with Kwimu</strong>
                  </h1>
                  <p className="mbr-text mbr-white mbr-fonts-style display-7">
                    At Kwimu, we are proud to be a Kenyan company at the forefront of research and development (R&D).
                    Our mission is to drive innovation, foster collaboration, and accelerate growth across Africa.
                    Join hands with us to redefine possibilities, shape the future, and make a lasting impact in Kenya,
                    Africa, and beyond.
                  </p>
                  <div className="mbr-section-btn align-center">
                    <button onClick={this.scrollToContactSection} className="btn btn-info display-4">
                      Get Started
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section data-bs-version="5.1" className="features19 cid-tMunstefeG" id="features20-4">
            <div className="container">
              <div className="row justify-content-center">
                <div className="col-md-12 col-lg-10">
                  <div className="card-wrapper pb-4">
                    <div className="card-box align-center">
                      <h4 className="card-title mbr-fonts-style mb-4 display-2">
                        <strong>Kwimu's Role in Sustainable Development</strong>
                      </h4>
                      <p className="mbr-text mbr-fonts-style mb-4 display-7">
                        Kwimu is dedicated to harnessing the potential of research and development (R&D) in Kenya and
                        across Africa. We believe in promoting African ingenuity, fostering collaboration, and providing
                        innovative solutions that drive sustainable growth.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-12 col-md-6 col-lg-4">
                  <div className="card-wrapper">
                    <div className="card-box align-center">
                      <span
                        className="mbr-iconfont mobi-mbri-flag mobi-mbri"
                        style={{
                          color: 'rgb(0, 255, 255)',
                          fill: 'rgb(0, 255, 255)',
                        }}
                      />
                      <h4 className="card-title align-center mbr-white mbr-fonts-style display-7">
                        <strong>Harnessing R&D Potential</strong>
                      </h4>
                      <p className="mbr-text mbr-white mbr-fonts-style display-7">
                        Kwimu taps into Kenya's immense R&D potential, aiming to put Kenya on the map as a hub of
                        innovation and technological advancement.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-12 col-md-6 col-lg-4">
                  <div className="card-wrapper">
                    <div className="card-box align-center">
                      <span
                        className="mbr-iconfont mobi-mbri-globe mobi-mbri"
                        style={{
                          color: 'rgb(0, 255, 255)',
                          fill: 'rgb(0, 255, 255)',
                        }}
                      />
                      <h4 className="card-title align-center mbr-white mbr-fonts-style display-7">
                        <strong>Promoting African Ingenuity</strong>
                      </h4>
                      <p className="mbr-text mbr-white mbr-fonts-style display-7">
                        Beyond Kenya's borders, Kwimu ignites a pan-African movement of research and development,
                        nurturing African talent and empowering brilliant minds across the continent.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-12 col-md-6 col-lg-4">
                  <div className="card-wrapper">
                    <div className="card-box align-center">
                      <span
                        className="mbr-iconfont mobi-mbri-rocket mobi-mbri"
                        style={{
                          color: 'rgb(0, 255, 255)',
                          fill: 'rgb(0, 255, 255)',
                        }}
                      />
                      <h4 className="card-title align-center mbr-white mbr-fonts-style display-7">
                        <strong>Innovative Solutions for the Future</strong>
                      </h4>
                      <p className="mbr-text mbr-white mbr-fonts-style display-7">
                        Kwimu's innovation-driven approach creates tailor-made strategies to address evolving needs
                        and drive success.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section data-bs-version="5.1" className="features19 cid-tMunstefeG" id="features20-4">
            <div className="container">
              <div className="row justify-content-center">
                <div className="col-md-12 col-lg-10">
                  <div className="card-wrapper pb-4">
                    <div className="card-box align-center">
                      <h4 className="card-title mbr-fonts-style mb-4 display-2">
                        <strong>Driving Growth with Strategic Marketing</strong>
                      </h4>
                      <p className="mbr-text mbr-fonts-style mb-4 display-7">
                        In addition to R&D, Kwimu understands the importance of strategic marketing to propel
                        businesses forward. Our dedicated team combines data-driven insights, creative thinking, and
                        industry expertise to develop comprehensive marketing strategies that fuel growth.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-12 col-md-6 col-lg-4">
                  <div className="card-wrapper">
                    <div className="card-box align-center">
                      <span
                        className="mbr-iconfont mobi-mbri-video mobi-mbri"
                        style={{
                          color: 'rgb(0, 255, 255)',
                          fill: 'rgb(0, 255, 255)',
                        }}
                      />
                      <h4 className="card-title align-center mbr-white mbr-fonts-style display-7">
                        <strong>Video Ad Creation</strong>
                      </h4>
                      <p className="mbr-text mbr-white mbr-fonts-style display-7">
                        Kwimu's video ad creation services enhance brand visibility and drive meaningful engagement
                        with target audiences.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-12 col-md-6 col-lg-4">
                  <div className="card-wrapper">
                    <div className="card-box align-center">
                      <span
                        className="mbr-iconfont mobi-mbri-image mobi-mbri"
                        style={{
                          color: 'rgb(0, 255, 255)',
                          fill: 'rgb(0, 255, 255)',
                        }}
                      />
                      <h4 className="card-title align-center mbr-white mbr-fonts-style display-7">
                        <strong>Graphics Design</strong>
                      </h4>
                      <p className="mbr-text mbr-white mbr-fonts-style display-7">
                        Our graphics design services enhance brand identity and create visually appealing content.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-12 col-md-6 col-lg-4">
                  <div className="card-wrapper">
                    <div className="card-box align-center">
                      <span
                        className="mbr-iconfont mobi-mbri-seo mobi-mbri"
                        style={{
                          color: 'rgb(0, 255, 255)',
                          fill: 'rgb(0, 255, 255)',
                        }}
                      />
                      <h4 className="card-title align-center mbr-white mbr-fonts-style display-7">
                        <strong>SEO (Search Engine Optimization)</strong>
                      </h4>
                      <p className="mbr-text mbr-white mbr-fonts-style display-7">
                        Our SEO services optimize your online presence to rank higher in search engines, increasing
                        organic traffic and ensuring your brand gets noticed.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-12 mt-4">
                  <div className="mbr-section-btn align-center">
                    <button onClick={this.scrollToContactSection} className="btn btn-info display-4">
                      Get Started
                    </button>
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
            className="footer1 cid-tMunsxm45p"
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
                      <span style={{ fontSize: '1rem' }}>
                        <a
                          href="/research"
                          className="text-info text-primary"
                        >
                          Research
                        </a>
                      </span>
                      <br />
                    </li>
                    <li className="mbr-text item-wrap">
                      <a href="/development" className="text-info text-primary">
                        Development
                      </a>
                    </li>
                    <li className="mbr-text item-wrap">
                      <a href="/marketing" className="text-info text-primary">
                        Marketing
                      </a>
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
                      <a
                        href="https://www.linkedin.com/company/kwimu/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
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
            <a href="#top" style={{ textAlign: 'center' }}>
              <i className="mbr-arrow-up-icon mbr-arrow-up-icon-cm cm-icon cm-icon-smallarrow-up" />
            </a>
          </div>
          <input name="animation" type="hidden" />
        </>
      </div>
    );
  }
}

export default sdgs;

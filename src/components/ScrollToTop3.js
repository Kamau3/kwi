import React from 'react';
import { Link } from 'react-router-dom';
import './assets/theme/css/style.css';
import './assets/mobirise/css/mbr-additional.css';

function ScrollToTop3() {
 
  return (
    <div id="scrollToTop" className="scrollToTop mbr-arrow-up">
      <Link to="#top" style={{ textAlign: "center" }}>
        <i className="mbr-arrow-up-icon mbr-arrow-up-icon-cm cm-icon cm-icon-smallarrow-up" />
      </Link>
    </div>
  );
}

export default ScrollToTop3;

import React from "react";

import content from "@/content/pages/home.json";

const { hero } = content;

const HeroSection = () => {
  return (
    <section
      className="top-space-margin p-0 full-screen md-h-600px sm-h-500px section-dark jak-hero"
      data-parallax-background-ratio="0.8"
      style={{
        "--jak-hero-bg": `url("${hero.backgroundImage}")`,
        "--jak-hero-bg-mobile": `url("${hero.mobileBackgroundImage || hero.backgroundImage}")`,
      }}
    >
      <div className="container h-100">
        <div className="row align-items-center h-100">
          <div
            className="col-xl-7 col-md-9 col-sm-9 position-relative text-white"
            data-anime='{ "el": "childs", "opacity": [0, 1], "translateY": [30, 0], "staggervalue": 200, "easing": "easeInOutSine" }'
          >
            <div className="jak-hero-title fs-70 lh-75 fw-600 mb-20px text-shadow-large ls-minus-2px">
              {hero.heading}
            </div>
            <div>
              <span className="opacity-5 fs-20 w-70 md-w-85 sm-w-100 mb-25px fw-300 d-inline-block">
                {hero.text}
              </span>
            </div>
            <div className="jak-hero-actions">
              {hero.buttons
                .filter((button) => button.label)
                .map((button, index) => (
                  <div key={index} className="icon-with-text-style-08">
                    <div className="feature-box feature-box-left-icon-middle">
                      <div className="feature-box-icon feature-box-icon-rounded w-65px h-65px rounded-circle bg-yellow me-15px rounded-box">
                        <i className="feather icon-feather-arrow-right text-dark-gray icon-extra-medium" />
                      </div>
                      <div className="feature-box-content">
                        <a
                          href={button.href}
                          className="d-inline-block fs-19 text-white text-shadow-double-large"
                        >
                          {button.label}
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

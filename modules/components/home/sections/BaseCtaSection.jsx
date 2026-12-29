import React from "react";

import content from "@/content/pages/home.json";

const { ctaStrip } = content;

const BaseCtaSection = () => {
  return (
    <section className="p-0 bg-base-color">
      <div className="container">
        <div className="row align-items-center justify-content-center g-0">
          <div
            className="col-auto d-flex align-items-center text-center text-md-start px-15px"
            data-anime='{ "translateY": [0, 0], "opacity": [0,1], "duration": 1200, "delay": 0, "staggervalue": 150, "easing": "easeOutQuad" }'
          >
            <div className="fs-19 lh-28 last-paragraph-no-margin text-white pt-15px pb-15px">
              <p>
                {ctaStrip.text}{" "}
                {ctaStrip.link.label ? (
                  <a
                    href={ctaStrip.link.href}
                    className="text-decoration-line-bottom fw-500 text-white"
                  >
                    {ctaStrip.link.label}
                  </a>
                ) : null}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BaseCtaSection;

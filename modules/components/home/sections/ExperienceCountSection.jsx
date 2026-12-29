import React from "react";

import content from "@/content/pages/home.json";

const { stats } = content;

const ExperienceCountSection = () => {
  return (
    <section className="p-0 border-bottom border-color-extra-medium-gray">
      <div className="container">
        <div
          className="row row-cols-1 row-cols-md-4 row-cols-sm-2 justify-content-center jak-stats"
          data-anime='{ "el": "childs", "translateX": [50, 0], "opacity": [0,1], "duration": 800, "delay": 0, "staggervalue": 500, "easing": "easeOutQuad" }'
        >
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`col pt-35px pb-35px text-dark-gray ${
                index < stats.length - 1
                  ? "md-pb-0 border-end border-color-extra-medium-gray sm-border-end-0"
                  : ""
              }`}
            >
              <div className="d-flex flex-column flex-lg-row align-items-center justify-content-center text-center text-lg-start">
                <div className="flex-shrink-0 me-15px md-me-0">
                  <h2 className="mb-0 fw-800">
                    {stat.value}
                    {stat.suffix ? <sup className="fs-18">{stat.suffix}</sup> : null}
                  </h2>
                </div>
                <div>
                  <span className="lh-20 fs-14 fw-600 d-block">{stat.label}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceCountSection;

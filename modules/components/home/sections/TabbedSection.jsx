import React from "react";

import content from "@/content/pages/home.json";

const { serviceTabs } = content;

const TabbedSection = () => {
  const tabs = serviceTabs.tabs;
  if (!tabs.length) return null;

  return (
    <section className="bg-very-light-gray pb-0" id="services">
      <div className="container">
        <div className="row mb-8 sm-mb-10">
          <div className="col-12 tab-style-08">
            <div className="tab-content">
              {tabs.map((tab, index) => (
                <div
                  key={index}
                  className={`tab-pane fade in ${index === 0 ? "active show" : ""}`}
                  id={`tab_eight${index + 1}`}
                >
                  <div className="row align-items-center justify-content-center g-lg-0">
                    <div
                      className="col-md-6 sm-mb-30px position-relative overflow-hidden"
                      data-anime={
                        index === 0
                          ? '{ "effect": "slide", "color": "#005153", "direction":"lr", "easing": "easeOutQuad", "delay":50}'
                          : undefined
                      }
                    >
                      <img
                        src={tab.image}
                        alt={tab.title}
                        width="600"
                        height="505"
                        loading="lazy"
                        decoding="async"
                        className="w-100 border-radius-6px"
                      />
                      {tab.counterLabel ? (
                        <div
                          className="bg-very-light-gray w-250px position-absolute pt-20px pb-20px ps-25px pe-25px border-radius-4px bottom-30px left-40px box-shadow-large d-flex align-items-center"
                          data-anime={
                            index === 0
                              ? '{ "translateY": [0, 0], "opacity": [0,1], "duration": 1200, "delay": 800, "staggervalue": 500, "easing": "easeOutQuad" }'
                              : undefined
                          }
                        >
                          <h2
                            className="vertical-counter d-inline-flex text-dark-gray fw-700 ls-minus-2px md-ls-minus-1px mb-0 text-nowrap border-end border-1 border-color-transparent-dark-very-light pe-20px me-20px"
                            data-to={Number(tab.counter) || 0}
                          />
                          <span className="text-dark-gray ls-minus-05px d-inline-block lh-22">
                            {tab.counterLabel}
                          </span>
                        </div>
                      ) : null}
                    </div>
                    <div
                      className="col-xl-4 col-lg-5 offset-lg-1 col-md-6 text-center text-md-start"
                      data-anime={
                        index === 0
                          ? '{ "el": "childs", "translateX": [50, 0], "opacity": [0,1], "duration": 1200, "delay": 0, "staggervalue": 150, "easing": "easeOutQuad" }'
                          : undefined
                      }
                    >
                      <div className="mb-20px">
                        <div className="separator-line-1px w-50px bg-base-color d-inline-block align-middle me-10px opacity-2" />
                        <span className="d-inline-block text-dark-gray align-middle fw-500 fs-20 ls-minus-05px">
                          {tab.title}
                        </span>
                      </div>
                      <p className="mb-35px md-mb-25px">{tab.text}</p>
                      {serviceTabs.buttonLabel && tab.buttonHref ? (
                        <a
                          href={tab.buttonHref}
                          className="btn btn-large btn-rounded with-rounded btn-white btn-box-shadow fw-600"
                        >
                          {serviceTabs.buttonLabel}
                          <span className="bg-base-color text-white">
                            <i className="bi bi-arrow-right-short icon-extra-medium" />
                          </span>
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="tab-style-08 border-bottom border-color-extra-medium-gray bg-white box-shadow-quadruple-large">
        <div className="container">
          <ul className="nav nav-tabs border-0 fw-500 fs-19 text-center">
            {tabs.map((tab, index) => (
              <li key={index} className="nav-item">
                <a
                  data-bs-toggle="tab"
                  href={`#tab_eight${index + 1}`}
                  className={`nav-link ${index === 0 ? "active" : ""}`}
                  data-tab={index === 0 ? undefined : "counter"}
                >
                  {tab.tabLabel}
                  <span className="tab-border bg-base-color" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default TabbedSection;

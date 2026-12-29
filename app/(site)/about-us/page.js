"use client";
import { useState } from "react";

import content from "@/content/pages/about.json";
import CtaBand from "@/modules/components/common/CtaBand";
import PageBanner from "@/modules/components/common/PageBanner";

const fadeUp =
  '{ "el": "childs", "translateY": [30, 0], "opacity": [0,1], "duration": 600, "delay":0, "staggervalue": 300, "easing": "easeOutQuad" }';
const fadeIn =
  '{ "el": "childs", "opacity": [0,1], "duration": 600, "delay":0, "staggervalue": 300, "easing": "easeOutQuad" }';
const badgeClass =
  "ps-25px pe-25px mb-20px text-uppercase text-base-color fs-14 lh-42px fw-700 border-radius-100px bg-gradient-very-light-gray-transparent d-inline-block";

export default function AboutPage() {
  const [openFAQ, setOpenFAQ] = useState(0);
  const { banner, story, purpose, whyChooseUs, stats, faq, cta } = content;

  return (
    <>
      <PageBanner label={banner.label} heading={banner.heading} />

      {/* start our story section */}
      <section>
        <div className="container">
          <div className="row align-items-center mb-6 sm-mb-8">
            <div className="col-lg-6 col-md-10 md-mb-50px" data-anime={fadeUp}>
              <div className="position-relative">
                <img
                  src={story.image}
                  alt={story.imageAlt}
                  className="w-100 border-radius-6px"
                />
              </div>
            </div>
            <div className="col-lg-6 col-md-10 ps-lg-50px" data-anime={fadeUp}>
              <span className={badgeClass}>{story.badge}</span>
              <h3 className="alt-font text-dark-gray fw-700 ls-minus-2px mb-30px">
                {story.heading}
              </h3>
              {story.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={`${
                    index === story.paragraphs.length - 1 ? "mb-30px" : "mb-25px"
                  } text-dark-gray lh-26 w-90`}
                >
                  {paragraph}
                </p>
              ))}
              {story.highlights.length ? (
                <div className="row mb-35px">
                  {story.highlights.map((highlight, index) => (
                    <div key={index} className="col-sm-6 col-6 mb-20px">
                      <div className="d-flex align-items-center last-paragraph-no-margin">
                        <i className="bi bi-check-circle fs-20 text-base-color me-10px" />
                        <span className="fw-600 text-dark-gray">{highlight}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}
              {story.button.label ? (
                <a
                  href={story.button.href}
                  className="btn btn-medium btn-rounded btn-box-shadow"
                  style={{ backgroundColor: "#ff7a00", color: "#ffffff" }}
                >
                  {story.button.label}
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </section>
      {/* end our story section */}

      {/* start mission and vision section */}
      <section className="bg-very-light-gray">
        <div className="container">
          <div className="row justify-content-center mb-6 text-center">
            <div className="col-lg-8">
              <span className={badgeClass}>{purpose.badge}</span>
              <h3 className="alt-font text-dark-gray fw-700 ls-minus-2px">
                {purpose.heading}
              </h3>
            </div>
          </div>
          <div className="row" data-anime={fadeUp}>
            {purpose.cards.map((card, index) => (
              <div
                key={index}
                className={`col-lg-6 col-md-10 mx-auto ${
                  index < purpose.cards.length - 1 ? "md-mb-50px" : ""
                }`}
              >
                <div className="bg-white p-50px border-radius-6px box-shadow-large last-paragraph-no-margin h-100">
                  <div className="mb-30px">
                    <i className={`bi ${card.icon} fs-40 text-base-color`} />
                  </div>
                  <h5 className="alt-font text-dark-gray fw-700 mb-20px">
                    {card.title}
                  </h5>
                  <p className="text-dark-gray lh-26">{card.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* end mission and vision section */}

      {/* start why choose us section */}
      <section>
        <div className="container">
          <div className="row justify-content-center mb-6 text-center">
            <div className="col-lg-8">
              <span className={badgeClass}>{whyChooseUs.badge}</span>
              <h3 className="alt-font text-dark-gray fw-700 ls-minus-2px">
                {whyChooseUs.heading}
              </h3>
            </div>
          </div>
          <div
            className="row row-cols-1 row-cols-xl-4 row-cols-lg-2 row-cols-md-1"
            data-anime={fadeUp}
          >
            {whyChooseUs.cards.map((card, index) => (
              <div key={index} className="col mb-40px">
                <div className="bg-white p-40px border-radius-6px box-shadow-medium text-center last-paragraph-no-margin h-100">
                  <i className={`bi ${card.icon} fs-40 text-base-color mb-20px d-block`} />
                  <h5 className="alt-font text-dark-gray fw-700 mb-15px">
                    {card.title}
                  </h5>
                  <p className="text-dark-gray lh-26">{card.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* end why choose us section */}

      {/* start stats section */}
      {stats.length ? (
        <section
          className="bg-dark-gray pt-60px pb-60px"
          style={{ background: "linear-gradient(90deg, #1a1a1a 0%, #2d2d2d 100%)" }}
        >
          <div className="container">
            <div className="row row-cols-2 row-cols-lg-4 text-center">
              {stats.map((stat, index) => (
                <div key={index} className="col mb-40px mb-lg-0">
                  <div className="text-white" data-anime={fadeIn}>
                    <h3
                      className="alt-font text-white fw-700 mb-15px"
                      style={{ fontSize: "48px" }}
                    >
                      {stat.value}
                    </h3>
                    <p className="fw-500 mb-0">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}
      {/* end stats section */}

      {/* start faq section */}
      {faq.items.length ? (
        <section>
          <div className="container">
            <div className="row justify-content-center mb-6 text-center">
              <div className="col-lg-8">
                <span className={badgeClass}>{faq.badge}</span>
                <h3 className="alt-font text-dark-gray fw-700 ls-minus-2px mb-50px xs-mb-35px">
                  {faq.heading}
                </h3>
              </div>
            </div>
            <div className="row justify-content-center">
              <div className="col-lg-8">
                <div className="accordion accordion-style-02" id="faqAccordion">
                  {faq.items.map((item, index) => (
                    <div key={index} className="accordion-item">
                      <h5 className="accordion-header">
                        <button
                          className={`accordion-button ${openFAQ === index ? "" : "collapsed"}`}
                          type="button"
                          aria-expanded={openFAQ === index}
                          onClick={() => setOpenFAQ(openFAQ === index ? -1 : index)}
                        >
                          {item.question}
                        </button>
                      </h5>
                      <div
                        id={`collapse-${index}`}
                        className={`accordion-collapse collapse ${openFAQ === index ? "show" : ""}`}
                      >
                        <div className="accordion-body">{item.answer}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : null}
      {/* end faq section */}

      <CtaBand cta={cta} />
    </>
  );
}

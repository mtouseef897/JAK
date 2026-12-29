"use client";
import Link from "next/link";

import content from "@/content/pages/services.json";

export default function ServicesPage() {
  const { banner, stats, servicesSection: section, cta } = content;

  return (
    <>
      {/* start page title */}
      <section
        className="top-space-margin page-title-big-typography cover-background jak-page-title magic-cursor round-cursor"
      >
        <div className="container">
          <div className="row extra-very-small-screen align-items-center">
            <div className="col-lg-5 col-sm-8 position-relative page-title-extra-small">
              <h1 className="mb-20px xs-mb-20px text-white text-shadow-medium">
                <span className="w-30px h-2px bg-yellow d-inline-block align-middle position-relative top-minus-2px me-10px" />
                {banner.label}
              </h1>
              <h2 className="text-white text-shadow-medium fw-500 ls-minus-2px mb-0">
                {banner.heading}
              </h2>
            </div>
          </div>
        </div>
      </section>
      {/* end page title */}

      {/* start stats section */}
      <section>
        <div className="container">
          <div className="row row-cols-2 text-center mb-6">
            {stats.map((stat, index) => (
              <div key={index} className="col mb-40px mb-md-0">
                <h3
                  className="alt-font text-dark-gray fw-700 mb-10px"
                  style={{ fontSize: "48px" }}
                >
                  {stat.value}
                </h3>
                <p className="text-dark-gray fw-600 lh-26">{stat.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* end stats section */}

      {/* start services grid section */}
      <section>
        <div className="container">
          <div className="row justify-content-center mb-6 text-center">
            <div className="col-lg-8">
              <span className="ps-25px pe-25px mb-20px text-uppercase text-base-color fs-14 lh-42px fw-700 border-radius-100px bg-gradient-very-light-gray-transparent d-inline-block">
                {section.badge}
              </span>
              <h3 className="alt-font text-dark-gray fw-700 ls-minus-2px">
                {section.heading}
              </h3>
            </div>
          </div>

          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4">
            {section.services.map((service, index) => (
              <div key={index} className="col mb-40px">
                <div
                  className="bg-white p-40px border-radius-8px text-center h-100"
                  style={{
                    boxShadow: "0 5px 20px rgba(0, 0, 0, 0.08)",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-10px)";
                    e.currentTarget.style.boxShadow =
                      "0 15px 40px rgba(0, 0, 0, 0.12)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow =
                      "0 5px 20px rgba(0, 0, 0, 0.08)";
                  }}
                >
                  <i
                    className={`bi ${service.icon} fs-48 text-base-color d-block mb-20px`}
                  />
                  <h5 className="alt-font text-dark-gray fw-700 mb-15px">
                    {service.title}
                  </h5>
                  <p className="text-dark-gray lh-26 mb-25px">
                    {service.description}
                  </p>
                  <Link
                    href={service.href}
                    className="fw-600 text-base-color text-decoration-line-bottom"
                  >
                    {section.linkLabel}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* end services grid section */}

      {/* start cta section */}
      <section className="bg-gradient-flamingo-amethyst-green">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center">
              <h3 className="text-white fw-700 ls-minus-2px mb-20px">
                {cta.heading}
              </h3>
              <p className="text-white mb-35px fw-500 lh-26">
                {cta.text}
              </p>
              <a
                href={cta.button.href}
                className="btn btn-medium btn-rounded btn-box-shadow"
                style={{ backgroundColor: "#ffffff", color: "#ff7a00" }}
              >
                {cta.button.label}
              </a>
            </div>
          </div>
        </div>
      </section>
      {/* end cta section */}
    </>
  );
}

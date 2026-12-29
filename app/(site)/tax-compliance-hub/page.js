"use client";
import { useState } from "react";

import content from "@/content/pages/tax-hub.json";
import PageBanner from "@/modules/components/common/PageBanner";

export default function TaxComplianceHubPage() {
  const [activeTab, setActiveTab] = useState(0);
  const { banner, jurisdictions, servicesHeading, noteTitle, cta } = content;
  const currentTab = jurisdictions[activeTab] || jurisdictions[0];

  return (
    <>
      <PageBanner label={banner.label} heading={banner.heading} />

      {/* start tab navigation section */}
      <section>
        <div className="container">
          {/* Tab Navigation */}
          <div
            className="row justify-content-center mb-50px"
            data-anime='{ "translateY": [30, 0], "opacity": [0,1], "duration": 600, "delay":0, "easing": "easeOutQuad" }'
          >
            <div className="col-lg-10">
              <div
                className="d-flex justify-content-center gap-30px border-bottom"
                style={{
                  borderBottomColor: "#e0e0e0",
                  borderBottomWidth: "1px",
                  flexWrap: "wrap",
                }}
              >
                {jurisdictions.map((jurisdiction, tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    style={{
                      background: "none",
                      border: "none",
                      padding: "15px 20px",
                      cursor: "pointer",
                      fontSize: "16px",
                      fontWeight: activeTab === tab ? "700" : "500",
                      color: activeTab === tab ? "#001a4d" : "#999999",
                      borderBottom:
                        activeTab === tab ? "3px solid #ff7a00" : "none",
                      marginBottom: "-1px",
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      if (activeTab !== tab) {
                        e.currentTarget.style.color = "#666666";
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (activeTab !== tab) {
                        e.currentTarget.style.color = "#999999";
                      }
                    }}
                  >
                    {jurisdiction.tabLabel}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Tab Content */}
          <div
            className="row justify-content-center"
            data-anime='{ "translateY": [30, 0], "opacity": [0,1], "duration": 600, "delay":200, "easing": "easeOutQuad" }'
          >
            <div className="col-lg-10">
              <div className="row align-items-start g-50px">
                {/* Main Content */}
                <div className="col-lg-8">
                  <h3 className="alt-font text-dark-gray fw-700 ls-minus-1px mb-15px">
                    {currentTab.heading}
                  </h3>
                  <h5 className="text-base-color fw-600 mb-25px">
                    {currentTab.subheading}
                  </h5>
                  <p className="text-dark-gray lh-26 mb-30px">
                    {currentTab.description}
                  </p>

                  {/* Services List */}
                  <div className="mb-40px">
                    <h6 className="alt-font text-dark-gray fw-700 mb-20px">
                      {servicesHeading}
                    </h6>
                    <div className="row">
                      {currentTab.services.map((service, index) => (
                        <div key={index} className="col-md-6 mb-15px">
                          <div className="d-flex align-items-start">
                            <i className="bi bi-check2 text-base-color fw-700 me-10px mt-2px" />
                            <span className="text-dark-gray fw-500">
                              {service}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA Button */}
                  {currentTab.button.label ? (
                    <a
                      href={currentTab.button.href}
                      className="btn btn-medium btn-rounded btn-box-shadow"
                      style={{ backgroundColor: "#ff7a00", color: "#ffffff" }}
                    >
                      {currentTab.button.label}
                    </a>
                  ) : null}
                </div>

                {/* Side Note */}
                <div className="col-lg-4">
                  <div
                    className="bg-light-gray p-40px border-radius-8px text-white"
                    style={{
                      position: "sticky",
                      top: "100px",
                    }}
                  >
                    <h6 className="fw-700 mb-15px">{noteTitle}</h6>
                    <p className="lh-26 mb-0 fs-14">{currentTab.note}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* end tab navigation section */}

      {/* start cta strip section */}
      <section
        className="pt-60px pb-60px"
        style={{
          background: "linear-gradient(90deg, #E87722 0%, #ff8b2b 100%)",
        }}
      >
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
                style={{ backgroundColor: "#ffffff", color: "#E87722" }}
              >
                {cta.button.label}
              </a>
            </div>
          </div>
        </div>
      </section>
      {/* end cta strip section */}
    </>
  );
}

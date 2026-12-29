"use client";

import content from "@/content/pages/pricing.json";
import PageBanner from "@/modules/components/common/PageBanner";

const badgeClass =
  "ps-25px pe-25px mb-20px text-uppercase text-base-color fs-14 lh-42px fw-700 border-radius-100px bg-gradient-very-light-gray-transparent d-inline-block";

export default function PricingPage() {
  const { banner, plansSection, consultation, whyPricing } = content;

  return (
    <>
      <PageBanner label={banner.label} heading={banner.heading} />

      {/* start pricing section */}
      <section>
        <div className="container">
          <div className="row justify-content-center mb-6 text-center">
            <div className="col-lg-8">
              <span className={badgeClass}>{plansSection.badge}</span>
              <h3 className="alt-font text-dark-gray fw-700 ls-minus-2px mb-15px">
                {plansSection.heading}
              </h3>
              <p className="text-dark-gray lh-26">{plansSection.text}</p>
            </div>
          </div>

          <div className="row">
            {plansSection.plans.map((plan, index) => (
              <div
                key={index}
                className="col-lg-4 col-md-6 mx-auto mb-40px md-mb-50px"
                data-anime={`{ "el": "childs", "translateY": [30, 0], "opacity": [0,1], "duration": 600, "delay":${
                  index * 100
                }, "staggervalue": 300, "easing": "easeOutQuad" }`}
              >
                <div
                  className="bg-white border-radius-8px overflow-hidden h-100"
                  style={{
                    boxShadow: plan.mostPopular
                      ? "0 15px 40px rgba(255, 122, 0, 0.15)"
                      : "0 5px 20px rgba(0, 0, 0, 0.08)",
                    position: "relative",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    if (!plan.mostPopular) {
                      e.currentTarget.style.transform = "translateY(-10px)";
                      e.currentTarget.style.boxShadow =
                        "0 15px 40px rgba(0, 0, 0, 0.12)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  {plan.mostPopular ? (
                    <>
                      <div style={{ height: "5px", backgroundColor: "#ff7a00" }} />
                      <div
                        style={{
                          position: "absolute",
                          top: "15px",
                          left: "50%",
                          transform: "translateX(-50%)",
                          zIndex: 10,
                        }}
                      >
                        <span
                          className="ps-20px pe-20px text-uppercase text-white fs-12 fw-700 border-radius-100px"
                          style={{ backgroundColor: "#ff7a00" }}
                        >
                          {plansSection.popularBadge}
                        </span>
                      </div>
                    </>
                  ) : null}

                  <div
                    className="p-40px"
                    style={{ paddingTop: plan.mostPopular ? "60px" : "40px" }}
                  >
                    <h5 className="alt-font text-dark-gray fw-700 mb-10px">
                      {plan.name}
                    </h5>
                    <p className="text-base-color fw-600 fs-14 mb-30px">
                      {plan.bestFor}
                    </p>

                    <div className="mb-30px pb-30px border-bottom">
                      <h3 className="alt-font text-dark-gray fw-700 mb-0">
                        {plan.price}
                      </h3>
                      {plan.priceNote ? (
                        <p className="text-dark-gray fs-14 mb-0">{plan.priceNote}</p>
                      ) : null}
                    </div>

                    <div className="mb-35px">
                      {plan.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="mb-20px">
                          <div className="d-flex align-items-start">
                            <i className="bi bi-check2 text-base-color fw-700 me-10px mt-2px" />
                            <span className="text-dark-gray fw-600">
                              {feature.name}
                            </span>
                          </div>
                          {feature.detail ? (
                            <p className="text-dark-gray fs-14 ms-25px mb-0">
                              {feature.detail}
                            </p>
                          ) : null}
                        </div>
                      ))}
                    </div>

                    {plan.button.label ? (
                      <a
                        href={plan.button.href}
                        className="btn btn-medium btn-rounded btn-block w-100 fw-600"
                        style={{
                          backgroundColor: plan.mostPopular ? "#ff7a00" : "#ffffff",
                          color: plan.mostPopular ? "#ffffff" : "#ff7a00",
                          border: "2px solid #ff7a00",
                          transition: "all 0.3s ease",
                        }}
                        onMouseEnter={(e) => {
                          if (!plan.mostPopular) {
                            e.currentTarget.style.backgroundColor = "#ff7a00";
                            e.currentTarget.style.color = "#ffffff";
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (!plan.mostPopular) {
                            e.currentTarget.style.backgroundColor = "#ffffff";
                            e.currentTarget.style.color = "#ff7a00";
                          }
                        }}
                      >
                        {plan.button.label}
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* end pricing section */}

      {/* start consultation cta section */}
      <section className="bg-very-light-gray">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center">
              <h3 className="alt-font text-dark-gray fw-700 ls-minus-2px mb-20px">
                {consultation.heading}
              </h3>
              <p className="text-dark-gray lh-26 mb-40px">{consultation.text}</p>
              {consultation.button.label ? (
                <a
                  href={consultation.button.href}
                  className="btn btn-medium btn-rounded btn-box-shadow"
                  style={{ backgroundColor: "#ff7a00", color: "#ffffff" }}
                >
                  {consultation.button.label}
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </section>
      {/* end consultation cta section */}

      {/* start why pricing section */}
      <section>
        <div className="container">
          <div className="row justify-content-center mb-6 text-center">
            <div className="col-lg-8">
              <h3 className="alt-font text-dark-gray fw-700 ls-minus-2px mb-20px">
                {whyPricing.heading}
              </h3>
              <p className="text-dark-gray lh-26">{whyPricing.text}</p>
            </div>
          </div>

          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3">
            {whyPricing.cards.map((card, index) => (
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
      {/* end why pricing section */}
    </>
  );
}

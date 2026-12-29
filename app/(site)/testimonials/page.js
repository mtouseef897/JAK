"use client";

import content from "@/content/pages/testimonials.json";
import PageBanner from "@/modules/components/common/PageBanner";

const badgeClass =
  "ps-25px pe-25px mb-20px text-uppercase text-base-color fs-14 lh-42px fw-700 border-radius-100px bg-gradient-very-light-gray-transparent d-inline-block";

const initials = (name) =>
  String(name || "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

const renderStars = (rating) =>
  Array.from({ length: 5 }).map((_, i) => (
    <i
      key={i}
      className={`bi ${i < rating ? "bi-star-fill" : "bi-star"}`}
      style={{
        color: i < rating ? "#ff7a00" : "#e0e0e0",
        marginRight: "4px",
        fontSize: "16px",
      }}
    />
  ));

export default function TestimonialsPage() {
  const { banner, intro, testimonials, stats, cta } = content;

  return (
    <>
      <PageBanner label={banner.label} heading={banner.heading} />

      {/* start testimonials section */}
      <section>
        <div className="container">
          <div className="row justify-content-center mb-6 text-center">
            <div className="col-lg-8">
              <span className={badgeClass}>{intro.badge}</span>
              <h3 className="alt-font text-dark-gray fw-700 ls-minus-2px mb-15px">
                {intro.heading}
              </h3>
              <p className="text-dark-gray lh-26">{intro.text}</p>
            </div>
          </div>

          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-30px">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="col"
                data-anime={`{ "el": "childs", "translateY": [30, 0], "opacity": [0,1], "duration": 600, "delay":${
                  index * 100
                }, "staggervalue": 300, "easing": "easeOutQuad" }`}
              >
                <div
                  className="bg-white border-radius-8px p-40px h-100"
                  style={{
                    boxShadow: "0 5px 20px rgba(0, 0, 0, 0.08)",
                    position: "relative",
                    overflow: "hidden",
                    transition: "all 0.3s ease",
                    borderTop: "3px solid transparent",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderTopColor = "#001a4d";
                    e.currentTarget.style.boxShadow = "0 10px 30px rgba(0, 0, 0, 0.12)";
                    e.currentTarget.style.transform = "translateY(-5px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderTopColor = "transparent";
                    e.currentTarget.style.boxShadow = "0 5px 20px rgba(0, 0, 0, 0.08)";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <div className="mb-20px">{renderStars(Number(testimonial.rating) || 0)}</div>

                  <p
                    className="text-dark-gray lh-26 mb-30px"
                    style={{ fontStyle: "italic", fontSize: "15px", minHeight: "80px" }}
                  >
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>

                  <div
                    style={{ height: "1px", backgroundColor: "#e0e0e0", marginBottom: "20px" }}
                  />

                  <div className="d-flex align-items-center">
                    {testimonial.photo ? (
                      <img
                        src={testimonial.photo}
                        alt={testimonial.name}
                        width="50"
                        height="50"
                        loading="lazy"
                        decoding="async"
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "50%",
                          objectFit: "cover",
                          marginRight: "15px",
                        }}
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="d-inline-flex align-items-center justify-content-center fw-600 flex-shrink-0"
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "50%",
                          marginRight: "15px",
                          backgroundColor: "#ff7a00",
                          color: "#ffffff",
                          fontSize: "18px",
                        }}
                      >
                        {initials(testimonial.name)}
                      </span>
                    )}
                    <div>
                      <h6 className="text-dark-gray fw-700 mb-5px">{testimonial.name}</h6>
                      <p className="text-base-color fw-600 fs-13 mb-0">
                        {[testimonial.role, testimonial.country].filter(Boolean).join(", ")}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* end testimonials section */}

      {/* start stats section */}
      <section className="bg-very-light-gray">
        <div className="container">
          <div className="row justify-content-center mb-6 text-center">
            <div className="col-lg-8">
              <h3 className="alt-font text-dark-gray fw-700 ls-minus-2px mb-15px">
                {stats.heading}
              </h3>
              <p className="text-dark-gray lh-26">{stats.text}</p>
            </div>
          </div>

          <div className="row row-cols-2 row-cols-lg-4 text-center">
            {stats.items.map((stat, index) => (
              <div key={index} className="col mb-40px">
                <h3
                  className="alt-font text-dark-gray fw-700 mb-10px"
                  style={{ fontSize: "40px" }}
                >
                  {stat.value}
                </h3>
                <p className="text-dark-gray fw-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* end stats section */}

      {/* start become a client cta section */}
      <section>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center">
              <h3 className="alt-font text-dark-gray fw-700 ls-minus-2px mb-20px">
                {cta.heading}
              </h3>
              <p className="text-dark-gray lh-26 mb-40px">{cta.text}</p>
              {cta.button.label ? (
                <a
                  href={cta.button.href}
                  className="btn btn-medium btn-rounded btn-box-shadow"
                  style={{ backgroundColor: "#ff7a00", color: "#ffffff" }}
                >
                  {cta.button.label}
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </section>
      {/* end become a client cta section */}
    </>
  );
}

"use client";

import content from "@/content/pages/team.json";
import CtaBand from "@/modules/components/common/CtaBand";
import PageBanner from "@/modules/components/common/PageBanner";

const lift = (e, shadow) => {
  e.currentTarget.style.transform = "translateY(-10px)";
  e.currentTarget.style.boxShadow = shadow;
};
const drop = (e, shadow) => {
  e.currentTarget.style.transform = "translateY(0)";
  e.currentTarget.style.boxShadow = shadow;
};

export default function TeamPage() {
  const { banner, founder, growing, members, cta } = content;

  return (
    <>
      <PageBanner label={banner.label} heading={banner.heading} />

      {/* start founder section */}
      <section>
        <div className="container">
          <div className="row justify-content-center mb-6">
            <div className="col-lg-8 col-md-10">
              <div
                className="bg-white border-radius-8px box-shadow-large overflow-hidden"
                data-anime='{ "el": "childs", "translateY": [30, 0], "opacity": [0,1], "duration": 600, "delay":0, "staggervalue": 300, "easing": "easeOutQuad" }'
                style={{
                  transition: "all 0.3s ease",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-10px)";
                  e.currentTarget.style.boxShadow =
                    "0 20px 50px rgba(0, 0, 0, 0.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 10px 30px rgba(0, 0, 0, 0.1)";
                }}
              >
                <div className="row align-items-center g-0">
                  {/* Photo */}
                  <div className="col-lg-5">
                    <img
                      src={founder.photo}
                      alt={founder.name}
                      className="w-100 h-100"
                      style={{ objectFit: "cover", minHeight: "400px" }}
                    />
                  </div>

                  {/* Content */}
                  <div className="col-lg-7 p-50px md-p-40px sm-p-30px">
                    <span className="ps-15px pe-15px mb-20px text-uppercase text-base-color fs-13 fw-700 border-radius-100px bg-gradient-very-light-gray d-inline-block">
                      {founder.badge}
                    </span>

                    <h3 className="alt-font text-dark-gray fw-700 ls-minus-1px mb-10px">
                      {founder.name}
                    </h3>

                    <h5 className="text-base-color fw-600 mb-25px">
                      {founder.designation}
                    </h5>

                    <div className="mb-30px">
                      <div className="d-flex align-items-center mb-15px">
                        <i className="bi bi-award text-base-color me-10px" />
                        <span className="fw-600 text-dark-gray">
                          {founder.credentials}
                        </span>
                      </div>
                      <div className="d-flex align-items-center mb-15px">
                        <i className="bi bi-clock-history text-base-color me-10px" />
                        <span className="fw-600 text-dark-gray">
                          {founder.experience}
                        </span>
                      </div>
                      <div className="d-flex align-items-start">
                        <i className="bi bi-lightning text-base-color me-10px mt-5px" />
                        <span className="text-dark-gray lh-26">
                          {founder.expertise}
                        </span>
                      </div>
                    </div>

                    {/* Social Icons */}
                    <div className="d-flex gap-15px">
                      {founder.socials.map((social, index) => (
                        <a
                          key={index}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="d-flex align-items-center justify-content-center"
                          style={{
                            width: "40px",
                            height: "40px",
                            borderRadius: "50%",
                            backgroundColor: "#f0f0f0",
                            color: "#ff7a00",
                            transition: "all 0.3s ease",
                            textDecoration: "none",
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = "#ff7a00";
                            e.currentTarget.style.color = "#ffffff";
                            e.currentTarget.style.transform =
                              "translateY(-5px)";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = "#f0f0f0";
                            e.currentTarget.style.color = "#ff7a00";
                            e.currentTarget.style.transform = "translateY(0)";
                          }}
                          title={social.label}
                        >
                          <i className={`bi ${social.icon} fs-18`} />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {growing.show ? (
            <div className="row justify-content-center">
              <div className="col-lg-8 col-md-10 text-center">
                <div
                  className="bg-very-light-gray p-50px border-radius-8px"
                  data-anime='{ "translateY": [30, 0], "opacity": [0,1], "duration": 600, "delay":200, "easing": "easeOutQuad" }'
                >
                  <i
                    className="bi bi-people fs-48 text-base-color d-block mb-20px"
                    style={{ opacity: 0.5 }}
                  />
                  <h5 className="alt-font text-dark-gray fw-700 mb-15px">
                    {growing.heading}
                  </h5>
                  <p className="text-dark-gray lh-26 mb-0">{growing.text}</p>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </section>
      {/* end founder section */}

      {/* start team members section */}
      {members.people.length ? (
        <section className="bg-very-light-gray">
          <div className="container">
            <div className="row justify-content-center mb-6 text-center">
              <div className="col-lg-8">
                <h3 className="alt-font text-dark-gray fw-700 ls-minus-2px">
                  {members.heading}
                </h3>
                <p className="text-dark-gray lh-26">{members.text}</p>
              </div>
            </div>

            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 justify-content-center">
              {members.people.map((person, index) => (
                <div key={index} className="col mb-40px">
                  <div
                    className="bg-white p-40px border-radius-8px text-center h-100 d-flex flex-column align-items-center justify-content-center"
                    style={{ minHeight: "320px", transition: "all 0.3s ease" }}
                    onMouseEnter={(e) => lift(e, "0 20px 50px rgba(0, 0, 0, 0.1)")}
                    onMouseLeave={(e) => drop(e, "0 5px 15px rgba(0, 0, 0, 0.05)")}
                  >
                    {person.photo ? (
                      <img
                        src={person.photo}
                        alt={person.name}
                        width="100"
                        height="100"
                        loading="lazy"
                        decoding="async"
                        style={{
                          width: "100px",
                          height: "100px",
                          borderRadius: "50%",
                          objectFit: "cover",
                          marginBottom: "20px",
                        }}
                      />
                    ) : (
                      <div
                        className="d-flex align-items-center justify-content-center"
                        style={{
                          width: "100px",
                          height: "100px",
                          borderRadius: "50%",
                          backgroundColor: "#f0f0f0",
                          marginBottom: "20px",
                        }}
                      >
                        <i className="bi bi-person-fill fs-40 text-base-color" />
                      </div>
                    )}
                    <h5 className="alt-font text-dark-gray fw-700 mb-5px">
                      {person.name}
                    </h5>
                    {person.role ? (
                      <p className="text-base-color fw-600 fs-14 mb-10px">
                        {person.role}
                      </p>
                    ) : null}
                    {person.text ? (
                      <p className="text-dark-gray lh-26 mb-0 fs-14">{person.text}</p>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}
      {/* end team members section */}

      <CtaBand cta={cta} />
    </>
  );
}

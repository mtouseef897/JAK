import Link from "next/link";

const orangeButton = { backgroundColor: "#ff7a00", color: "#ffffff" };

// Renders one service page from its content/services/<slug>.json file.
const ServiceDetail = ({ service }) => {
  const { banner, intro, benefits, primaryButton, sidebar, cta } = service;

  return (
    <>
      <section className="top-space-margin page-title-big-typography cover-background jak-page-title magic-cursor round-cursor">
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

      <section>
        <div className="container">
          <div className="row g-50px">
            <div className="col-lg-8">
              <div>
                <h3 className="alt-font text-dark-gray fw-700 ls-minus-2px mb-30px">
                  {intro.heading}
                </h3>

                {intro.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className={`text-dark-gray lh-26 ${
                      index === intro.paragraphs.length - 1 ? "mb-40px" : "mb-25px"
                    }`}
                  >
                    {paragraph}
                  </p>
                ))}

                {benefits.items.length ? (
                  <>
                    <h5 className="alt-font text-dark-gray fw-700 mb-30px">
                      {benefits.heading}
                    </h5>
                    <div className="row mb-50px">
                      {benefits.items.map((benefit, index) => (
                        <div key={index} className="col-md-6 mb-20px">
                          <div className="d-flex align-items-start">
                            <i className="bi bi-check2 text-base-color fw-700 me-15px mt-3px" />
                            <span className="text-dark-gray fw-500">{benefit}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                ) : null}

                {primaryButton.label ? (
                  <a
                    href={primaryButton.href}
                    className="btn btn-medium btn-rounded btn-box-shadow"
                    style={orangeButton}
                  >
                    {primaryButton.label}
                  </a>
                ) : null}
              </div>
            </div>

            <div className="col-lg-4">
              <div
                className="bg-very-light-gray p-40px border-radius-8px"
                style={{ position: "sticky", top: "100px" }}
              >
                {sidebar.related.length ? (
                  <>
                    <h6 className="alt-font text-dark-gray fw-700 mb-30px">
                      {sidebar.relatedTitle}
                    </h6>
                    <div className="last-paragraph-no-margin">
                      {sidebar.related.map((item, index) => (
                        <Link
                          key={index}
                          href={item.href}
                          className="d-block text-base-color fw-600 mb-15px text-decoration-line-bottom"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                    <hr className="my-30px" />
                  </>
                ) : null}

                {sidebar.boxTitle ? (
                  <h6 className="alt-font text-dark-gray fw-700 mb-20px">
                    {sidebar.boxTitle}
                  </h6>
                ) : null}

                {sidebar.boxText ? (
                  <p className="text-dark-gray fs-14 lh-26">{sidebar.boxText}</p>
                ) : null}

                {sidebar.checklist.length ? (
                  <ul className="list-unstyled">
                    {sidebar.checklist.map((item, index) => (
                      <li
                        key={index}
                        className={index === sidebar.checklist.length - 1 ? "" : "mb-10px"}
                      >
                        <i className="bi bi-check2 text-base-color me-8px fw-700" />
                        <span className="text-dark-gray fw-500">{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                {sidebar.boxButton.label ? (
                  <a
                    href={sidebar.boxButton.href}
                    className="btn btn-small btn-rounded w-100"
                    style={orangeButton}
                  >
                    {sidebar.boxButton.label}
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-light-gray">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center">
              <h3 className="text-white fw-700 ls-minus-2px mb-20px">{cta.heading}</h3>
              <p className="text-white mb-35px fw-500 lh-26">{cta.text}</p>
              {cta.button.label ? (
                <a
                  href={cta.button.href}
                  className="btn btn-medium btn-rounded btn-box-shadow"
                  style={{ backgroundColor: "#ffffff", color: "#ff7a00" }}
                >
                  {cta.button.label}
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ServiceDetail;

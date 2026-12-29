// The closing "Ready to ...?" band used at the bottom of inner pages.
const CtaBand = ({ cta, className = "bg-light-gray" }) => {
  if (!cta || !cta.heading) return null;

  return (
    <section className={`position-relative ${className}`}>
      <div className="container">
        <div className="row justify-content-center align-items-center">
          <div className="col-lg-8 text-center">
            <h3 className="text-white fw-700 ls-minus-2px mb-25px">{cta.heading}</h3>
            {cta.text ? (
              <p className="text-white mb-35px fw-500 lh-26">{cta.text}</p>
            ) : null}
            {cta.button && cta.button.label ? (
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
  );
};

export default CtaBand;

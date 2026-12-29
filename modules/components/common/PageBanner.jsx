// The dark title banner at the top of every inner page.
const PageBanner = ({ label, heading, animate = true }) => (
  <section className="top-space-margin page-title-big-typography cover-background jak-page-title magic-cursor round-cursor">
    <div className="container">
      <div className="row extra-very-small-screen align-items-center">
        <div
          className="col-lg-5 col-sm-8 position-relative page-title-extra-small"
          data-anime={
            animate
              ? '{ "el": "childs", "opacity": [0, 1], "translateX": [-30, 0], "duration": 800, "delay": 0, "staggervalue": 300, "easing": "easeOutQuad" }'
              : undefined
          }
        >
          <h1 className="mb-20px xs-mb-20px text-white text-shadow-medium">
            <span className="w-30px h-2px bg-yellow d-inline-block align-middle position-relative top-minus-2px me-10px" />
            {label}
          </h1>
          {heading ? (
            <h2 className="text-white text-shadow-medium fw-500 ls-minus-2px mb-0">
              {heading}
            </h2>
          ) : null}
        </div>
      </div>
    </div>
  </section>
);

export default PageBanner;

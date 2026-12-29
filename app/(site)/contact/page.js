"use client";
import { useState } from "react";
import content from "@/content/pages/contact.json";
import PageBanner from "@/modules/components/common/PageBanner";

const { banner, intro, infoColumns, banner2, form } = content;

const emptyForm = {
  full_name: "",
  email_address: "",
  whatsapp_phone: "",
  country: "",
  service_required: "",
  jurisdiction: "",
  heard_about_us: "",
  message: "",
};

export default function ContactPage() {
  const [formData, setFormData] = useState(emptyForm);
  const [succeeded, setSucceeded] = useState(false);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();

    // Validate required fields
    if (!formData.full_name.trim()) {
      setSucceeded(false);
      setResult(form.missingNameMessage);
      return;
    }
    if (!formData.email_address.trim()) {
      setSucceeded(false);
      setResult(form.missingEmailMessage);
      return;
    }
    if (!formData.message.trim()) {
      setSucceeded(false);
      setResult(form.missingMessageMessage);
      return;
    }

    setLoading(true);
    setResult("");
    setSucceeded(false);

    try {
      const formDataToSend = new FormData();
      Object.keys(formData).forEach((key) => {
        formDataToSend.append(key, formData[key]);
      });
      formDataToSend.append(
        "access_key",
        "1ea32568-194d-42aa-a164-318a0e6329ea",
      );

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formDataToSend,
      });

      const data = await response.json();

      if (data.success) {
        setSucceeded(true);
        setResult(form.successMessage);
        setFormData(emptyForm);

        // Auto-dismiss success message after 5 seconds
        setTimeout(() => {
          setResult("");
          setSucceeded(false);
        }, 5000);
      } else {
        console.error("Form submission failed:", data);
        setResult(form.errorMessage);
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setResult(form.networkErrorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <PageBanner label={banner.label} heading={banner.heading} />
      {/* start section */}
      <section id="down-section">
        <div className="container">
          <div className="row align-items-end justify-content-center mb-6 text-center text-lg-start sm-mb-8">
            <div
              className="col-xl-5 col-lg-7 col-md-10 md-mb-25px"
              data-anime='{ "el": "childs", "translateY": [30, 0], "opacity": [0,1], "duration": 600, "delay":0, "staggervalue": 300, "easing": "easeOutQuad" }'
            >
              <span className="ps-25px pe-25px mb-20px text-uppercase text-base-color fs-14 lh-42px fw-700 border-radius-100px bg-gradient-very-light-gray-transparent d-inline-block">
                {intro.badge}
              </span>
              <h3 className="text-dark-gray fw-700 ls-minus-1px mb-0">
                {intro.heading}
              </h3>
            </div>
            <div className="col-xl-6 offset-xl-1 col-lg-5 col-md-10 last-paragraph-no-margin">
              <p
                className="w-90 lg-w-100"
                data-anime='{ "el": "lines", "translateY": [30, 0], "opacity": [0,1], "duration": 600, "delay":0, "staggervalue": 300, "easing": "easeOutQuad" }'
              >
                {intro.text}
              </p>
            </div>
          </div>
          <div
            className="row row-cols-1 row-cols-xl-3 row-cols-lg-3 row-cols-md-2 row-cols-sm-2 mb-6 sm-mb-8"
            data-anime='{ "el": "childs", "translateY": [30, 0], "opacity": [0,1], "duration": 600, "delay":0, "staggervalue": 300, "easing": "easeOutQuad" }'
          >
            <div className="col md-mb-30px text-center text-sm-start">
              <span className="alt-font fs-18 fw-700 d-block w-90 text-dark-gray border-bottom border-2 border-color-dark-gray pb-15px mb-15px xs-w-100">
                <i className="feather icon-feather-map-pin d-inline-block icon-small me-10px" />
                {infoColumns.location.title}
              </span>
              <div className="last-paragraph-no-margin">
                {infoColumns.location.lines.map((line, index) => (
                  <p key={index}>{line}</p>
                ))}
              </div>
            </div>
            <div className="col md-mb-30px text-center text-sm-start">
              <span className="alt-font fs-18 fw-700 d-block w-90 text-dark-gray border-bottom border-2 border-color-dark-gray pb-15px mb-15px xs-w-100">
                <i className="feather icon-feather-mail d-inline-block icon-small me-10px" />
                {infoColumns.email.title}
              </span>
              <a href={`mailto:${infoColumns.email.address}`}>
                {infoColumns.email.address}
              </a>
              {infoColumns.email.note ? <p>{infoColumns.email.note}</p> : null}
            </div>
            <div className="col xs-mb-30px text-center text-sm-start">
              <span className="alt-font fs-18 fw-700 d-block w-90 text-dark-gray border-bottom border-2 border-color-dark-gray pb-15px mb-15px xs-w-100">
                <i className="feather icon-feather-phone d-inline-block icon-small me-10px" />
                {infoColumns.phone.title}
              </span>
              <a href={`tel:${infoColumns.phone.dialNumber || infoColumns.phone.number}`}>
                {infoColumns.phone.number}
              </a>
              {infoColumns.phone.note ? <p>{infoColumns.phone.note}</p> : null}
            </div>
          </div>
          <div
            className="row justify-content-center g-0"
            data-anime='{ "el": "childs", "translateX": [30, 0], "opacity": [0,1], "duration": 600, "delay":0, "staggervalue": 150, "easing": "easeOutQuad" }'
          >
            <div className="col-auto text-center last-paragraph-no-margin icon-with-text-style-08 pt-20px pb-20px ps-8 pe-8 md-ps-30px md-pe-30px bg-light-gray border-radius-100px xs-border-radius-30px">
              <div className="feature-box feature-box-left-icon-middle overflow-hidden">
                <div className="feature-box-icon me-10px">
                  <i className="bi bi-chat-text fs-24 icon-very-medium text-white" />
                </div>
                <div className="feature-box-content last-paragraph-no-margin text-white text-uppercase fs-15 fw-600 ls-05px xs-lh-24">
                  {banner2.text}{" "}
                  {banner2.linkLabel ? (
                    <a
                      href={banner2.linkHref}
                      className="text-white text-decoration-line-bottom-medium"
                    >
                      {banner2.linkLabel}
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* end section */}

      {/* start section */}
      <section id="contact-form">
        <div
          className="container overlap-section overlap-section-three-fourth"
          data-anime='{"el": "childs", "translateY": [50, 0], "opacity": [0,1], "duration": 800, "delay": 500, "staggervalue": 150, "easing": "easeOutQuad" }'
        >
          <div className="row row-cols-md-1 justify-content-center">
            <div className="col-xl-10">
              <div className="bg-white p-8 border-radius-6px box-shadow-double-large">
                <div className="row">
                  <div className="col-9">
                    <h3 className="alt-font text-dark-gray fw-700 ls-minus-2px mb-50px xs-mb-35px">
                      {form.heading}
                    </h3>
                  </div>
                  <div
                    className="col-3 text-end"
                    data-anime='{ "translateY": [30, 0], "translateX": [-30, 0], "opacity": [0,1], "duration": 600, "delay": 300, "staggervalue": 300, "easing": "easeOutQuad" }'
                  >
                    <i className="bi bi-send icon-large text-dark-gray animation-zoom" />
                  </div>
                </div>
                {/* start contact form */}
                <form onSubmit={onSubmit} className="row contact-form-style-02">
                  <div className="col-md-6 mb-30px">
                    <input
                      className="input-name form-control required"
                      type="text"
                      name="full_name"
                      placeholder={form.fields.fullName}
                      value={formData.full_name}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="col-md-6 mb-30px">
                    <input
                      className="form-control required"
                      type="email"
                      name="email_address"
                      placeholder={form.fields.email}
                      value={formData.email_address}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="col-md-6 mb-30px">
                    <input
                      className="form-control"
                      type="text"
                      name="whatsapp_phone"
                      placeholder={form.fields.phone}
                      value={formData.whatsapp_phone}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="col-md-6 mb-30px">
                    <select
                      className="form-control"
                      name="country"
                      value={formData.country}
                      onChange={handleInputChange}
                    >
                      <option value="">{form.countryPlaceholder}</option>
                      {form.countries.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="col-md-6 mb-30px">
                    <select
                      className="form-control"
                      name="service_required"
                      value={formData.service_required}
                      onChange={handleInputChange}
                    >
                      <option value="">{form.servicePlaceholder}</option>
                      {form.services.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="col-md-6 mb-30px">
                    <select
                      className="form-control"
                      name="jurisdiction"
                      value={formData.jurisdiction}
                      onChange={handleInputChange}
                    >
                      <option value="">{form.jurisdictionPlaceholder}</option>
                      {form.jurisdictions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="col-md-12 mb-30px">
                    <select
                      className="form-control"
                      name="heard_about_us"
                      value={formData.heard_about_us}
                      onChange={handleInputChange}
                    >
                      <option value="">{form.sourcePlaceholder}</option>
                      {form.sources.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="col-md-12 mb-30px">
                    <textarea
                      className="form-control required"
                      cols={40}
                      rows={4}
                      name="message"
                      placeholder={form.fields.message}
                      value={formData.message}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="col-xl-7 col-md-7 last-paragraph-no-margin">
                    <p className="text-center text-md-start fs-15 lh-26">
                      {form.privacyNote}
                    </p>
                  </div>
                  <div className="col-xl-5 col-md-5 text-center text-md-end sm-mt-20px">
                    <button
                      className="btn btn-medium btn-rounded btn-box-shadow btn-submit"
                      style={{
                        backgroundColor: "#ff7a00",
                        color: "#ffffff",
                        minWidth: "150px",
                        position: "relative",
                      }}
                      type="submit"
                      disabled={loading}
                    >
                      {loading ? (
                        <span
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "8px",
                          }}
                        >
                          <span
                            style={{
                              display: "inline-block",
                              width: "14px",
                              height: "14px",
                              border: "2px solid #ffffff",
                              borderTop: "2px solid transparent",
                              borderRadius: "50%",
                              animation: "spin 0.8s linear infinite",
                            }}
                          />
                          {form.sendingLabel}
                        </span>
                      ) : (
                        form.submitLabel
                      )}
                    </button>
                    <style>{`
                      @keyframes spin {
                        to { transform: rotate(360deg); }
                      }
                    `}</style>
                  </div>
                  {result && (
                    <div className="col-12">
                      <div
                        style={{
                          marginTop: "20px",
                          padding: "20px",
                          borderRadius: "8px",
                          fontSize: "16px",
                          fontWeight: "500",
                          animation: "slideIn 0.3s ease-out",
                          backgroundColor: succeeded
                            ? "#d4edda"
                            : "#f8d7da",
                          color: succeeded
                            ? "#155724"
                            : "#721c24",
                          border: `2px solid ${succeeded ? "#c3e6cb" : "#f5c6cb"}`,
                          textAlign: "center",
                        }}
                      >
                        {succeeded ? (
                          <div>
                            <div
                              style={{ fontSize: "28px", marginBottom: "10px" }}
                            >
                              ✓
                            </div>
                            <div
                              style={{
                                fontSize: "18px",
                                fontWeight: "600",
                                marginBottom: "5px",
                              }}
                            >
                              {form.successTitle}
                            </div>
                            <div>{result}</div>
                          </div>
                        ) : (
                          result
                        )}
                      </div>
                      <style>{`
                        @keyframes slideIn {
                          from {
                            opacity: 0;
                            transform: translateY(-10px);
                          }
                          to {
                            opacity: 1;
                            transform: translateY(0);
                          }
                        }
                      `}</style>
                    </div>
                  )}
                </form>
                {/* end contact form */}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

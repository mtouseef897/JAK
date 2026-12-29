// Footer content comes from content/global.json (editable in /admin).
// This file maps it onto the shape the footer components expect and adds
// the styling that is not meant to be edited.
import site from "@/content/global.json";

const footer = site.footer;

const socialIcons = {
  facebook: "fa-brands fa-facebook-f",
  youtube: "fa-brands fa-youtube",
  linkedin: "fa-brands fa-linkedin",
  whatsapp: "fa-brands fa-whatsapp",
  instagram: "fa-brands fa-instagram",
  twitter: "fa-brands fa-x-twitter",
  x: "fa-brands fa-x-twitter",
  tiktok: "fa-brands fa-tiktok",
};

export const footerTopContent = {
  title: footer.consultation.heading,
  description: footer.consultation.text,
  actions: [
    {
      ...footer.consultation.primaryButton,
      iconClassName: "feather icon-feather-mail",
      className:
        "btn btn-extra-large btn-yellow left-icon btn-box-shadow btn-rounded text-transform-none d-inline-block align-middle me-15px xs-m-10px",
    },
    {
      ...footer.consultation.secondaryButton,
      iconClassName: "feather icon-feather-phone-call",
      className:
        "btn btn-extra-large btn-base-color left-icon btn-box-shadow btn-rounded d-inline-block align-middle xs-m-10px",
    },
  ].filter((action) => action.label),
};

export const footerBrand = {
  href: "/",
  logoSrc: footer.logo,
  description: footer.tagline,
  socialLinks: footer.socialLinks
    .filter((link) => link.href)
    .map((link) => ({
      name: link.network,
      href: link.href,
      iconClassName:
        socialIcons[String(link.network).toLowerCase()] || "fa-solid fa-link",
    })),
};

export const footerLinkGroups = footer.linkGroups;

export const footerContact = {
  title: footer.contact.title,
  items: footer.contact.items.map((item, index, all) => ({
    ...item,
    linkClassName:
      index === all.length - 1
        ? "text-white lh-16 d-block"
        : "text-white lh-16 d-block mb-15px",
  })),
};

export const footerNewsletter = {
  show: footer.newsletter.show !== false,
  title: footer.newsletter.title,
  description: footer.newsletter.text,
  formAction: "email-templates/subscribe-newsletter.php",
  emailPlaceholder: footer.newsletter.placeholder,
};

export const footerBottomContent = {
  copyright: {
    year: footer.copyright.year,
    brandHref: "/",
    brandLabel: footer.copyright.brand,
  },
  menuLinks: footer.bottomLinks,
};

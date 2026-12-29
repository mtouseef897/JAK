// Header content comes from content/global.json (editable in /admin).
// This file only maps it onto the shape the header components expect.
import site from "@/content/global.json";

export const headerTopBar = {
  message: site.topBar.message,
  phone: {
    href: site.topBar.phone.href,
    iconClassName: "feather icon-feather-message-circle",
    label: site.topBar.phone.label,
  },
  location: {
    href: site.topBar.email.href,
    iconClassName: "feather icon-feather-mail",
    label: site.topBar.email.label,
  },
};

export const headerLogo = {
  src: site.header.logo,
  alt: site.header.logoAlt,
};

export const navigationItems = site.header.navigation.map((item) => ({
  href: item.href,
  label: item.label,
  children:
    item.children && item.children.length
      ? item.children.map((child) => ({
          href: child.href,
          label: child.label,
          iconSrc: child.icon,
        }))
      : undefined,
}));

export const headerCta = site.header.ctaButton;

import "./admin.css";

export const metadata = {
  title: "JAK Admin",
  robots: { index: false, follow: false },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function AdminLayout({ children }) {
  return (
    <html lang="en">
      <body className="adm">{children}</body>
    </html>
  );
}

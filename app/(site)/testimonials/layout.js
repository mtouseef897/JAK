import content from "@/content/pages/testimonials.json";
import { pageMetadata } from "@/lib/content";

export const metadata = pageMetadata(content.seo);

export default function Layout({ children }) {
  return children;
}

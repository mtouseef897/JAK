import { notFound } from "next/navigation";

import ServiceDetail from "@/modules/components/services/ServiceDetail";
import { listServiceSlugs, pageMetadata, readService } from "@/lib/content";

// One page per file in content/services/. Adding a file there (from /admin)
// adds a page at /services/<file-name> on the next deploy.
export const dynamicParams = false;

export function generateStaticParams() {
  return listServiceSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }) {
  const service = readService(params.slug);
  return service ? pageMetadata(service.seo) : {};
}

export default function ServicePage({ params }) {
  const service = readService(params.slug);
  if (!service) notFound();
  return <ServiceDetail service={service} />;
}

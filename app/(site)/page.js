import HomePageContent from "@/modules/components/home/HomePageContent";
import content from "@/content/pages/home.json";
import { pageMetadata } from "@/lib/content";

export const metadata = pageMetadata(content.seo);

export default function Home() {
  return <HomePageContent />;
}

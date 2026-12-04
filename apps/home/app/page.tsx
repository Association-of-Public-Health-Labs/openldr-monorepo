import { getDashboards } from "@repo/design_system/dashboards";
import { HomeContent } from "../components/home-content";

/** Link to the demo video; set at build time. Until it is set, the button shows "em breve". */
const DEMO_VIDEO_URL = process.env.NEXT_PUBLIC_DEMO_VIDEO_URL;

export default function HomePage() {
  return <HomeContent dashboards={getDashboards()} demoVideoUrl={DEMO_VIDEO_URL} />;
}

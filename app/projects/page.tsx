import { email } from "../contact";
import { Header } from "../header";
import { MotionSurface } from "../motion";
import { ProjectShowcase } from "../project-showcase";
import { ScrollMotion } from "../scroll-motion";
import { StudioFooter } from "../studio-footer";

const title = "Client projects — ShipDev Studio";
const description = "Explore ShipDev Studio’s storefronts, marketplaces and education websites, from Albumo to RoboRoot.";
export const metadata = { title, description, openGraph: { title, description } };

export default function Projects() {
  return <>
    <div id="top" tabIndex={-1} />
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Header home="/" />
    <MotionSurface>
      <ScrollMotion><ProjectShowcase archive /></ScrollMotion>
    </MotionSurface>
    <StudioFooter home="/" brief={email + "?subject=Project%20brief"} call={email + "?subject=Discovery%20call"} />
  </>;
}

import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/hero";
import { SocialProof } from "@/components/social-proof";
import { AboutUs } from "@/components/about-us";
import { LeadGeneration } from "@/components/lead-generation";
import { AutomationFeature } from "@/components/automation-feature";
import { TaskFeature } from "@/components/task-feature";
import { Integrations } from "@/components/integrations";
// import { DeveloperFeatures } from "@/components/developer-features";
import { Testimonials } from "@/components/testimonials";
import { Security } from "@/components/security";
import { Changelog } from "@/components/changelog";
import { Cta } from "@/components/cta";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <div className="absolute h-full w-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] bg-size-[16px_16px] mask-[radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      <Hero />
      <SocialProof />
      <AboutUs />
      <LeadGeneration />
      <AutomationFeature />
      <TaskFeature />
      <Integrations />
      {/* <DeveloperFeatures /> */}
      <Testimonials />
      <Security />
      <Changelog />
      <Cta />
    </>
  );
}

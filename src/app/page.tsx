import { Hero } from "@/components/home/Hero";
import { Chapters } from "@/components/home/Chapters";
import { Currently } from "@/components/home/Currently";
import { InterestsStrip } from "@/components/home/InterestsStrip";
import { FeaturedMissions } from "@/components/home/FeaturedMissions";
import { LatestPosts } from "@/components/home/LatestPosts";
import { CTABand } from "@/components/ui/CTABand";

export default function HomePage() {
  return (
    <div id="content">
      <Hero />
      <Chapters />
      <InterestsStrip />
      <Currently />
      <FeaturedMissions />
      <LatestPosts />
      <CTABand
        title="Every great team needs one more shinobi."
        lead="Hiring for a frontend or fullstack role? Building something that needs to feel alive? The summoning scroll is one click away."
      />
    </div>
  );
}

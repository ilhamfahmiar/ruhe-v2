"use client";

import { useState } from "react";
import RuhePreloader from "./RuhePreloader";
import SectionCatCompanion from "./SectionCatCompanion";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import ConsultationModal from "./ConsultationModal";
import VideoPlayerModal from "./VideoPlayerModal";
import CinematicHero from "@/sections/CinematicHero";
import PhilosophySection from "@/sections/PhilosophySection";
import CinematicFilmSection from "@/sections/CinematicFilmSection";
import ExperienceShowcase from "@/sections/ExperienceShowcase";
import ServiceShowcase from "@/sections/ServiceShowcase";
import StandardSection from "@/sections/StandardSection";
import CustomerStoriesSection from "@/sections/CustomerStoriesSection";
import OurStorySection from "@/sections/OurStorySection";
import FinalConversionSection from "@/sections/FinalConversionSection";
import { HOMEPAGE_CONTENT } from "@/lib/homepage-data";

export default function RuheExperience() {
  const [consultOpen, setConsultOpen] = useState(false);
  const [consultPkg, setConsultPkg] = useState<"reguler" | "exclusive">("exclusive");
  const [filmOpen, setFilmOpen] = useState(false);

  const openConsult = (pkg: "reguler" | "exclusive" = "exclusive") => {
    setConsultPkg(pkg);
    setConsultOpen(true);
  };

  return (
    <div className="min-h-screen bg-ruhe-midnight text-ruhe-ivory">
      <RuhePreloader />
      <SectionCatCompanion />
      <SiteHeader onOpenConsultation={() => openConsult()} />
      <main>
        <CinematicHero content={HOMEPAGE_CONTENT.hero} />
        <PhilosophySection content={HOMEPAGE_CONTENT.philosophy} />
        <CinematicFilmSection
          content={HOMEPAGE_CONTENT.film}
          onWatchFilm={() => setFilmOpen(true)}
        />
        <ExperienceShowcase experiences={HOMEPAGE_CONTENT.experiences} />
        <ServiceShowcase
          headline={HOMEPAGE_CONTENT.servicesHeadline}
          packages={HOMEPAGE_CONTENT.packages}
          onSelectPackage={openConsult}
        />
        <StandardSection
          headline={HOMEPAGE_CONTENT.standardHeadline}
          standards={HOMEPAGE_CONTENT.standards}
        />
        <CustomerStoriesSection stories={HOMEPAGE_CONTENT.stories} />
        <OurStorySection content={HOMEPAGE_CONTENT.ourStory} />
        <FinalConversionSection
          content={HOMEPAGE_CONTENT.finalConversion}
          onOpenConsultation={() => openConsult()}
        />
      </main>
      <SiteFooter site={HOMEPAGE_CONTENT.site} />
      <ConsultationModal
        isOpen={consultOpen}
        initialJourney={consultPkg}
        onClose={() => setConsultOpen(false)}
      />
      <VideoPlayerModal
        isOpen={filmOpen}
        onClose={() => setFilmOpen(false)}
        scenes={HOMEPAGE_CONTENT.film.scenes}
      />
    </div>
  );
}

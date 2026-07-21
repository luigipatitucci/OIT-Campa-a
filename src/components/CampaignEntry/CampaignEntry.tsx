"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";

import SurveyRouter from "../SurveyRouter/SurveyRouter";

import Hero from "../Hero";
import BenefitsCarousel from "../BenefitsCarousel";
import MythsSection from "../MythsSection";
import RegistrationGuide from "../RegistrationGuide";
import CalculatorSection from "../CalculatorSection";
import FinalCTA from "../FinalCTA";
import Footer from "../Footer";
import StickyCTA from "../StickyCTA";

import { resolveSurveyAssignment } from "../../lib/surveyRouting";

export default function CampaignEntry() {
  const searchParams = useSearchParams();

  const assignment = useMemo(() => {
    return resolveSurveyAssignment(
      new URLSearchParams(searchParams.toString())
    );
  }, [searchParams]);

  if (assignment) {
    return <SurveyRouter assignment={assignment} />;
  }

  return (
    <>
      <main>
        <Hero />
        <BenefitsCarousel />
        <RegistrationGuide />
        <CalculatorSection />
        <MythsSection />
        <FinalCTA />
      </main>

      <Footer />
      <StickyCTA />
    </>
  );
}
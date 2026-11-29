"use client";

import AboutStudio from "./AboutStudio";
import ContactStudio from "./ContactStudio";
import ExpertisePatchboard from "./ExpertisePatchboard";
import SelectedWorkUnique from "./SelectedWorkUnique";

export default function PortfolioSections() {
  return (
    <>
      {/* 01 // SELECTED WORK (UNIQUE INTERACTIVE EXHIBITION FOLIO) */}
      <SelectedWorkUnique />

      {/* 02 // TECHNICAL EXPERTISE (UNIQUE INTERACTIVE SIGNAL PATCHBOARD) */}
      <ExpertisePatchboard />

      {/* 03 // ABOUT (UNIQUE INTERACTIVE STUDIO DOSSIER & WORKSTATION DESK) */}
      <AboutStudio />

      {/* 04 // CONTACT (UNIQUE INTERACTIVE BRIEF BUILDER & DISPATCH PASS) */}
      <ContactStudio />
    </>
  );
}

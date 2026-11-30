import dynamic from "next/dynamic";

const SelectedWorkUnique = dynamic(() => import("./SelectedWorkUnique"));
const ExpertisePatchboard = dynamic(() => import("./ExpertisePatchboard"));
const AboutStudio = dynamic(() => import("./AboutStudio"));
const ContactStudio = dynamic(() => import("./ContactStudio"));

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


import React from "react";
import ServicesHero from "../component/services/ServicesHero";
import ServicesBenefits from "../component/services/ServicesBenefits";
import ServicesSection from "../component/services/ServicesSection";

import BeforeAfter from "../component/services/BeforeAfter";
import RenovationProcess from "../component/services/RenovationProcess";
import ProjectsGallery from "../component/services/ProjectsGallery";
import ServicesDetails from "../component/services/ServicesDetails";

function ServicesPage() {
  return (
    <main className="bg-[#faf6f0] text-[#29251f]">
      <ServicesHero />
      <ServicesBenefits />
      <ServicesSection />
    
      <BeforeAfter/>
      <RenovationProcess/>
      <ProjectsGallery/>
      <ServicesDetails/>
    </main>
  );
}

export default ServicesPage;

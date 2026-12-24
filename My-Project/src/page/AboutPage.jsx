
import React from "react";

import AboutHero from "../component/about/AboutHero.jsx";
import AboutCard1 from "../component/about/AboutCard1.jsx";
import AboutProjects from "../component/about/AboutProjects.jsx";
import AboutBrand from "../component/about/AboutBrand.jsx";
import OurMission from "../component/about/OurMission.jsx";
import EnvironmentalProtection from "../component/about/EnvironmentalProtection.jsx";
import BlogPage from "../component/about/BlogPage.jsx";
import SustainableLiving from "../component/about/SunstainableLiving.jsx";

function AboutPage() {
  return (
    <div>
      <AboutHero />

      <AboutCard1 />

      <AboutProjects />

      <AboutBrand />

      <OurMission />

      <EnvironmentalProtection />

      <BlogPage />

      <SustainableLiving />
    </div>
  );
}

export default AboutPage;

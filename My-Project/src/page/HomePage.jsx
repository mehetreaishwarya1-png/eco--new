import React from 'react';
import HeroSection from '../component/home/HeroSection';
import AboutSection from '../component/home/AboutSection';
import CardSection from '../component/home/CardSection';
import FeaturedProperties from '../component/home/FeaturedProperties';

import HomeCTA from '../component/home/HomeCAT';
import Testimonialssection from '../component/home/Testimonialssection';


function HomePage() {
  return (
    <div>
      <HeroSection />
      <AboutSection />
      <CardSection />
      <FeaturedProperties/>
      
      <HomeCTA/>
      <Testimonialssection/>

      
    </div>
  );
}

export default HomePage;
import React from 'react';
import { Hero } from '../components/Hero';
import { ServicesMatrix } from '../components/ServicesMatrix';
import { ServicesCommandCenter } from '../components/ServicesCommandCenter';
import { FeaturedProjects } from '../components/FeaturedProjects';
import { Masterpieces } from '../components/Masterpieces';
import { TeamSection } from '../components/TeamSection';
import { ProcessTimeline } from '../components/ProcessTimeline';
import { Testimonials } from '../components/Testimonials';
import { CTASection } from '../components/CTASection';

export const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <ServicesMatrix />
      <ServicesCommandCenter />
      <FeaturedProjects />
      <Masterpieces />
      <TeamSection />
      <ProcessTimeline />
      <Testimonials />
      <CTASection />
    </>
  );
};

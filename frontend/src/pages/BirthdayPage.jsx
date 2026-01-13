import React, { useState } from 'react';
import HeroSection from '@/components/birthday/HeroSection';
import AboutUsSection from '@/components/birthday/AboutUsSection';
import BalloonGame from '@/components/birthday/BalloonGame';
import MemoriesSection from '@/components/birthday/MemoriesSection';
import LoveLetterSection from '@/components/birthday/LoveLetterSection';
import FinalWishes from '@/components/birthday/FinalWishes';

const BirthdayPage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection />
      
      {/* About Us Section */}
      <AboutUsSection />
      
      {/* Balloon Pop Game */}
      <BalloonGame />
      
      {/* Memories Section */}
      <MemoriesSection />
      
      {/* Love Letter */}
      <LoveLetterSection />
      
      {/* Final Wishes */}
      <FinalWishes />
    </div>
  );
};

export default BirthdayPage;

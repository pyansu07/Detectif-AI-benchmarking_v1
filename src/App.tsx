import React from 'react';

// Layout
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { CtaBanner } from './components/layout/CtaBanner';

// Sections
import { HeroSection } from './components/sections/HeroSection';
import { FailureSection } from './components/sections/FailureSection';
import { ResultsSection } from './components/sections/ResultsSection';
import { DatasetSection } from './components/sections/DatasetSection';

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-800 selection:bg-[#3f4f3e] selection:text-white">
      
      <Navbar />

      <main className="max-w-5xl mx-auto px-6 py-12">
        <HeroSection />
        <FailureSection />
        <ResultsSection />
        <DatasetSection />
        <CtaBanner />
      </main>
      
      <Footer />
      
    </div>
  );
}
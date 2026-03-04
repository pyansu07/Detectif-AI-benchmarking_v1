import React from 'react';
import { sections } from '../../data/benchmarkData';

// Importing your logo directly from the assets folder
import brandLogo from '../../assets/svg-3.png'; 

export const Navbar = () => {
  return (
    <nav className="border-b border-gray-200 px-6 py-4 flex justify-between items-center max-w-7xl mx-auto sticky top-0 bg-white/90 backdrop-blur-md z-50">
      
      {/* Logo & Brand Name */}
      <div className="flex items-center space-x-3 font-bold text-xl tracking-tight text-[#21519f]">
        <img src={brandLogo} alt="Detectif AI Logo" className="h-8 w-auto" />
      </div>

      {/* Navigation Links */}
      <div className="hidden md:flex space-x-8 text-sm font-medium text-gray-600">
        {sections.map((section) => (
          <a key={section.id} href={`#${section.id}`} className="hover:text-gray-900 transition font-medium">
            {section.label}
          </a>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="space-x-4">
        {/* <a 
          href="/deepfake_detection_benchmark_report.pdf" 
          download="Detectif_AI_Benchmark_2026.pdf" 
          className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50 transition inline-block"
        >
          Report (PDF)
        </a> */}
        <button className="px-4 py-2 bg-[#186899] text-white rounded-lg text-sm font-bold hover:bg-opacity-90 transition">
          Contact Us
        </button>
      </div>
    </nav>
  );
};
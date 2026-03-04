import React from 'react';

// Importing your logo directly from the assets folder
import brandLogo from '../../assets/svg-3.png'; 

export const Footer = () => {
  return (
    <footer className="border-t border-gray-200 py-12">
      <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
        
        {/* Logo & Brand Name */}
      <div className="flex items-center space-x-3 font-bold text-xl tracking-tight text-[#21519f]">
        <img src={brandLogo} alt="Detectif AI Logo" className="h-8 w-auto" />
      </div>

        {/* Copyright */}
        <p>© 2026 Detectif AI. All rights reserved.</p>
      </div>
    </footer>
  );
};
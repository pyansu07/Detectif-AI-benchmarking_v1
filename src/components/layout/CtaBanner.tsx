import React from 'react';
import { Server } from 'lucide-react';

export const CtaBanner = () => {
  return (
    <section className="bg-[#21519f] rounded-2xl p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between mb-20 shadow-lg relative overflow-hidden">
      <div className="absolute top-0 right-0 opacity-10 pointer-events-none">
         <Server className="w-64 h-64 -mt-10 -mr-10" />
      </div>
      <div className="relative z-10 mb-6 md:mb-0">
        <h2 className="text-3xl font-bold mb-2">Ready to deploy the Adaptive Detection Engine?</h2>
        <p className="text-blue-100">Run the exact comparison on your own data environment.</p>
      </div>
      <button className="relative z-10 bg-white text-[#21519f] px-6 py-3 rounded-lg font-bold hover:bg-gray-50 transition shadow-md whitespace-nowrap">
        Try on your Data!
      </button>
    </section>
  );
};
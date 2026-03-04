import React from 'react';
import { Lightbulb } from 'lucide-react';
import { keyFindings } from '../../data/benchmarkData';

export const KeyInsightsSection = () => {
  return (
    <section id="findings" className="mb-20 pt-10 border-t border-gray-100">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">Key Findings & Analysis</h2>
      
      

      <div className="grid md:grid-cols-2 gap-8 mb-12 mt-8">
        {keyFindings.map((finding, index) => (
          <div key={index} className="bg-white border border-gray-200 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
            <h3 className="font-bold text-lg text-[#3f4f3e] mb-3 flex items-start">
               <Lightbulb className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0 text-yellow-500"/> 
               <span>{finding.title}</span>
            </h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              {finding.content}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
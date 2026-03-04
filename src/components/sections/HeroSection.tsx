import React from 'react';

export const HeroSection = () => {
  return (
    <div className="mb-12 pt-8" id="summary">
      {/* Updated badge to Deep Navy */}
      <div className="inline-block px-3 py-1 bg-[#f0f4f9] text-[#186899] text-xs font-bold rounded-sm mb-6 border border-[#186899]/20 tracking-widest uppercase">
        MULTILINGUAL DEEPFAKE BENCHMARK // MARCH 2026
      </div>
      
      <h1 className="text-4xl md:text-5xl font-bold mb-8 text-gray-900 leading-tight">
        Detectif AI maintains detection capability where most models fail.
      </h1>
      <p className="text-gray-600 text-lg mb-10 max-w-3xl leading-relaxed">
        Detectif AI achieved the highest overall composite ranking across multilingual datasets, demonstrating consistent detection capability across languages and commercial synthesis platforms where standard academic models collapse.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
        {/* Card 1: Deep Navy Brand Color */}
        <div className="p-5 bg-[#f0f4f9] rounded-xl border border-[#186899]/20 shadow-sm">
          <p className="text-sm text-[#186899] font-bold mb-1">Best Composite Ranking</p>
          <p className="text-2xl font-bold text-gray-900 mb-2">Detectif AI (DADE)</p>
          <p className="text-xs text-gray-600">Ranked #1 overall across multi-lingual distributions.</p>
        </div>
        
        {/* Card 2: Signal Teal Brand Color + font-mono for technical numbers */}
        <div className="p-5 bg-[#e6f7f8] rounded-xl border border-[#04b0c1]/20 shadow-sm">
          <p className="text-sm text-[#04b0c1] font-bold mb-1">English Holdout EER</p>
          <p className="text-2xl font-bold text-gray-900 mb-2 font-mono">22.00%</p>
          <p className="text-xs text-gray-600">Maintained strong reliability on unseen commercial TTS.</p>
        </div>
        
        {/* Card 3: Kept soft red to indicate failure/warning + font-mono */}
        <div className="p-5 bg-red-50 rounded-xl border border-red-100 shadow-sm">
          <p className="text-sm text-red-700 font-bold mb-1">Baseline Collapse</p>
          <p className="text-2xl font-bold text-gray-900 mb-2 font-mono">48.50% EER</p>
          <p className="text-xs text-gray-600">WavLM and Wav2Vec2 degrade to near-random performance.</p>
        </div>
      </div>
    </div>
  );
};
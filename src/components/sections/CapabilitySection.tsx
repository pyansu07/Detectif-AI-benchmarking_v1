import React from 'react';
import { DataTable } from '../ui/DataTable';
import { capabilityMatrix } from '../../data/benchmarkData';

export const CapabilitySection = () => {
  return (
    <section className="mb-20 pt-10 border-t border-gray-100">
      <h2 className="text-3xl font-bold text-gray-900 mb-6">10. Summary Capability Matrix</h2>
      <DataTable 
        headers={["Capability Dimension", "Siamese", "RawNet2", "wav2vec2", "WavLM", "Ensemble_v1"]} 
        data={capabilityMatrix} 
        columns={["feature", "siamese", "rawnet2", "wav2vec2", "wavlm", "ensemble"]} 
        highlightCol={5}
      />
    </section>
  );
};
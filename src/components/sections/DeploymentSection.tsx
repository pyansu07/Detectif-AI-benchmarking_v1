import React from 'react';
import { DataTable } from '../ui/DataTable';
import { hardwareRequirements, inferenceComplexity, operationalFootprint } from '../../data/benchmarkData';

export const DeploymentSection = () => {
  return (
    <section id="deployment" className="mb-20 pt-10 border-t border-gray-100">
      <h2 className="text-3xl font-bold text-gray-900 mb-4">Deployment & Operational Feasibility</h2>
      <p className="text-gray-600 mb-10">This section evaluates the practical considerations for deploying each model in production environments.</p>

      <h3 className="text-sm font-bold tracking-widest text-gray-400 uppercase mb-4">8.1 Hardware & Training Requirements</h3>
      <DataTable 
        headers={["Model", "Training GPU Req.", "Typical Memory Usage", "Training Duration", "CPU Feasible"]} 
        data={hardwareRequirements} 
        columns={["model", "gpu", "memory", "duration", "cpu"]} 
      />

      {/* TRAINING CONFIGURATION DETAILS */}
      <div className="mb-10 bg-gray-50 p-5 rounded-lg border border-gray-200 text-sm">
        <h4 className="font-bold text-gray-900 mb-3">Training Hyperparameters & Configuration</h4>
        <div className="grid md:grid-cols-3 gap-4 text-gray-700">
          <ul className="space-y-1">
            <li><span className="font-semibold">Optimizer:</span> Adam</li>
            <li><span className="font-semibold">Learning Rate:</span> Model-specific defaults</li>
            <li><span className="font-semibold">Batch Size:</span> Adjusted per GPU memory</li>
          </ul>
          <ul className="space-y-1">
            <li><span className="font-semibold">Siamese Epochs:</span> 30</li>
            <li><span className="font-semibold">SSL Epochs:</span> 10</li>
            <li><span className="font-semibold">Ensemble Epochs:</span> 30</li>
          </ul>
          <ul className="space-y-1">
            <li><span className="font-semibold">Metric Computation:</span> Standardized EER</li>
            <li><span className="font-semibold">Preprocessing:</span> Automatic polarity correction</li>
          </ul>
        </div>
      </div>

      <h3 className="text-sm font-bold tracking-widest text-gray-400 uppercase mb-4 mt-10">8.2 Inference Complexity</h3>
      <DataTable 
        headers={["Model", "Input Type", "Preprocessing Req.", "Inference Speed", "Batch-Friendly"]} 
        data={inferenceComplexity} 
        columns={["model", "input", "prep", "speed", "batch"]} 
      />

      <h3 className="text-sm font-bold tracking-widest text-gray-400 uppercase mb-4 mt-10">8.3 Model Size & Operational Footprint</h3>
      <DataTable 
        headers={["Model", "Relative Size", "External Dependencies", "Container Req.", "Integration Complexity"]} 
        data={operationalFootprint} 
        columns={["model", "size", "deps", "container", "integration"]} 
      />
    </section>
  );
};
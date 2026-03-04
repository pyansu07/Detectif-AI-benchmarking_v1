import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { DataTable } from '../ui/DataTable';
import { crossSourceChartData, crossSourceEnglish, crossSourceHindi } from '../../data/benchmarkData';

export const CrossSourceSection = () => {
  return (
    <section className="mb-20 pt-10 border-t border-gray-100">
      <h2 className="text-3xl font-bold text-gray-900 mb-4">Cross-Source Real-World Validation</h2>
      <p className="text-gray-600 mb-8">
        Evaluation was conducted separately for English and Hindi datasets using the trained ensemble model on unseen 5-second audio samples.
      </p>
      
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        <div>
          <h3 className="text-sm font-bold tracking-widest text-gray-400 uppercase mb-4">English Results Table</h3>
          <DataTable 
            headers={["Source", "Accuracy"]} 
            data={crossSourceEnglish} 
            columns={["source", "accuracy"]} 
          />
        </div>
        <div>
          <h3 className="text-sm font-bold tracking-widest text-gray-400 uppercase mb-4">Hindi Results Table</h3>
          <DataTable 
            headers={["Source", "Accuracy"]} 
            data={crossSourceHindi} 
            columns={["source", "accuracy"]} 
          />
        </div>
      </div>

      {/* VISUAL: CROSS-SOURCE GENERALIZATION CHART */}
      <div className="mt-6 mb-8 bg-white border border-gray-200 p-6 rounded-xl shadow-sm">
        <h3 className="text-sm font-bold tracking-widest text-gray-400 uppercase mb-6 text-center">English vs Hindi Generalization (Ensemble_v1)</h3>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={crossSourceChartData} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
              <XAxis dataKey="source" axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} domain={[0, 100]} />
              <Tooltip cursor={{fill: '#f9fafb'}} contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }} />
              <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: '12px' }}/>
              <Bar dataKey="English" fill="#3f4f3e" name="English Accuracy (%)" radius={[2, 2, 0, 0]} barSize={30} />
              <Bar dataKey="Hindi" fill="#84a98c" name="Hindi Accuracy (%)" radius={[2, 2, 0, 0]} barSize={30} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* OBSERVED GENERALIZATION TRENDS */}
      <div className="mt-8 bg-gray-50 p-6 rounded-xl border border-gray-200">
        <h4 className="font-bold text-gray-900 mb-3 text-lg">7.3 Observed Generalization Trends</h4>
        <ul className="list-disc pl-5 space-y-2 text-sm text-gray-700">
          <li><strong>Strong Generalization:</strong> The model maintains consistent spoof detection behavior across heterogeneous commercial TTS platforms.</li>
          <li><strong>Language Variation:</strong> Hindi performance (90%) slightly outpaced English (86.67%) on this specific sample set.</li>
          <li><strong>Challenging Sources:</strong> DupDub proved to be the most challenging English source (60% accuracy).</li>
          <li><strong>Calibration Opportunity:</strong> The Hindi REAL accuracy (60%) indicates conservative classification (biased toward flagging as spoof), highlighting a clear opportunity for threshold calibration in production.</li>
        </ul>
      </div>
    </section>
  );
};
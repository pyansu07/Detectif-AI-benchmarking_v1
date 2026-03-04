import React from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';

export const RiskSection = () => {
  return (
    <section id="security" className="mb-20 pt-10 border-t border-gray-100">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">Risk Assessment & Operational Reliability</h2>
      
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="bg-[#fdf8f6] p-6 rounded-xl border border-orange-100">
          <AlertTriangle className="text-orange-500 w-6 h-6 mb-3" />
          <h4 className="font-bold text-gray-900 mb-2">9.1 False Negative Risk (Security)</h4>
          <p className="text-gray-600 text-sm mb-3">False negatives represent spoofed audio that is incorrectly classified as bonafide.</p>
          
          <div className="bg-white rounded border border-orange-100 p-3 mb-3 text-xs">
            <div className="grid grid-cols-2 gap-2 font-mono text-gray-700">
              <span className="font-bold border-b pb-1">Model</span><span className="font-bold border-b pb-1 text-right">FN Count</span>
              <span>WavLM:</span><span className="text-right">3,979</span>
              <span>wav2vec2:</span><span className="text-right">6,120</span>
              <span className="font-semibold text-[#3f4f3e]">Ensemble_v1:</span><span className="text-right font-semibold text-[#3f4f3e]">6,457</span>
              <span>RawNet2:</span><span className="text-right">7,475</span>
              <span>Siamese:</span><span className="text-right">9,071</span>
            </div>
          </div>
          
          <ul className="list-disc pl-5 text-sm text-gray-600">
            <li>Higher false negatives increase exposure to spoof-based attacks.</li>
            <li>SSL-based models (wav2vec2, WavLM) demonstrate lower missed spoof detections compared to raw waveform and metric learning baselines.</li>
          </ul>
        </div>
        
        <div className="bg-[#f0f7f4] p-6 rounded-xl border border-green-100">
          <CheckCircle2 className="text-green-600 w-6 h-6 mb-3" />
          <h4 className="font-bold text-gray-900 mb-2">9.2 False Positive Risk (User Friction)</h4>
          <p className="text-gray-600 text-sm mb-3">False positives represent legitimate audio incorrectly flagged as spoofed.</p>

          <div className="bg-white rounded border border-green-100 p-3 mb-3 text-xs">
            <div className="grid grid-cols-2 gap-2 font-mono text-gray-700">
              <span className="font-bold border-b pb-1">Model</span><span className="font-bold border-b pb-1 text-right">FP Count</span>
              <span>WavLM:</span><span className="text-right">458</span>
              <span>wav2vec2:</span><span className="text-right">704</span>
              <span className="font-semibold text-[#3f4f3e]">Ensemble_v1:</span><span className="text-right font-semibold text-[#3f4f3e]">743</span>
              <span>RawNet2:</span><span className="text-right">861</span>
              <span>Siamese:</span><span className="text-right">1,044</span>
            </div>
          </div>

          <ul className="list-disc pl-5 text-sm text-gray-600">
            <li>Higher false positives can lead to customer friction, support overhead, and trust degradation in verification systems.</li>
          </ul>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
         <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
          <h4 className="font-bold text-gray-900 mb-2">9.3 Threshold Sensitivity</h4>
          <p className="text-gray-600 text-sm mb-3">Production deployments often operate at stricter thresholds depending on risk tolerance.</p>
          <ul className="list-disc pl-5 text-sm text-gray-600">
            <li><strong>Lower threshold:</strong> Fewer false negatives, more false positives.</li>
            <li><strong>Higher threshold:</strong> Fewer false positives, more false negatives.</li>
          </ul>
        </div>

        <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
          <h4 className="font-bold text-gray-900 mb-2">9.4 Domain Shift & Generalization</h4>
          <p className="text-gray-600 text-sm mb-3">Models heavily optimized on benchmark datasets may exhibit performance degradation under domain shift.</p>
          <ul className="list-disc pl-5 text-sm text-gray-600">
            <li>Risks include audio compression artifacts, microphone variability, background noise, and novel spoof generation techniques.</li>
          </ul>
        </div>
      </div>
      
      <div className="mt-6 bg-gray-50 p-6 rounded-xl border border-gray-200">
          <h4 className="font-bold text-gray-900 mb-2">9.5 Audio Length & 9.6 Evasion Risks</h4>
          <ul className="list-disc pl-5 text-sm text-gray-600">
            <li>Extremely short audio clips may reduce detection reliability.</li>
            <li>Adaptive spoof generation targeting known detection models and partial spoof insertion within otherwise real audio represent future evasion risks.</li>
          </ul>
      </div>
    </section>
  );
};
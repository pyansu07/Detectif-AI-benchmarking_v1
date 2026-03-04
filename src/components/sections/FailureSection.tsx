import React from 'react';
import { AlertTriangle } from 'lucide-react';

export const FailureSection = () => {
  return (
    <section id="why-models-fail" className="mb-20 pt-10 border-t border-gray-100">
      <div className="bg-[#fdf8f6] border border-orange-100 p-8 rounded-xl shadow-sm">
        <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
          <AlertTriangle className="w-6 h-6 mr-3 text-orange-500" />
          Why Many Detection Models Fail
        </h2>
        <div className="space-y-4 text-gray-700">
          <p>
            Traditional detection models are trained heavily on academic synthesis systems, which differ significantly from modern commercial TTS engines.
          </p>
          <p>
            When evaluated on commercial voice synthesis platforms, many leading models—including WavLM, Wav2Vec2, and Siamese—<strong>degrade to near-random detection performance</strong> (EERs of 43% - 48.5%).
          </p>
          <div className="mt-6 p-4 bg-white rounded-lg border border-orange-200">
            <h4 className="font-bold text-[#3f4f3e] mb-2">The Detectif AI Solution</h4>
            <p className="text-sm">
              Detectif AI was designed specifically to address this domain generalization problem. Powered by our <strong>Detectif Adaptive Detection Engine (DADE)</strong>—an Adaptive Mixture-of-Experts architecture—our system dynamically weighs temporal and spectral pathways to maintain reliable detection across unseen commercial threats.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
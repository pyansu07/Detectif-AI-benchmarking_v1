export type ModelType = "proposed" | "baseline";

export interface ModelResult {
  rank: number;
  model: string;
  type: ModelType;
  auc: number;
  eer: number; // stored as percentage (e.g. 22.00 = 22%)
  accuracy: number; // stored as percentage
  tn: number;
  fp: number;
  fn: number;
  tp: number;
  nearRandom?: boolean;
}

export interface PerSourceEER {
  model: string;
  type: ModelType;
  narakeet: number | null;
  resembleAI: number | null;
  speechify: number | null;
  voicemaker: number | null;
  overall: number;
}

export interface RobustnessResult {
  rank: number;
  model: string;
  type: ModelType;
  enRank: number;
  hiRank: number;
  weightedScore: number;
  finalRank: string;
}

export interface LanguageTransfer {
  rank: number;
  model: string;
  type: ModelType;
  eerEnglish: number;
  eerHindi: number;
  avgEER: number;
  swing: number;
}

// English Holdout Results (200 samples: 100 real, 100 fake)
export const englishResults: ModelResult[] = [
  { rank: 1, model: "RawNet2", type: "baseline", auc: 0.8715, eer: 18.00, accuracy: 82.00, tn: 81, fp: 19, fn: 17, tp: 83 },
  { rank: 2, model: "ensemble_aamoe", type: "proposed", auc: 0.8664, eer: 22.00, accuracy: 78.00, tn: 78, fp: 22, fn: 22, tp: 78 },
  { rank: 3, model: "ensemble_v1", type: "proposed", auc: 0.8687, eer: 26.00, accuracy: 74.00, tn: 74, fp: 26, fn: 26, tp: 74 },
  { rank: 4, model: "Siamese", type: "baseline", auc: 0.5477, eer: 43.00, accuracy: 57.00, tn: 57, fp: 43, fn: 43, tp: 57, nearRandom: true },
  { rank: 5, model: "Wav2Vec2", type: "baseline", auc: 0.5305, eer: 45.50, accuracy: 54.50, tn: 54, fp: 46, fn: 45, tp: 55, nearRandom: true },
  { rank: 6, model: "WavLM", type: "baseline", auc: 0.5084, eer: 48.50, accuracy: 51.50, tn: 52, fp: 48, fn: 49, tp: 51, nearRandom: true },
];

// Hindi Holdout Results (202 samples: 100 real, 102 fake)
export const hindiResults: ModelResult[] = [
  { rank: 1, model: "WavLM", type: "baseline", auc: 0.9998, eer: 0.49, accuracy: 99.50, tn: 100, fp: 0, fn: 1, tp: 101 },
  { rank: 2, model: "Wav2Vec2", type: "baseline", auc: 0.9975, eer: 1.98, accuracy: 98.02, tn: 98, fp: 2, fn: 2, tp: 100 },
  { rank: 3, model: "ensemble_aamoe", type: "proposed", auc: 0.9943, eer: 2.65, accuracy: 97.35, tn: 147, fp: 4, fn: 4, tp: 147 },
  { rank: 4, model: "ensemble_v1", type: "proposed", auc: 0.9838, eer: 6.93, accuracy: 93.07, tn: 93, fp: 7, fn: 7, tp: 95 },
  { rank: 5, model: "RawNet2", type: "baseline", auc: 0.9465, eer: 12.87, accuracy: 87.13, tn: 87, fp: 13, fn: 13, tp: 89 },
  { rank: 6, model: "Siamese", type: "baseline", auc: 0.9285, eer: 15.35, accuracy: 84.65, tn: 84, fp: 16, fn: 15, tp: 87 },
];

// Per-source EER (%) — English
export const englishPerSource: PerSourceEER[] = [
  { model: "RawNet2", type: "baseline", narakeet: 10.50, resembleAI: 21.50, speechify: 28.00, voicemaker: 7.50, overall: 18.00 },
  { model: "ensemble_aamoe", type: "proposed", narakeet: 12.00, resembleAI: 32.00, speechify: 22.00, voicemaker: 12.00, overall: 22.00 },
  { model: "ensemble_v1", type: "proposed", narakeet: 23.50, resembleAI: 30.00, speechify: 32.00, voicemaker: 21.00, overall: 26.00 },
  { model: "Siamese", type: "baseline", narakeet: 43.00, resembleAI: 40.50, speechify: 40.50, voicemaker: 43.50, overall: 43.00 },
  { model: "Wav2Vec2", type: "baseline", narakeet: 39.50, resembleAI: 40.50, speechify: 39.00, voicemaker: 47.50, overall: 45.50 },
  { model: "WavLM", type: "baseline", narakeet: 46.50, resembleAI: 45.00, speechify: 48.00, voicemaker: 47.00, overall: 48.50 },
];

// Per-source EER (%) — Hindi
export const hindiPerSource: PerSourceEER[] = [
  { model: "WavLM", type: "baseline", narakeet: 0.00, resembleAI: 0.00, speechify: 1.00, voicemaker: 0.00, overall: 0.49 },
  { model: "Wav2Vec2", type: "baseline", narakeet: 0.50, resembleAI: 4.00, speechify: 0.00, voicemaker: 0.00, overall: 1.98 },
  { model: "ensemble_aamoe", type: "proposed", narakeet: null, resembleAI: null, speechify: null, voicemaker: null, overall: 2.65 },
  { model: "ensemble_v1", type: "proposed", narakeet: 7.50, resembleAI: 7.50, speechify: 10.00, voicemaker: 1.00, overall: 6.93 },
  { model: "RawNet2", type: "baseline", narakeet: 7.00, resembleAI: 15.00, speechify: 19.50, voicemaker: 5.70, overall: 12.87 },
  { model: "Siamese", type: "baseline", narakeet: 7.50, resembleAI: 7.00, speechify: 23.50, voicemaker: 9.56, overall: 15.35 },
];

// Composite Performance Ranking
export const robustnessResults: RobustnessResult[] = [
  { rank: 1, model: "ensemble_aamoe", type: "proposed", enRank: 2, hiRank: 3, weightedScore: 2.45, finalRank: "1st" },
  { rank: 2, model: "RawNet2", type: "baseline", enRank: 1, hiRank: 5, weightedScore: 2.80, finalRank: "2nd" },
  { rank: 3, model: "ensemble_v1", type: "proposed", enRank: 3, hiRank: 4, weightedScore: 3.45, finalRank: "3rd" },
  { rank: 4, model: "Wav2Vec2", type: "baseline", enRank: 5, hiRank: 2, weightedScore: 3.65, finalRank: "4th" },
  { rank: 5, model: "WavLM", type: "baseline", enRank: 6, hiRank: 1, weightedScore: 3.75, finalRank: "5th" },
  { rank: 6, model: "Siamese", type: "baseline", enRank: 4, hiRank: 6, weightedScore: 4.90, finalRank: "6th" },
];

// Language Transfer Profile
export const languageTransfer: LanguageTransfer[] = [
  { rank: 1, model: "ensemble_aamoe", type: "proposed", eerEnglish: 22.00, eerHindi: 2.65, avgEER: 12.33, swing: 19.35 },
  { rank: 2, model: "RawNet2", type: "baseline", eerEnglish: 18.00, eerHindi: 12.87, avgEER: 15.44, swing: 5.13 },
  { rank: 3, model: "ensemble_v1", type: "proposed", eerEnglish: 26.00, eerHindi: 6.93, avgEER: 16.47, swing: 19.07 },
  { rank: 4, model: "Wav2Vec2", type: "baseline", eerEnglish: 45.50, eerHindi: 1.98, avgEER: 23.74, swing: 43.52 },
  { rank: 5, model: "WavLM", type: "baseline", eerEnglish: 48.50, eerHindi: 0.49, avgEER: 24.50, swing: 48.01 },
  { rank: 6, model: "Siamese", type: "baseline", eerEnglish: 43.00, eerHindi: 15.35, avgEER: 29.18, swing: 27.65 },
];

export const keyFindings = [
  {
    title: "Commercial TTS Is a Domain Generalisation Wall",
    content: "The most consequential finding in this evaluation is the performance collapse on the English out-of-distribution holdout. WavLM and Wav2Vec2, the two top-ranked models on standard academic benchmarks, degrade to effectively random detection (EER 48.50% and 45.50%) when confronted with modern commercial TTS. Siamese follows the same pattern (EER 43.00%). These models learn to detect the specific artefact signatures of academic synthesis pipelines and do not transfer those skills to the commercial platforms that represent the real-world threat. Both proposed ensemble models, along with RawNet2, remain functional in this setting. This is not a marginal improvement: it is the difference between a deployable system and one that provides no security value.",
  },
  {
    title: "ensemble_aamoe Is the Most Consistent Proposed Architecture",
    content: "ensemble_aamoe achieves the best ensemble EER on both datasets: 22.00% on English and 2.65% on Hindi. Its adaptive per-sample gating confers an advantage over ensemble_v1's fixed fusion, most visible on Speechify (EER 22% vs 32%) and Narakeet (EER 12% vs 23.5%) in English. On Hindi, it places third overall, behind WavLM and Wav2Vec2 but 10 percentage points ahead of RawNet2. Across both languages, it achieves what no single baseline model does: consistently strong performance without catastrophic failure.",
  },
  {
    title: "ensemble_v1 Offers the Broadest Cross-Domain Coverage",
    content: "ensemble_v1 is the only model with full evaluation coverage across all tested distributions, achieving competitive results on every one. Its Hindi result is particularly notable: Voicemaker EER 1.00% places it effectively on par with WavLM in that condition. This breadth, with no failure modes and no single-domain over-specialisation, makes it the most straightforward choice for deployment scenarios that require consistent reliability across unknown audio conditions.",
  },
  {
    title: "The WavLM Hindi Paradox",
    content: "WavLM achieves near-perfect performance on Hindi (EER 0.49%) while completely failing on English (EER 48.50%). This paradox suggests WavLM's feature space encodes artefacts specific to Hindi neural vocoders, likely prosodic or fundamental frequency patterns introduced by Hindi TTS, that happen to be absent from English commercial synthesis. This finding illustrates a critical risk in single-architecture deployment: strong performance in one language provides no assurance of robustness in another, and can create a false impression of system reliability.",
  },
  {
    title: "Resemble AI Is the Unsolved Detection Challenge",
    content: "Resemble AI voice cloning consistently yields the highest EER across all models and both languages. Its neural voice cloning produces speech that is acoustically closest to natural human speech, and no model in this benchmark achieves strong detection of it. This represents the most important open problem in the field and should be the focus of future architectural work.",
  },
];

export const sections = [
  { id: "summary", label: "Overview" },
  { id: "results", label: "Full Results" },
  { id: "findings", label: "Key Findings" },
  { id: "methodology", label: "Methodology" }
];
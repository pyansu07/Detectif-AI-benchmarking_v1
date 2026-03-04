import React, { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  LabelList,
} from "recharts";
import { DataTable } from "../ui/DataTable";
import { Info, Globe } from "lucide-react";

import {
  englishResults,
  hindiResults,
  englishPerSource,
  hindiPerSource,
  robustnessResults,
  languageTransfer,
} from "../../data/benchmarkData";

import type { PerSourceEER } from "../../data/benchmarkData";

/* ---------------- Utility ---------------- */

const formatPerSource = (data: PerSourceEER[]) =>
  data.map((r) => ({
    ...r,
    narakeet: r.narakeet !== null ? `${r.narakeet.toFixed(2)}%` : "-",
    resembleAI: r.resembleAI !== null ? `${r.resembleAI.toFixed(2)}%` : "-",
    speechify: r.speechify !== null ? `${r.speechify.toFixed(2)}%` : "-",
    voicemaker: r.voicemaker !== null ? `${r.voicemaker.toFixed(2)}%` : "-",
    overall: `${r.overall.toFixed(2)}%`,
  }));

// Updated to use brand colors for performance indication
const getEERStyle = (eer: number) => {
  if (eer < 10) return "text-[#04b0c1] font-bold"; // Signal Teal for optimal
  if (eer < 30) return "text-[#21519f] font-bold"; // Deep Navy for acceptable
  return "text-gray-400 font-medium"; // Faded gray for failure/near-random
};

/* ---------------- Component ---------------- */

export const ResultsSection = () => {
  const [activeLang, setActiveLang] = useState<"english" | "hindi">("english");

  const chartData = robustnessResults.map((r) => ({
    model:
      r.model === "ensemble_aamoe"
        ? "Detectif AI (DADE)"
        : r.model === "ensemble_v1"
        ? "Detectif AI (v1)"
        : r.model,
    isProposed: r.type === "proposed",
    score: Math.max(0, (10 - r.weightedScore) * 10),
  }));

  const currentDetailedResults =
    activeLang === "english" ? englishResults : hindiResults;

  const currentPerSource =
    activeLang === "english" ? englishPerSource : hindiPerSource;

  return (
    <section
      id="results"
      className="mb-24 pt-14 border-t border-gray-100"
    >
      {/* =================== HEADER =================== */}

      <h2 className="text-3xl font-bold text-gray-900 mb-3">
        Benchmark: Detectif AI vs Leading Models
      </h2>
      <p className="text-gray-600 mb-12 max-w-3xl">
        Evaluated on MLADD-v2 using commercial text-to-speech systems under strict
        holdout conditions. Primary evaluation metric: <strong>EER ↓</strong>.
      </p>

{/* =================== ROBUSTNESS CHART =================== */}

      <div className="mb-16 bg-white border border-gray-200 p-10 rounded-2xl shadow-sm">
        <h3 className="text-xl font-bold text-gray-900 mb-1">
          Model Robustness Score
        </h3>
        <p className="text-sm text-gray-500 mb-8">
          Composite metric incorporating cross-lingual stability and
          out-of-distribution resilience.
        </p>

        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              layout="vertical"
              margin={{ top: 0, right: 60, left: 20, bottom: 0 }}
            >
              {/* BRAND GRADIENT DEFINITION */}
              <defs>
                <linearGradient id="dadeGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#21519f" /> {/* Deep Navy */}
                  <stop offset="100%" stopColor="#04b0c1" /> {/* Signal Teal */}
                </linearGradient>
              </defs>

              <CartesianGrid
                strokeDasharray="3 3"
                horizontal={false}
                vertical
                stroke="#e2e8f0"
              />
              <XAxis type="number" domain={[0, 100]} hide />
              <YAxis
                dataKey="model"
                type="category"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#475569", fontSize: 13, fontWeight: 600 }}
                width={180}
              />
              <Tooltip
                cursor={{ fill: "#f8fafc" }}
                contentStyle={{
                  borderRadius: "8px",
                  border: "1px solid #e2e8f0",
                  boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                }}
                itemStyle={{ color: "#0f172a", fontWeight: 600 }}
                formatter={(val: number | undefined) => [
                  `${(val ?? 0).toFixed(1)} / 100`,
                  "Robustness Score",
                ]}
              />
              <Bar dataKey="score" radius={[0, 4, 4, 0]} barSize={28}>
                {chartData.map((entry, index) => {
                  // DADE gets the Brand Gradient, v1 gets Deep Navy, baselines recede into slate gray
                  const isDade = entry.model.includes("DADE");
                  const isV1 = entry.model.includes("v1");
                  
                  const fill = isDade
                    ? "url(#dadeGradient)"
                    : isV1
                    ? "#21519f"
                    : "#cbd5e1";
                    
                  return <Cell key={`cell-${index}`} fill={fill} />;
                })}
                <LabelList
                  dataKey="score"
                  position="right"
                  formatter={(val: number) => val.toFixed(1)}
                  fill="#475569"
                  fontSize={13}
                  fontWeight={600}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* =================== LANGUAGE TOGGLE =================== */}

      <div className="mt-20 bg-gray-50 border border-gray-200 rounded-2xl p-8 shadow-sm">
        <div className="flex flex-col md:flex-row justify-between items-center mb-10">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 flex items-center">
              <Globe className="w-6 h-6 mr-2 text-[#21519f]" />
              Deep Dive Analytics
            </h3>
            <p className="text-xs text-gray-400 mt-2">
              MLADD-v2 {activeLang === "english" ? "English" : "Hindi"} Holdout
              (N = 400)
            </p>
          </div>

          <div className="mt-4 md:mt-0 flex bg-white border border-gray-200 rounded-full p-1 shadow-inner">
            <button
              onClick={() => setActiveLang("english")}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
                activeLang === "english"
                  ? "bg-[#21519f] text-white shadow-md"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              English
            </button>
            <button
              onClick={() => setActiveLang("hindi")}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
                activeLang === "hindi"
                  ? "bg-[#21519f] text-white shadow-md"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              Hindi
            </button>
          </div>
        </div>

        {/* =================== PROFESSIONAL TABLE =================== */}

        <div className="overflow-x-auto border border-gray-200 rounded-xl bg-white shadow-sm">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-50 text-xs uppercase tracking-wider text-gray-400">
                <th colSpan={3} className="px-6 py-3 text-left">
                  Model
                </th>
                <th colSpan={3} className="px-6 py-3 text-right">
                  Performance
                </th>
                <th colSpan={4} className="px-6 py-3 text-right">
                  Confusion Matrix
                </th>
              </tr>
              <tr className="bg-white border-b text-xs uppercase text-gray-500">
                <th className="px-6 py-3 text-left">Rank</th>
                <th className="px-6 py-3 text-left">Model</th>
                <th className="px-6 py-3 text-left">Type</th>
                <th className="px-6 py-3 text-right">AUC</th>
                <th className="px-6 py-3 text-right">EER ↓</th>
                <th className="px-6 py-3 text-right">Accuracy</th>
                <th className="px-6 py-3 text-right">TN</th>
                <th className="px-6 py-3 text-right">FP</th>
                <th className="px-6 py-3 text-right">FN</th>
                <th className="px-6 py-3 text-right">TP</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {currentDetailedResults.map((row, idx) => (
                <tr
                  key={idx}
                  className={`transition-colors ${
                    row.type === "proposed"
                      ? "bg-[#f0f4f9] border-l-4 border-[#21519f]"
                      : "hover:bg-gray-50"
                  }`}
                >
                  <td className="px-6 py-3 font-semibold text-gray-700">
                    {row.rank}
                  </td>

                  <td className="px-6 py-3 font-bold text-gray-900">
                    {row.model}
                  </td>

                  <td className="px-6 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                    {row.type}
                  </td>

                  <td className="px-6 py-3 text-right font-mono tabular-nums text-gray-700">
                    {row.auc.toFixed(4)}
                  </td>

                  <td
                    className={`px-6 py-3 text-right text-lg font-mono tabular-nums ${getEERStyle(
                      row.eer
                    )}`}
                  >
                    {row.eer.toFixed(2)}%
                  </td>

                  <td className="px-6 py-3 text-right font-mono tabular-nums text-gray-700">
                    {row.accuracy.toFixed(2)}%
                  </td>

                  <td className="px-6 py-3 text-right font-mono tabular-nums text-gray-500">
                    {row.tn}
                  </td>

                  <td className="px-6 py-3 text-right font-mono tabular-nums text-gray-500">
                    {row.fp}
                  </td>

                  <td className="px-6 py-3 text-right font-mono tabular-nums text-gray-500">
                    {row.fn}
                  </td>

                  <td className="px-6 py-3 text-right font-mono tabular-nums text-gray-500">
                    {row.tp}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* =================== PER SOURCE =================== */}

        <div className="mt-12">
          <h4 className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-4">
            Per-Source EER
          </h4>

          <DataTable
            headers={[
              "Model",
              "Narakeet",
              "Resemble AI",
              "Speechify",
              "Voicemaker",
              "Overall",
            ]}
            data={formatPerSource(currentPerSource)}
            columns={[
              "model",
              "narakeet",
              "resembleAI",
              "speechify",
              "voicemaker",
              "overall",
            ]}
          />
        </div>
      </div>

      {/* =================== LANGUAGE TRANSFER =================== */}

      <div className="mt-16">
        <h3 className="text-sm font-bold tracking-widest text-gray-400 uppercase mb-4">
          Language Transfer Profile
        </h3>

        <DataTable
          headers={[
            "Rank",
            "Model",
            "Type",
            "EER English (%)",
            "EER Hindi (%)",
            "Avg EER (%)",
            "Swing (pp)",
          ]}
          data={languageTransfer.map((r) => ({
            ...r,
            eerEnglish: r.eerEnglish.toFixed(2),
            eerHindi: r.eerHindi.toFixed(2),
            avgEER: r.avgEER.toFixed(2),
            swing: r.swing.toFixed(2),
          }))}
          columns={[
            "rank",
            "model",
            "type",
            "eerEnglish",
            "eerHindi",
            "avgEER",
            "swing",
          ]}
        />
      </div>

      {/* =================== DISCLAIMER =================== */}

      <div className="mt-10 flex items-start text-xs text-gray-500 bg-gray-50 p-4 rounded-lg">
        <Info className="w-4 h-4 mr-2 flex-shrink-0 mt-0.5" />
        <p>
          Results reproduced from publicly available implementations and
          evaluated under identical dataset conditions. Lower EER indicates
          better spoof detection performance.
        </p>
      </div>
    </section>
  );
};
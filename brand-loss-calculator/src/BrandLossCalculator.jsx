import React, { useMemo, useState } from "react";

export default function BrandLossCalculator() {
  const [revenue, setRevenue] = useState(5000000);
  const [budget, setBudget] = useState(250000);
  const [marketShare, setMarketShare] = useState(10);
  const [shareOfVoice, setShareOfVoice] = useState(5);
  const [cac, setCAC] = useState(40);
  const [benchmarkCAC, setBenchmarkCAC] = useState(30);
  const [margin, setMargin] = useState(20);

  const results = useMemo(() => {
    const esov = shareOfVoice - marketShare;
    const deltaMarketShare = esov * 0.13;
    const lostGrowth = (deltaMarketShare / 100) * revenue;

    const clients = revenue / (cac / (margin / 100));
    const missedSavings = (cac - benchmarkCAC) * (clients > 0 ? clients : 0);

    const currentROI = 1.3;
    const benchmarkROI = 3.0;
    const missedMargin =
      revenue * ((benchmarkROI - currentROI) / benchmarkROI) * (margin / 100);

    const elasticityGain = revenue * 0.1;

    const totalLoss = lostGrowth + missedSavings + missedMargin + elasticityGain;

    const round = (n) => {
      if (!Number.isFinite(n)) return 0;
      return Math.round(n);
    };

    return {
      lostGrowth: round(lostGrowth),
      missedSavings: round(missedSavings),
      missedMargin: round(missedMargin),
      elasticityGain: round(elasticityGain),
      totalLoss: round(totalLoss),
    };
  }, [revenue, budget, marketShare, shareOfVoice, cac, benchmarkCAC, margin]);

  const fmt = (n) => new Intl.NumberFormat("en-US").format(n);

  const applyPreset = (name) => {
    if (name === "startup") {
      setRevenue(750000);
      setBudget(60000);
      setMarketShare(1.5);
      setShareOfVoice(2.5);
      setCAC(120);
      setBenchmarkCAC(80);
      setMargin(35);
    } else if (name === "mid") {
      setRevenue(12000000);
      setBudget(900000);
      setMarketShare(7);
      setShareOfVoice(5);
      setCAC(50);
      setBenchmarkCAC(35);
      setMargin(25);
    } else if (name === "enterprise") {
      setRevenue(85000000);
      setBudget(6000000);
      setMarketShare(22);
      setShareOfVoice(18);
      setCAC(40);
      setBenchmarkCAC(28);
      setMargin(18);
    }
  };

  const handlePosNumber = (setter) => (e) => {
    const value = Number(e.target.value);
    if (Number.isNaN(value)) return setter(0);
    setter(value >= 0 ? value : 0);
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow-lg rounded-2xl">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Brand Loss Calculator</h1>
        <div className="flex gap-2">
          <button
            className="px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 rounded"
            onClick={() => applyPreset("startup")}
          >
            Preset: Startup
          </button>
          <button
            className="px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 rounded"
            onClick={() => applyPreset("mid")}
          >
            Preset: Mid
          </button>
          <button
            className="px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 rounded"
            onClick={() => applyPreset("enterprise")}
          >
            Preset: Enterprise
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-5 mb-6">
        <div className="space-y-4">
          <label className="flex flex-col text-sm">
            <span className="font-medium">Річний оборот ($)</span>
            <input
              type="number"
              min={0}
              step={1000}
              value={revenue}
              onChange={handlePosNumber(setRevenue)}
              className="border rounded p-2"
            />
          </label>

          <label className="flex flex-col text-sm">
            <span className="font-medium">Маркетинговий бюджет ($)</span>
            <input
              type="number"
              min={0}
              step={1000}
              value={budget}
              onChange={handlePosNumber(setBudget)}
              className="border rounded p-2"
            />
          </label>

          <div className="text-sm">
            <div className="flex justify-between">
              <span className="font-medium">Ринкова частка (%)</span>
              <span className="text-gray-500">{marketShare}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={0.1}
              value={marketShare}
              onChange={(e) => setMarketShare(Number(e.target.value))}
              className="w-full"
            />
            <input
              type="number"
              min={0}
              max={100}
              step={0.1}
              value={marketShare}
              onChange={handlePosNumber(setMarketShare)}
              className="mt-2 border rounded p-2 w-full"
            />
          </div>
        </div>

        <div className="space-y-4">
          <div className="text-sm">
            <div className="flex justify-between">
              <span className="font-medium">Share of Voice (%)</span>
              <span className="text-gray-500">{shareOfVoice}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={0.1}
              value={shareOfVoice}
              onChange={(e) => setShareOfVoice(Number(e.target.value))}
              className="w-full"
            />
            <input
              type="number"
              min={0}
              max={100}
              step={0.1}
              value={shareOfVoice}
              onChange={handlePosNumber(setShareOfVoice)}
              className="mt-2 border rounded p-2 w-full"
            />
          </div>

          <label className="flex flex-col text-sm">
            <span className="font-medium">Поточний CAC ($)</span>
            <input
              type="number"
              min={0}
              step={1}
              value={cac}
              onChange={handlePosNumber(setCAC)}
              className="border rounded p-2"
            />
          </label>

          <label className="flex flex-col text-sm">
            <span className="font-medium">Бенчмарк CAC ($)</span>
            <input
              type="number"
              min={0}
              step={1}
              value={benchmarkCAC}
              onChange={handlePosNumber(setBenchmarkCAC)}
              className="border rounded p-2"
            />
          </label>

          <div className="text-sm">
            <div className="flex justify-between">
              <span className="font-medium">Маржа (%)</span>
              <span className="text-gray-500">{margin}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={95}
              step={0.5}
              value={margin}
              onChange={(e) => setMargin(Number(e.target.value))}
              className="w-full"
            />
            <input
              type="number"
              min={0}
              max={95}
              step={0.5}
              value={margin}
              onChange={handlePosNumber(setMargin)}
              className="mt-2 border rounded p-2 w-full"
            />
          </div>
        </div>
      </div>

      <div className="bg-gray-50 p-5 rounded-xl border">
        <h2 className="text-xl font-semibold mb-3">Ваші результати</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          <div className="p-3 bg-white rounded border">
            <div className="text-xs text-gray-500">Втрати від ESOV gap</div>
            <div className="text-lg font-semibold">${fmt(results.lostGrowth)}</div>
          </div>
          <div className="p-3 bg-white rounded border">
            <div className="text-xs text-gray-500">Переплата за CAC</div>
            <div className="text-lg font-semibold">${fmt(results.missedSavings)}</div>
          </div>
          <div className="p-3 bg-white rounded border">
            <div className="text-xs text-gray-500">Втрачена маржа (креатив)</div>
            <div className="text-lg font-semibold">${fmt(results.missedMargin)}</div>
          </div>
          <div className="p-3 bg-white rounded border">
            <div className="text-xs text-gray-500">Недоотриманий дохід (еластичність)</div>
            <div className="text-lg font-semibold">${fmt(results.elasticityGain)}</div>
          </div>
        </div>
        <hr className="my-4" />
        <div className="text-2xl font-bold">Загальні втрати: ${fmt(results.totalLoss)}</div>
        <p className="mt-2 text-xs text-gray-500">
          Примітка: спрощена модель для прототипу. Формули можна уточнити пізніше.
        </p>
      </div>
    </div>
  );
}


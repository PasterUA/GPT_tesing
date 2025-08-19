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

  const handlePosNumber = (setter) => (e) => {
    const value = Number(e.target.value);
    if (Number.isNaN(value)) return setter(0);
    setter(value >= 0 ? value : 0);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white shadow-lg rounded-2xl">
      <h1 className="text-2xl font-bold mb-4 text-center">
        Brand Loss Calculator Prototype
      </h1>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <label className="flex flex-col text-sm">
          Річний оборот ($)
          <input
            type="number"
            value={revenue}
            onChange={handlePosNumber(setRevenue)}
            className="border rounded p-2"
          />
        </label>

        <label className="flex flex-col text-sm">
          Маркетинговий бюджет ($)
          <input
            type="number"
            value={budget}
            onChange={handlePosNumber(setBudget)}
            className="border rounded p-2"
          />
        </label>

        <label className="flex flex-col text-sm">
          Ринкова частка (%)
          <input
            type="number"
            value={marketShare}
            onChange={handlePosNumber(setMarketShare)}
            className="border rounded p-2"
          />
        </label>

        <label className="flex flex-col text-sm">
          Share of Voice (%)
          <input
            type="number"
            value={shareOfVoice}
            onChange={handlePosNumber(setShareOfVoice)}
            className="border rounded p-2"
          />
        </label>

        <label className="flex flex-col text-sm">
          Поточний CAC ($)
          <input
            type="number"
            value={cac}
            onChange={handlePosNumber(setCAC)}
            className="border rounded p-2"
          />
        </label>

        <label className="flex flex-col text-sm">
          Бенчмарк CAC ($)
          <input
            type="number"
            value={benchmarkCAC}
            onChange={handlePosNumber(setBenchmarkCAC)}
            className="border rounded p-2"
          />
        </label>

        <label className="flex flex-col text-sm">
          Маржа (%)
          <input
            type="number"
            value={margin}
            onChange={handlePosNumber(setMargin)}
            className="border rounded p-2"
          />
        </label>
      </div>

      <div className="bg-gray-50 p-4 rounded-xl">
        <h2 className="text-xl font-semibold mb-2">Ваші результати:</h2>
        <p>Втрати від ESOV gap: ${fmt(results.lostGrowth)}</p>
        <p>Переплата за CAC: ${fmt(results.missedSavings)}</p>
        <p>Втрачена маржа (креатив): ${fmt(results.missedMargin)}</p>
        <p>Недоотриманий дохід (цінова еластичність): ${fmt(results.elasticityGain)}</p>
        <hr className="my-2" />
        <p className="text-lg font-bold">
          Загальні втрати: ${fmt(results.totalLoss)}
        </p>
      </div>
    </div>
  );
}


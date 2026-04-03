"use client";

import { useState } from "react";

export default function LoanApplicationPage() {
  const [businessAge, setBusinessAge] = useState("");
  const [loanAmount, setLoanAmount] = useState("");
  const [useOfFunds, setUseOfFunds] = useState("");
  const [revenue, setRevenue] = useState("");
  const [creditScore, setCreditScore] = useState("");
  const [industry, setIndustry] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loanAmount.trim() || !useOfFunds.trim()) {
      setError("Please fill in loan amount and use of funds.");
      return;
    }
    setLoading(true);
    setError("");
    setOutput("");
    const prompt = `Business Age: ${businessAge}
Loan Amount Requested: ${loanAmount}
Use of Funds: ${useOfFunds}
Annual Revenue: ${revenue}
Credit Score Range: ${creditScore}
Industry: ${industry}`;
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col">
      <div className="flex-1 max-w-3xl mx-auto w-full px-6 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "hsl(38, 92%, 50%)" }}>
            AI Loan Application & Business Case Generator
          </h1>
          <p className="text-gray-400">
            Generate SBA/commercial loan applications with financial projections and supporting document checklists.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Business Age</label>
            <select value={businessAge} onChange={(e) => setBusinessAge(e.target.value)} className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-amber-500 transition-colors">
              <option value="">Select business age</option>
              <option>Startup (Under 1 year)</option>
              <option>Young (1-3 years)</option>
              <option>Established (3-10 years)</option>
              <option>Mature (10+ years)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Loan Amount Requested *</label>
            <input value={loanAmount} onChange={(e) => setLoanAmount(e.target.value)} placeholder="e.g. $150,000" className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 transition-colors" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Use of Funds *</label>
            <textarea value={useOfFunds} onChange={(e) => setUseOfFunds(e.target.value)} placeholder="Describe how the loan funds will be used: equipment, inventory, hiring, expansion..." rows={3} className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 transition-colors resize-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Annual Revenue</label>
            <input value={revenue} onChange={(e) => setRevenue(e.target.value)} placeholder="e.g. $800,000" className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 transition-colors" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Credit Score Range</label>
            <select value={creditScore} onChange={(e) => setCreditScore(e.target.value)} className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-amber-500 transition-colors">
              <option value="">Select credit score range</option>
              <option>Excellent (750+)</option>
              <option>Good (700-749)</option>
              <option>Fair (650-699)</option>
              <option>Poor (600-649)</option>
              <option>Below 600</option>
              <option>Unknown / Not sure</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Industry</label>
            <input value={industry} onChange={(e) => setIndustry(e.target.value)} placeholder="e.g. Restaurant, Construction, Healthcare" className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 transition-colors" />
          </div>
          {error && <p className="text-sm" style={{ color: "hsl(38, 92%, 50%)" }}>{error}</p>}
          <button type="submit" disabled={loading}
            className="w-full py-3 px-6 rounded-lg font-semibold text-white transition-all hover:opacity-90 disabled:opacity-50 cursor-pointer"
            style={{ backgroundColor: "hsl(38, 92%, 45%)" }}>
            {loading ? "Generating Loan Application..." : "Generate Loan Application Package"}
          </button>
        </form>

        {output && (
          <div className="mt-8">
            <div className="bg-gray-800 border border-gray-700 rounded-xl p-6">
              <div className="prose prose-invert prose-sm max-w-none text-gray-200 whitespace-pre-wrap">{output}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

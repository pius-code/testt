"use client";
import { useState } from "react";
import axios from "axios";
import ApplicationResult, { Application } from "@/components/ApplicationResult";

export default function TrackLookupPage() {
  const [trackingId, setTrackingId] = useState("");
  const [app, setApp] = useState<Application | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    const id = trackingId.trim();
    if (!id) return;

    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
    if (!backendUrl) {
      setError("Backend URL is not configured.");
      return;
    }

    setLoading(true);
    setError("");
    setApp(null);

    try {
      const res = await axios.get(`${backendUrl}/internship/status`, {
        params: { tracking_id: id },
      });
      setApp(res.data.data);
    } catch {
      setError("No application found for that tracking ID. Please check and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-slate-100 px-4 py-10">
      <div className="max-w-2xl mx-auto space-y-5">

        {/* Header */}
        <div className="text-center space-y-1">
          <p className="text-xs text-slate-400 uppercase tracking-widest">SkyVote Careers</p>
          <h1 className="text-2xl font-bold text-slate-800">Track Your Application</h1>
          <p className="text-sm text-slate-500">Enter your tracking ID to view your application status.</p>
        </div>

        {/* Lookup form */}
        <div className="bg-white/70 backdrop-blur-sm border border-slate-200 rounded-xl p-5 shadow-sm">
          <form onSubmit={handleLookup} className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={trackingId}
              onChange={(e) => setTrackingId(e.target.value)}
              placeholder="e.g. SKYCAREER-XXXXXXX"
              className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-200 transition font-mono"
            />
            <button
              type="submit"
              disabled={loading || !trackingId.trim()}
              className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Searching..." : "Look Up"}
            </button>
          </form>
          {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
        </div>

        {/* Result */}
        {app && <ApplicationResult app={app} />}
      </div>
    </div>
  );
}

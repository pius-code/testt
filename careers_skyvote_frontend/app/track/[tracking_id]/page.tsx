"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import ApplicationResult, { Application } from "@/components/ApplicationResult";

export default function TrackPage() {
  const params = useParams();
  const tracking_id = params.tracking_id as string;
  const [app, setApp] = useState<Application | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem("application");
    if (stored) {
      setApp(JSON.parse(stored));
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-slate-100 px-4 py-10">
      <div className="max-w-2xl mx-auto space-y-5">
        <div className="text-center space-y-1">
          <p className="text-xs text-slate-400 uppercase tracking-widest">SkyVote Careers</p>
          <h1 className="text-2xl font-bold text-slate-800">Application Tracking</h1>
        </div>

        {app ? (
          <ApplicationResult app={app} />
        ) : (
          <div className="text-center py-10">
            <p className="text-slate-400 text-sm">
              No application data found for{" "}
              <span className="font-mono font-medium text-slate-600">{tracking_id}</span>.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

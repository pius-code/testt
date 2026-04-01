"use client";
import React from "react";

export type Application = {
  Full_name: string;
  Email: string;
  phone_number: string;
  profile_picture_link: string;
  type_of_role: string;
  University_name: string;
  year_of_study: string;
  major: string;
  Area_of_study: string;
  Days_available: string;
  Location: string;
  mode_of_internship: string;
  Resume: string;
  tracking_id: string;
  payment_reference: string;
  status_of_application: string;
  has_paid: boolean;
  amount_paid: number;
  company_assigned: string;
  created_at: string;
};

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-slate-400 uppercase tracking-wide mb-0.5">{label}</p>
      <p className="text-slate-800 font-medium text-sm break-all">{value}</p>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white/70 backdrop-blur-sm border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
      <h2 className="text-sm font-semibold text-blue-600 uppercase tracking-wider">{title}</h2>
      <div className="grid grid-cols-2 gap-x-6 gap-y-4">{children}</div>
    </div>
  );
}

const statusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-700 border-yellow-200",
  approved: "bg-green-100 text-green-700 border-green-200",
  rejected: "bg-red-100 text-red-700 border-red-200",
};

export default function ApplicationResult({ app }: { app: Application }) {
  const statusClass =
    statusColors[app.status_of_application] ?? "bg-slate-100 text-slate-600 border-slate-200";

  const formattedDate = new Date(app.created_at).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="space-y-5">
      {/* Tracking ID + Status */}
      <div className="bg-white/70 backdrop-blur-sm border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-xs text-slate-400 uppercase tracking-wide mb-1">Tracking ID</p>
          <p className="font-mono text-blue-600 font-semibold text-base">{app.tracking_id}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span className={`text-xs font-semibold px-3 py-1 rounded-full border capitalize ${statusClass}`}>
            {app.status_of_application}
          </span>
          {app.has_paid ? (
            <span className="text-xs font-semibold px-3 py-1 rounded-full border bg-green-100 text-green-700 border-green-200">
              Paid
            </span>
          ) : (
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="text-xs font-semibold px-3 py-1 rounded-full border bg-blue-600 text-white border-blue-600 hover:bg-blue-700 transition-colors"
            >
              Complete Payment
            </a>
          )}
        </div>
      </div>

      {/* Personal Info */}
      <Section title="Personal Information">
        <InfoRow label="Full Name" value={app.Full_name} />
        <InfoRow label="Email" value={app.Email} />
        <InfoRow label="Phone" value={app.phone_number} />
        <InfoRow label="Type of Role" value={app.type_of_role} />
        {app.profile_picture_link !== "N/A" && (
          <div className="col-span-2">
            <InfoRow label="Profile Picture" value={app.profile_picture_link} />
          </div>
        )}
      </Section>

      {/* Academic & Internship Info */}
      <Section title="Academic & Internship Details">
        <InfoRow label="University" value={app.University_name} />
        <InfoRow label="Year of Study" value={app.year_of_study} />
        <InfoRow label="Major" value={app.major} />
        <InfoRow label="Area of Study" value={app.Area_of_study} />
        <InfoRow label="Location" value={app.Location} />
        <InfoRow label="Days Available" value={app.Days_available} />
        <InfoRow label="Mode" value={app.mode_of_internship} />
        <div className="col-span-2">
          <InfoRow label="Resume" value={app.Resume} />
        </div>
      </Section>

      {/* Application Meta */}
      <Section title="Application Details">
        <InfoRow label="Payment Reference" value={app.payment_reference} />
        <InfoRow label="Company Assigned" value={app.company_assigned} />
        <InfoRow label="Date Applied" value={formattedDate} />
        <InfoRow label="Amount Paid" value={`GHS ${app.amount_paid}`} />
      </Section>
    </div>
  );
}

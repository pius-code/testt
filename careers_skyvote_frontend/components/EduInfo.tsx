"use client";
import React, { useState } from "react";

export type EduInfoPayload = {
  University_name: string;
  year_of_study: string;
  major: string;
  Days_available: string;
  Area_of_study: string;
  Resume: string;
  Location: string;
  mode_of_internship: string;
};

type EduInfoProps = {
  onNext: (payload: EduInfoPayload) => void;
  onBack: (current: EduInfoPayload) => void;
  isSubmitting?: boolean;
  initialValues?: Partial<EduInfoPayload>;
};

const EduInfo = ({ onNext, onBack, isSubmitting = false, initialValues = {} }: EduInfoProps) => {
  const [University_name, setUniversityName] = useState(initialValues.University_name ?? "");
  const [year_of_study, setYearOfStudy] = useState(initialValues.year_of_study ?? "");
  const [major, setMajor] = useState(initialValues.major ?? "");
  const [Days_available, setDaysAvailable] = useState(initialValues.Days_available ?? "");
  const [Area_of_study, setAreaOfStudy] = useState(initialValues.Area_of_study ?? "");
  const [Resume, setResume] = useState(initialValues.Resume ?? "");
  const [Location, setLocation] = useState(initialValues.Location ?? "");
  const [mode_of_internship, setModeOfInternship] = useState(initialValues.mode_of_internship ?? "");
  const [error, setError] = useState("");

  const handleNext = () => {
    if (
      !University_name.trim() ||
      !year_of_study.trim() ||
      !major.trim() ||
      !Days_available.trim() ||
      !Area_of_study.trim() ||
      !Resume.trim() ||
      !Location.trim() ||
      !mode_of_internship.trim()
    ) {
      setError("Please fill all fields.");
      return;
    }

    setError("");
    onNext({
      University_name: University_name.trim(),
      year_of_study: year_of_study.trim(),
      major: major.trim(),
      Days_available: Days_available.trim(),
      Area_of_study: Area_of_study.trim(),
      Resume: Resume.trim(),
      Location: Location.trim(),
      mode_of_internship: mode_of_internship.trim(),
    });
  };

  return (
    <div className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-5 space-y-5 shadow-sm mx-auto">
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          handleNext();
        }}
      >
        <div>
          <label
            htmlFor="university_name"
            className="block text-slate-800 font-medium mb-1"
          >
            University Name
          </label>
          <input
            id="university_name"
            type="text"
            placeholder="Enter your university name"
            value={University_name}
            onChange={(e) => setUniversityName(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-base md:text-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-200 transition"
            autoComplete="organization"
          />
        </div>

        <div>
          <label
            htmlFor="year_of_study"
            className="block text-slate-800 font-medium mb-1"
          >
            Year of Study
          </label>
          <input
            id="year_of_study"
            type="text"
            placeholder="e.g. 2nd year"
            value={year_of_study}
            onChange={(e) => setYearOfStudy(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-base md:text-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-200 transition"
          />
        </div>

        <div>
          <label
            htmlFor="major"
            className="block text-slate-800 font-medium mb-1"
          >
            Major
          </label>
          <input
            id="major"
            type="text"
            placeholder="e.g. Computer Science"
            value={major}
            onChange={(e) => setMajor(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-base md:text-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-200 transition"
          />
        </div>

        <div>
          <label
            htmlFor="days_available"
            className="block text-slate-800 font-medium mb-1"
          >
            Days Available
          </label>
          <input
            id="days_available"
            type="text"
            placeholder="e.g. Mondays, Wednesdays"
            value={Days_available}
            onChange={(e) => setDaysAvailable(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-base md:text-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-200 transition"
          />
        </div>

        <div>
          <label
            htmlFor="area_of_study"
            className="block text-slate-800 font-medium mb-1"
          >
            Area of Study
          </label>
          <input
            id="area_of_study"
            type="text"
            placeholder="e.g. Artificial Intelligence"
            value={Area_of_study}
            onChange={(e) => setAreaOfStudy(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-base md:text-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-200 transition"
          />
        </div>

        <div>
          <label
            htmlFor="resume"
            className="block text-slate-800 font-medium mb-1"
          >
            Resume
          </label>
          <input
            id="resume"
            type="text"
            placeholder="Paste a link to your resume"
            value={Resume}
            onChange={(e) => setResume(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-base md:text-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-200 transition"
            autoComplete="url"
          />
        </div>

        <div>
          <label
            htmlFor="location"
            className="block text-slate-800 font-medium mb-1"
          >
            Location
          </label>
          <input
            id="location"
            type="text"
            placeholder="e.g. Accra, Kumasi"
            value={Location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-base md:text-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-200 transition"
          />
        </div>

        <div>
          <label
            htmlFor="mode_of_internship"
            className="block text-slate-800 font-medium mb-1"
          >
            Mode of Internship
          </label>
          <select
            id="mode_of_internship"
            value={mode_of_internship}
            onChange={(e) => setModeOfInternship(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-base md:text-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-200 transition"
          >
            <option value="">Select mode</option>
            <option value="remote">Remote</option>
            <option value="onsite">Onsite</option>
            <option value="hybrid">Hybrid</option>
          </select>
        </div>

        {error ? <p className="text-sm text-red-600">{error}</p> : null}

        <button
          type="button"
          onClick={() =>
            onBack({
              University_name,
              year_of_study,
              major,
              Days_available,
              Area_of_study,
              Resume,
              Location,
              mode_of_internship,
            })
          }
          disabled={isSubmitting}
          className="w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-700 hover:bg-slate-50 transition-colors font-semibold text-base md:text-lg disabled:opacity-60 disabled:cursor-not-allowed"
        >
          Back
        </button>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 transition-colors font-semibold text-base md:text-lg disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <span className="flex items-center justify-center gap-2">
              <svg
                className="animate-spin h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 100 16v-4l-3 3 3 3v-4a8 8 0 01-8-8z"
                />
              </svg>
              Submitting...
            </span>
          ) : (
            "Submit"
          )}
        </button>
      </form>
    </div>
  );
};

export default EduInfo;

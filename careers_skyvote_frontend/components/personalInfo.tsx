"use client";
import React, { useState } from "react";

export type PersonalInfoPayload = {
  Full_name: string;
  profile_picture_link: string;
  Email: string;
  phone_number: string;
  type_of_role: string;
};

type PersonalInfoProps = {
  onNext: (payload: PersonalInfoPayload) => void;
  initialValues?: Partial<PersonalInfoPayload>;
};

const PersonalInfo = ({ onNext, initialValues = {} }: PersonalInfoProps) => {
  const [Full_name, setName] = useState<string>(initialValues.Full_name ?? "");
  const [profile_picture_link, setProfile_pictire_link] = useState<string>(initialValues.profile_picture_link ?? "");
  const [Email, setEmail] = useState<string>(initialValues.Email ?? "");
  const [phone_number, setphone_number] = useState<string>(initialValues.phone_number ?? "");
  const [type_of_role, settype_of_role] = useState<string>(initialValues.type_of_role ?? "");
  const [error, setError] = useState<string>("");

  const handleNext = () => {
    if (
      !Full_name.trim() ||
      !Email.trim() ||
      !phone_number.trim() ||
      !type_of_role.trim()
    ) {
      setError("Please fill all fields.");
      return;
    }

    setError("");

    const payload: PersonalInfoPayload = {
      Full_name: Full_name.trim(),
      profile_picture_link: profile_picture_link.trim() || "N/A",
      Email: Email.trim(),
      phone_number: phone_number.trim(),
      type_of_role: type_of_role.trim(),
    };

    onNext(payload);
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
            htmlFor="full_name"
            className="block text-slate-800 font-medium mb-1"
          >
            Full Name
          </label>
          <input
            id="full_name"
            type="text"
            placeholder="Enter your full name"
            value={Full_name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-base md:text-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-200 transition"
            autoComplete="name"
          />
        </div>

        <div>
          <label
            htmlFor="profile_picture_link"
            className="block text-slate-800 font-medium mb-1"
          >
            Profile Picture Link
          </label>
          <p className="text-xs text-slate-500 mb-1">
            A publicly accessible link to your profile picture (e.g. Google Drive, Dropbox, etc.).
          </p>
          <input
            id="profile_picture_link"
            type="text"
            placeholder="e.g. https://drive.google.com/..."
            value={profile_picture_link}
            onChange={(e) => setProfile_pictire_link(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-base md:text-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-200 transition"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-slate-800 font-medium mb-1"
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="Enter your email address"
            value={Email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-base md:text-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-200 transition"
            autoComplete="email"
          />
        </div>

        <div>
          <label
            htmlFor="phone_number"
            className="block text-slate-800 font-medium mb-1"
          >
            Phone Number
          </label>
          <input
            id="phone_number"
            type="tel"
            placeholder="e.g. +233 123 456 789"
            value={phone_number}
            onChange={(e) => setphone_number(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-base md:text-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-200 transition"
            autoComplete="tel"
          />
        </div>

        <div>
          <label
            htmlFor="type_of_role"
            className="block text-slate-800 font-medium mb-1"
          >
            Type of Role
          </label>
          <select
            id="type_of_role"
            value={type_of_role}
            onChange={(e) => settype_of_role(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-base md:text-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-200 transition"
          >
            <option value="">Select type</option>
            <option value="remote">Remote</option>
            <option value="onsite">Onsite</option>
          </select>
        </div>

        {error ? <p className="text-sm text-red-600">{error}</p> : null}

        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 transition-colors font-semibold text-base md:text-lg"
        >
          Next
        </button>
      </form>
    </div>
  );
};

export default PersonalInfo;

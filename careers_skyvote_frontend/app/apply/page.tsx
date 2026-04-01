"use client";
import React, { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import EduInfo, { EduInfoPayload } from "@/components/EduInfo";
import PersonalInfo, { PersonalInfoPayload } from "@/components/personalInfo";

const App = () => {
  const router = useRouter();
  const [state, setState] = useState(1);
  const [finalPayload, setFinalPayload] = useState<
    Partial<PersonalInfoPayload>
  >({});
  const [savedEduValues, setSavedEduValues] = useState<Partial<EduInfoPayload>>(
    {},
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onNext = (payload: PersonalInfoPayload) => {
    setFinalPayload((prev) => ({ ...prev, ...payload }));
    setState(2);
  };

  const onNext2 = async (payload: EduInfoPayload) => {
    // Merge locally so we don't rely on async state update
    const merged = { ...finalPayload, ...payload };
    setFinalPayload(merged);

    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
    if (!backendUrl) {
      console.error("Missing NEXT_PUBLIC_BACKEND_URL");
      return;
    }

    setIsSubmitting(true);

    // Small delay to ensure all state is settled before sending
    await new Promise((resolve) => setTimeout(resolve, 300));

    const request = axios.post(
      `${backendUrl}/internship/internship_apply`,
      merged,
    );

    request
      .then((res) => {
        const data = res.data.data;
        sessionStorage.setItem("application", JSON.stringify(data));
        router.push(`/track/${data.tracking_id}`);
      })
      .catch(console.error)
      .finally(() => setIsSubmitting(false));
  };

  return (
    <div className="flex justify-center items-center min-h-screen">
      {state === 1 ? (
        <PersonalInfo onNext={onNext} initialValues={finalPayload} />
      ) : state === 2 ? (
        <EduInfo
          onNext={onNext2}
          onBack={(current) => {
            setSavedEduValues(current);
            setState(1);
          }}
          isSubmitting={isSubmitting}
          initialValues={savedEduValues}
        />
      ) : (
        <div>Invalid state</div>
      )}
    </div>
  );
};

export default App;

"use client";

import { useState, useEffect } from "react";
import { PersonalAnalogy } from "@/components/charts/PersonalAnalogy";
import { LoadingSkeleton } from "@/components/shared/LoadingSkeleton";
import { ErrorBanner } from "@/components/shared/ErrorBanner";
import { SourceBadge } from "@/components/cards/SourceBadge";
import type { PersonalImpact } from "@/lib/types";

export function PersonalScale() {
  const [queriesPerDay, setQueriesPerDay] = useState(30);
  const [impact, setImpact] = useState<PersonalImpact | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/personal?queries=${queriesPerDay}`)
      .then((r) => r.json())
      .then((data) => {
        setImpact(data.impact);
        setError(null);
      })
      .catch(() => setError("Failed to load personal impact data"))
      .finally(() => setLoading(false));
  }, [queriesPerDay]);

  if (error) return <ErrorBanner message={error} />;
  if (loading || !impact) return <LoadingSkeleton rows={4} />;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-100">Your AI Footprint</h2>
        <SourceBadge source="Google Cloud" year={2025} />
      </div>
      <PersonalAnalogy
        impact={impact}
        queriesPerDay={queriesPerDay}
        onQueriesChange={setQueriesPerDay}
      />
    </div>
  );
}

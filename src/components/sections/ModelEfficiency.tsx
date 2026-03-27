"use client";

import { useState } from "react";
import { ModelEfficiencyChart } from "@/components/charts/ModelEfficiencyChart";
import { SourceBadge } from "@/components/cards/SourceBadge";
import modelData from "@/data/model-efficiency.json";

type TaskFilter = "all" | "Text Generation" | "Image Generation" | "Speech Recognition";

export function ModelEfficiency() {
  const [task, setTask] = useState<TaskFilter>("all");

  const filtered =
    task === "all"
      ? modelData.models
      : modelData.models.filter((m) => m.task === task);

  const tasks: { key: TaskFilter; label: string }[] = [
    { key: "all", label: "All Models" },
    { key: "Text Generation", label: "Text" },
    { key: "Image Generation", label: "Image" },
    { key: "Speech Recognition", label: "Speech" },
  ];

  return (
    <div id="efficiency" className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-100">
          Model Energy Efficiency
        </h2>
        <SourceBadge source="HuggingFace AI Energy Score" year={2025} />
      </div>
      <p className="text-sm text-gray-400">
        Energy consumption per 1,000 queries on NVIDIA H100. Smaller models are
        dramatically more efficient — a 10x+ difference between the most and
        least efficient.
      </p>

      <div className="flex gap-2">
        {tasks.map((t) => (
          <button
            key={t.key}
            onClick={() => setTask(t.key)}
            className={`px-3 py-1.5 text-sm rounded-lg transition ${
              task === t.key
                ? "bg-gray-700 text-white"
                : "text-gray-400 hover:text-gray-200"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="bg-gray-800 rounded-xl border border-gray-700 p-4">
        <ModelEfficiencyChart models={filtered} height={filtered.length * 38} />
      </div>

      {/* Key insight callout */}
      <div className="bg-gray-800 rounded-xl border border-gray-700 p-5">
        <h3 className="text-sm font-medium text-gray-300 mb-2">Key Insight</h3>
        <p className="text-sm text-gray-400">
          Choosing the right model for the task can reduce energy consumption by
          <span className="text-green-400 font-bold"> 10-200x</span>. A Mistral
          7B query uses just 15 Wh/1K — while DALL-E 3 image generation uses
          3,200 Wh/1K. Model selection is one of the most impactful decisions
          for reducing AI&apos;s environmental footprint.
        </p>
      </div>
    </div>
  );
}
